import React from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

interface MapProps {
  center: { lat: number; lng: number };
  markers?: { lat: number; lng: number; label?: string }[];
  zoom?: number;
  style?: React.CSSProperties;
}

const containerStyle = {
  width: '100%',
  height: '400px',
};

const Map: React.FC<MapProps> = ({ center, markers = [], zoom = 12, style }) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'AIzaSyCStGPR-hrAZGMKY-YZ9FyC1ceS4hYX-9w',
  });

  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={{ ...containerStyle, ...style }}
      center={center}
      zoom={zoom}
    >
      {markers.map((marker, idx) => (
        <Marker key={idx} position={{ lat: marker.lat, lng: marker.lng }} label={marker.label} />
      ))}
    </GoogleMap>
  );
};

export default Map;