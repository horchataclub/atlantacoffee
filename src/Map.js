import React from "react";
import locations from "./data/locations.json";

// Mapbox GL JS is loaded from the CDN in public/index.html (via window.mapboxgl)
// rather than bundled through npm. CRA 4's Babel transpiles mapbox-gl's web
// worker incorrectly, which crashes the worker ("process is not defined"); the
// CDN build sidesteps webpack's bundling entirely.
const mapboxgl = window.mapboxgl;

const MAPBOX_STYLE =
  process.env.REACT_APP_MAPBOX_STYLE || "mapbox://styles/mapbox/streets-v11";

if (mapboxgl) {
  mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN;
}

class Map extends React.Component {
  constructor(props) {
    super(props);
    this.mapContainer = React.createRef();
    this.map = null;
    this.geolocate = null;
    this.markers = {};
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
    });

    this.map.addControl(new mapboxgl.NavigationControl(), "top-right");

    // "Locate me" control: requests the user's location and shows a marker
    // (with accuracy circle) at their current position.
    this.geolocate = new mapboxgl.GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: true,
      showUserHeading: true,
      showAccuracyCircle: true,
    });
    this.map.addControl(this.geolocate, "top-right");

    this.geolocate.on("error", (err) => {
      const denied = err && err.code === 1; // PERMISSION_DENIED
      this.setState({
        error: denied
          ? "Location access denied. Enable location permissions to see your position."
          : "Unable to determine your location.",
      });
    });

    this.map.on("load", () => {
      // Automatically prompt for the user's location once the map is ready.
      this.geolocate.trigger();

      shops.forEach((shop) => {
        const { longitude, latitude } = shop.location;
        const lngLat = [longitude, latitude];

        const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
          `<strong>${shop.name}</strong><br/>${shop.address}` +
            (shop.website
              ? `<br/><a href="${shop.website}" target="_blank" rel="noopener noreferrer">Website</a>`
              : ""),
        );

        const marker = new mapboxgl.Marker({ color: "#6f4e37" })
          .setLngLat(lngLat)
          .setPopup(popup)
          .addTo(this.map);

        this.markers[shop.id] = marker;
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
    if (this.props.selectionToken !== prevProps.selectionToken) {
      this.focusSelectedShop();
    }
  }

  // Center the map on the currently selected shop and open its popup.
  focusSelectedShop() {
    const { selectedShop } = this.props;
    if (!this.map || !selectedShop || !selectedShop.location) {
      return;
    }

    const { longitude, latitude } = selectedShop.location;
    this.map.flyTo({
      center: [longitude, latitude],
      zoom: 15,
      essential: true,
    });

    const marker = this.markers[selectedShop.id];
    if (!marker) return;

    // Close any other open popups, then open the selected shop's popup.
    Object.values(this.markers).forEach((m) => {
      const popup = m.getPopup();
      if (m !== marker && popup && popup.isOpen()) {
        m.togglePopup();
      }
    });

    const selectedPopup = marker.getPopup();
    if (selectedPopup && !selectedPopup.isOpen()) {
      marker.togglePopup();
    }
  }

  componentWillUnmount() {
    if (this.map) {
      this.map.remove();
    }
  }

  render() {
    return (
      <div id="mapContainer" className="relative top-0 right-0 w-full min-h-screen flex-1 p-8 ">
        {this.state.error && (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center rounded bg-brick-red/90 px-3 py-2 text-sm text-white">
            {this.state.error}
          </div>
        )}
        <div id="map" ref={this.mapContainer} className="fixed top-0 right-0 w-full h-full rounded-md shadow-xl mobile:w-full mobile:h-full mobile:relative" />
      </div>
    );
  }
}

export { Map };
