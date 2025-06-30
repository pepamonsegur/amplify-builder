import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from '../design-system/Icons';
import './Map.css';

type MapComponentProps = {
  title?: string;
  description?: string;
  locationName?: string;
  coordinates?: [number, number];
  zoom?: number;
};

export function MapComponent({
  title = 'Map Section',
  description = 'No camping needed...',
  locationName = 'Glasgow Green, Scotland',
  coordinates = [55.8551, -4.2425],
  zoom = 15,
}: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null); // 💡 guarda la instancia de Leaflet

  useEffect(() => {
    if (!mapRef.current) return;

    // ✅ Si ya existe un mapa, lo destruimos antes de crear uno nuevo
    if (leafletMapRef.current) {
      leafletMapRef.current.remove();
      leafletMapRef.current = null;
    }

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
      dragging: window.innerWidth <= 768,
    }).setView(coordinates, zoom);

    leafletMapRef.current = map; // guarda la instancia

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    L.marker(coordinates).addTo(map).bindPopup(locationName).openPopup();
  }, [coordinates, locationName, zoom]);

  return (

    <div className="map-section container">
    <div className="map-text">
      <h2 className="Map-textBoxTitle">{title}</h2>
      <div className="spacer-md"></div>
      <p className="Map-textBoxSubtitle">{description}</p>
    </div>

    <div className="map-image-wrapper">
      <div ref={mapRef} style={{ height: '400px', width: '100%' }} />
      <div id="map" className="map-label">
        <Icon name="MapPin" className="icon icon-body" />
        {locationName}
      </div>
    </div>
  </div>
  );
}