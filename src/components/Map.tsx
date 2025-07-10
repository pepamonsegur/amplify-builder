import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

export type MapComponentProps = {
  title?: string;
  description?: string;
  subtitle?: string; // ✅ alias opcional
  latitude?: number;
  longitude?: number;
  coordinates?: [number, number];
  locationName?: string;
  tileLayer?: string;
  zoom?: number;
  markerLabel?: string;
};

export function MapComponent({
  title = 'Map Section',
  description,
  subtitle,
  locationName = 'Glasgow Green, Scotland',
  coordinates = [55.8551, -4.2425],
  zoom = 15,
  tileLayer = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', // ✅ default fallback
}: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);

  delete (L.Icon.Default.prototype as unknown as { _getIconUrl: unknown })._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
  });

  useEffect(() => {
    if (!mapRef.current) return;

    // ✅ Clean up previous instance
    if (leafletMapRef.current) {
      leafletMapRef.current.remove();
      leafletMapRef.current = null;
    }

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
      dragging: window.innerWidth <= 768,
    }).setView(coordinates, zoom);

    leafletMapRef.current = map;

    L.tileLayer(tileLayer, {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    L.marker(coordinates).addTo(map).bindPopup(locationName).openPopup();
  }, [coordinates, locationName, tileLayer, zoom]);

  return (
    <div className="map-section container">
      <div className="map-text">
        <h2 className="Map-textBoxTitle">{title}</h2>
        <div className="spacer-md"></div>
        <p className="Map-textBoxSubtitle">{description ?? subtitle}</p>
      </div>

      <div className="map-image-wrapper">
        <div ref={mapRef} style={{ height: '400px', width: '100%' }} />
      </div>
    </div>
  );
}