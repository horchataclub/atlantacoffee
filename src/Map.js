import React from 'react';
import mapboxgl from 'mapbox-gl';
import './Map.scss';

mapboxgl.accessToken = 'pk.eyJ1IjoiY2FybG9zYmVhbnMiLCJhIjoiY2p2dTQ5b3h6MHdkMjQ5b2dzYzlxN2ttciJ9.gh26m0UgOfdn3YXrpqtvHQ';

class Map extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            lng: -84.302621,
            lat: 33.775346,
            zoom: 15.94,
            pitch: 60,
            bearing: -21.60
        };
    };
    // Code from the next few steps will go here
    componentDidMount() {
        const map = new mapboxgl.Map({
            container: this.mapContainer,
            style: 'mapbox://styles/carlosbeans/cj7hx26hq4zow2snunl7p822m',
            center: [this.state.lng, this.state.lat],
            zoom: this.state.zoom,
            pitch: this.state.pitch,
            bearing: this.state.bearing
        });
        map.addControl(new mapboxgl.GeolocateControl({
            positionOptions: {
                enableHighAccuracy: true
            },
            trackUserLocation: true,
            showUserHeading: true
        }));
        map.on('move', () => {
            this.setState({
                lng: map.getCenter().lng.toFixed(4),
                lat: map.getCenter().lat.toFixed(4),
                zoom: map.getZoom().toFixed(2)
            });
        });        
    }
    render() {
        return(
            <div ref={el => this.mapContainer = el} className="mapContainer" />
        )
    }    
}
export { Map }