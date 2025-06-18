import { useEffect } from 'react';
import L from 'leaflet';

export function MapComponent() {
  useEffect(() => {
    const mapContainer = document.getElementById('map');

    if (mapContainer && mapContainer._leaflet_id != null) {
      mapContainer._leaflet_id = null; // Prevent Leaflet error on re-render
    }

    const map = L.map('map').setView([55.8551, -4.2425], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker([55.8551, -4.2425]).addTo(map).bindPopup('Glasgow Green').openPopup();
  }, []);

  return <div id="map" style={{ height: '400px', width: '100%' }} />;
}
