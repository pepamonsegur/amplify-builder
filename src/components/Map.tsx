import { useEffect } from 'react';
import { Icon } from '../design-system/Icons';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';

type MapComponentProps = {
  title?: string;
  description?: string;
  locationName?: string;
  coordinates?: [number, number];
  zoom?: number;
  tileLayer?: TileLayerConfig;
};

const defaultConfig = {
  title: 'Map Section',
  description:
    'No camping needed — just great music and a restful night. The festival is based in Glasgow\'s oldest park in the city, Glasgow Green, Scotland.',
  locationName: 'Glasgow Green, Scotland',
  coordinates: [55.8551, -4.2425] as [number, number],
  zoom: 15,
};

type TileLayerConfig = {
  url?: string;
  attribution?: string;
};

export function MapComponent({
  title = defaultConfig.title,
  description = defaultConfig.description,
  locationName = defaultConfig.locationName,
  coordinates = defaultConfig.coordinates,
  zoom = defaultConfig.zoom,
  tileLayer,
}: MapComponentProps) {
  useEffect(() => {
    const mapElement = document.getElementById('map');
    if (!mapElement) return;

    // ✅ Prevent double initialization
    if ((mapElement as { _leaflet_id?: number })._leaflet_id) return;

    const isMobile = window.innerWidth <= 768;

    const map = L.map(mapElement, {
      scrollWheelZoom: false,
      dragging: isMobile,
      doubleClickZoom: isMobile,
      boxZoom: isMobile,
      keyboard: isMobile,
    }).setView(coordinates, zoom);

    L.tileLayer(
      tileLayer?.url ||
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 18,
        attribution:
          tileLayer?.attribution ||
          'Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
      }
    ).addTo(map);

    L.marker(coordinates).addTo(map).bindPopup(locationName).openPopup();
  }, [coordinates, locationName, zoom, tileLayer?.url, tileLayer?.attribution]);

  return (
    <div className="container padding-section-medium padding-global">
      <div className="spacer-md"></div>
      <section className="map-section">
        <div className="map-text">
          <h2 className="h5 text-color-action-content text-uppercase">{title}</h2>
          <div className="spacer-md"></div>
          <p className="text text-color-action-content-80">{description}</p>
        </div>

        <div className="spacer-md"></div>
        <div className="map-image-wrapper">
          <div id="map" style={{ height: '400px', width: '100%' }} />
          <div className="map-label">
            <Icon name="MapPin" className="icon icon-body" />
            {locationName}
          </div>
        </div>
      </section>
    </div>
  );
}
