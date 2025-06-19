import { useEffect } from 'react';
import { Icon } from '../design-system/Icons';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css'; // if you have custom styles

export function MapComponent() {
  useEffect(() => {
    const mapElement = document.getElementById('map');
    if (!mapElement) return;

    // ✅ Prevent double initialization
    if ((mapElement as any)._leaflet_id) {
      return;
    }

    const isMobile = window.innerWidth <= 768;

    const map = L.map(mapElement, {
      scrollWheelZoom: false,
      dragging: isMobile,
      doubleClickZoom: isMobile,
      boxZoom: isMobile,
      keyboard: isMobile,
      tap: isMobile,
    }).setView([55.8551, -4.2425], 15);


    // https://leaflet-extras.github.io/leaflet-providers/preview/
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    }).addTo(map);

    L.marker([55.8551, -4.2425])
      .addTo(map)
      .bindPopup('Glasgow Green')
      .openPopup();
  }, []);

  return (

    <div className="container padding-section-medium padding-global">
      <div className="spacer-md"></div>
        <section className="map-section">

            <div className="map-text">
              <h2 className="h5 text-color-action-content text-uppercase">
                GETTING HERE IS EASY
              </h2>
              <div className="spacer-md"></div>
              <p className="text text-color-action-content-80">
                No camping needed — just great music and a restful night. The festival is based in
                Glasgow’s oldest park in the city, Glasgow Green, Scotland.
              </p>
            </div>

            <div className="spacer-md"></div>
            <div className="map-image-wrapper">
              <div id="map" style={{ height: '400px', width: '100%' }} />
              <div className="map-label">
                  <Icon name="MapPin" className="icon icon-body" />
                  Glasgow Green, Scotland
              </div>
            </div>

        </section>
      </div>
  );
}
