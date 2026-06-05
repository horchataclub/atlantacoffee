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

        new mapboxgl.Marker({ color: "#6f4e37" })
          .setLngLat(lngLat)
          .setPopup(popup)
          .addTo(this.map);
      });
    });

    this.map.on("error", (e) => {
      this.setState({
        error:
          (e && e.error && e.error.message) ||
          "An error occurred loading the map.",
      });
    });
  }

  componentWillUnmount() {
    if (this.map) {
      this.map.remove();
    }
  }

  render() {
    return (
      <div className="relative w-3/4 flex-1 min-h-0">
        {this.state.error && (
          <div className="absolute top-4 left-4 z-10 max-w-sm rounded bg-brick-red/90 px-3 py-2 text-sm text-white">
            {this.state.error}
          </div>
        )}
        <div ref={this.mapContainer} className="absolute inset-0" />
      </div>
    );
  }
}

export { Map };
