import React from "react";
import locations from "../data/locations.json";

// Mapbox GL JS is loaded from the CDN in public/index.html (via window.mapboxgl)
// rather than bundled through npm. CRA 4's Babel transpiles mapbox-gl's web
// worker incorrectly, which crashes the worker ("process is not defined"); the
// CDN build sidesteps webpack's bundling entirely.
const mapboxgl = window.mapboxgl;

const MAPBOX_STYLE =
  process.env.REACT_APP_MAPBOX_STYLE || "mapbox://styles/mapbox/streets-v11";

const MAP_LAND_COLOR = "#212121";
const MAP_STREETS_COLOR = "#292929";
const MAP_BUILDING_COLOR = "#333333";
const MAP_BUILDING_SELECTED_COLOR = "#4D4D4D";
const MAP_TERRAIN_COLOR = "#1B1B1B";
const DEFAULT_PITCH = 75;
// Standard style only renders 3D buildings from roughly zoom 15 upward.
const SHOP_ZOOM = 17.85;
const SHOP_PITCH = 60;
const ROAD_SHIELD_MIN_ZOOM = 15;
const ROAD_SHIELD_LAYERS = ["road-number-shield", "road-exit-shield"];

const PLACE_LABEL_RADIUS_METERS = 16093; // 10 miles
// Rough trace of I-285 (the Perimeter) through its main interchanges, as
// [longitude, latitude]. Place labels inside it, or within the radius above of
// it, stay visible.
const I285_LOOP = {
  type: "Polygon",
  coordinates: [
    [
      [-84.466, 33.882], // I-75 north (Cumberland)
      [-84.425, 33.917],
      [-84.356, 33.922], // GA-400
      [-84.275, 33.902], // I-85 north (Spaghetti Junction)
      [-84.212, 33.82], // US-78
      [-84.165, 33.715], // I-20 east
      [-84.269, 33.623], // I-675
      [-84.333, 33.597], // I-75 south
      [-84.505, 33.606], // I-85 south
      [-84.588, 33.764], // I-20 west
      [-84.54, 33.81], // Bankhead
      [-84.466, 33.882],
    ],
  ],
};

if (mapboxgl) {
  mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN;
}

const HTML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);
}

function safeWebsiteUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch (e) {
    return null;
  }
}

class Map extends React.Component {
  constructor(props) {
    super(props);
    this.mapContainer = React.createRef();
    this.map = null;
    this.markers = {};
    this.popups = {};
    this.selectedBuilding = null;
    this.state = {
      error: this.getInitialError(),
    };
  }

  getInitialError() {
    if (!mapboxgl) {
      return "Mapbox GL JS failed to load. Check your network connection.";
    }
    if (!mapboxgl.accessToken) {
      return "Missing Mapbox token. Set REACT_APP_MAPBOX_TOKEN in your .env file.";
    }
    return null;
  }

  componentDidMount() {
    if (!mapboxgl || !mapboxgl.accessToken) {
      return;
    }

    const shops = (locations && locations.coffeeShops) || [];

    // Atlanta, GA [longitude, latitude]
    const ATLANTA_CENTER = [-84.388, 33.749];

    this.map = new mapboxgl.Map({
      container: this.mapContainer.current,
      style: MAPBOX_STYLE,
      center: ATLANTA_CENTER,
      zoom: 11,
      pitch: DEFAULT_PITCH,
      // Draws every label glyph in the browser with this CSS font stack
      // instead of the style's Mapbox-hosted fonts.
      localFontFamily: "Helvetica, sans-serif",
      // "basemap" is the id of the Mapbox Standard import in the custom style.
      config: {
        basemap: {
          colorLand: MAP_LAND_COLOR,
          colorRoads: MAP_STREETS_COLOR,
          colorTrunks: MAP_STREETS_COLOR,
          colorMotorways: MAP_STREETS_COLOR,
          colorBuildings: MAP_BUILDING_COLOR,
          colorBuildingSelect: MAP_BUILDING_SELECTED_COLOR,
          colorGreenspace: MAP_TERRAIN_COLOR,
          colorEducation: MAP_LAND_COLOR,
          showPedestrianRoads: false,
        },
      },
    });

    this.map.addControl(new mapboxgl.NavigationControl(), "top-right");

    this.map.on("load", () => {
      this.removeLabelHalos();
      this.limitPlaceLabels();
      this.hideRoadShieldsUntilZoomedIn();

      shops.forEach((shop, index) => {
        const { longitude, latitude } = shop.location;
        const lngLat = [longitude, latitude];

        const website = shop.website && safeWebsiteUrl(shop.website);
        const popup = new mapboxgl.Popup({ offset: 14 })
          .setLngLat(lngLat)
          .setHTML(
            `<strong>${escapeHtml(shop.name)}</strong>${escapeHtml(shop.address)}` +
              (website
                ? `<br/><a href="${escapeHtml(website)}" target="_blank" rel="noopener noreferrer">Website</a>`
                : ""),
          );

        // The popup isn't attached with setPopup(): Mapbox's built-in toggle
        // would close it right after focusSelectedShop() opens it.
        const el = document.createElement("div");
        el.className = "shop-marker";
        const dot = document.createElement("span");
        dot.className = "shop-marker-dot";
        // Offset each beacon's phase so the markers don't pulse in lockstep.
        dot.style.setProperty("--beacon-delay", `${-index * 0.35}s`);
        el.appendChild(dot);

        const marker = new mapboxgl.Marker({ element: el })
          .setLngLat(lngLat)
          .addTo(this.map);

        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", shop.name);
        el.addEventListener("click", (e) => {
          // Otherwise the map's click handler closes the popup (closeOnClick).
          e.stopPropagation();
          this.selectShop(shop);
        });
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.selectShop(shop);
          }
        });

        this.markers[shop.id] = marker;
        this.popups[shop.id] = popup;
      });

      // If a shop was selected before the map finished loading, center it now.
      this.focusSelectedShop();
    });

    this.map.on("error", (e) => {
      this.setState({
        error:
          (e && e.error && e.error.message) ||
          "An error occurred loading the map.",
      });
    });
  }

  componentDidUpdate(prevProps) {
    // Mapbox can't measure its container while it's display: none, so it has
    // to be resized before any flyTo once it's shown again.
    if (this.map && prevProps.mobileHidden && !this.props.mobileHidden) {
      this.map.resize();
    }
    if (this.props.selectionToken !== prevProps.selectionToken) {
      this.focusSelectedShop();
    }
  }

  // Mapbox Standard has no config for label halos, and its layers aren't
  // reachable through the public API, so this edits the imported style's
  // internals. If a Mapbox upgrade changes them, the halos simply come back.
  removeLabelHalos() {
    try {
      const basemap = this.map.style.fragments.find((f) => f.id === "basemap");
      const instant = { now: performance.now(), transition: { duration: 0, delay: 0 } };
      Object.values(basemap.style._layers).forEach((layer) => {
        if (layer.type !== "symbol" || layer.getPaintProperty("text-halo-color") === undefined) {
          return;
        }
        // Width 0 alone still leaves a soft glow from text-halo-blur.
        basemap.style.setPaintProperty(layer.id, "text-halo-width", 0);
        basemap.style.setPaintProperty(layer.id, "text-halo-blur", 0);
        basemap.style.setPaintProperty(layer.id, "text-halo-color", "rgba(0, 0, 0, 0)");
        // The root style only applies its own pending changes, so push these
        // through by hand.
        layer.updateTransitions(instant);
      });
      this.map._update(true);
    } catch (e) {
      console.warn("Couldn't remove map label halos:", e);
    }
  }

  // City, neighborhood, state and country labels all come from the
  // "place_label" source layer; keep only those near the Perimeter. Like
  // removeLabelHalos(), this reaches into the imported style's internals.
  limitPlaceLabels() {
    try {
      const basemap = this.map.style.fragments.find((f) => f.id === "basemap");
      const nearAtlanta = ["<=", ["distance", I285_LOOP], PLACE_LABEL_RADIUS_METERS];
      Object.values(basemap.style._layers).forEach((layer) => {
        if (layer.type !== "symbol" || layer.sourceLayer !== "place_label") {
          return;
        }
        const existing = layer.filter;
        basemap.style.setFilter(
          layer.id,
          existing ? ["all", existing, nearAtlanta] : nearAtlanta,
        );
      });
      this.map._update(true);
    } catch (e) {
      console.warn("Couldn't limit map place labels:", e);
    }
  }

  // Interstate, US and state route shields, plus highway exit numbers. Like
  // removeLabelHalos(), this reaches into the imported style's internals.
  hideRoadShieldsUntilZoomedIn() {
    try {
      const basemap = this.map.style.fragments.find((f) => f.id === "basemap");
      ROAD_SHIELD_LAYERS.forEach((id) => {
        const layer = basemap.style._layers[id];
        if (layer) {
          basemap.style.setLayerZoomRange(id, ROAD_SHIELD_MIN_ZOOM, layer.maxzoom);
        }
      });
      this.map._update(true);
    } catch (e) {
      console.warn("Couldn't hide map road shields:", e);
    }
  }

  selectShop(shop) {
    if (this.props.onSelectShop) {
      this.props.onSelectShop(shop);
    }
  }

  // Center the map on the currently selected shop, open its popup, and
  // lighten its building.
  focusSelectedShop() {
    const { selectedShop } = this.props;
    if (!this.map || !selectedShop || !selectedShop.location) {
      return;
    }

    const { longitude, latitude } = selectedShop.location;
    const lngLat = [longitude, latitude];
    this.map.flyTo({
      center: lngLat,
      zoom: SHOP_ZOOM,
      pitch: SHOP_PITCH,
      speed: 0.8,
      curve: 1.4,
      essential: true,
    });

    this.clearSelectedBuilding();
    // Buildings can only be queried once they're rendered, which is after
    // the flight ends and its tiles load.
    this.map.once("idle", () => {
      if (this.props.selectedShop === selectedShop) {
        this.selectBuildingAt(lngLat);
      }
    });

    const selectedPopup = this.popups[selectedShop.id];
    Object.values(this.popups).forEach((popup) => {
      if (popup !== selectedPopup && popup.isOpen()) {
        popup.remove();
      }
    });
    if (selectedPopup && !selectedPopup.isOpen()) {
      selectedPopup.addTo(this.map);
    }
  }

  selectBuildingAt(lngLat) {
    const point = { type: "Point", coordinates: lngLat };
    const target = { featuresetId: "buildings", importId: "basemap" };

    // Prefer the building whose footprint contains the shop; shop
    // coordinates often sit on the sidewalk, so fall back to one within 25m.
    let [building] = this.map.queryRenderedFeatures({
      target,
      filter: ["<=", ["distance", point], 0],
    });
    if (!building) {
      [building] = this.map.queryRenderedFeatures({
        target,
        filter: ["<=", ["distance", point], 25],
      });
    }
    if (!building) return;

    this.map.setFeatureState(building, { select: true });
    this.selectedBuilding = building;
  }

  clearSelectedBuilding() {
    if (this.selectedBuilding) {
      this.map.setFeatureState(this.selectedBuilding, { select: false });
      this.selectedBuilding = null;
    }
  }

  componentWillUnmount() {
    if (this.map) {
      this.map.remove();
    }
  }

  render() {
    return (
      <div
        id="mapContainer"
        className={`relative flex min-w-0 flex-1 flex-col pt-8 pr-8 shadow-xl mobile:pt-0 mobile:pl-8 ${
          this.props.mobileHidden ? "mobile:hidden" : ""
        }`}
      >
        {this.state.error && (
          <div className="absolute top-12 left-1/2 z-10 -translate-x-1/2 rounded bg-brick-red/90 px-3 py-2 text-sm text-white">
            {this.state.error}
          </div>
        )}
        <div id="map" ref={this.mapContainer} className="min-h-0 flex-1 rounded-md shadow-xl" />
      </div>
    );
  }
}

export { Map };
