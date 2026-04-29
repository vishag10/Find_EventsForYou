import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Map as MapIcon, Calendar, MapPin, Locate } from 'lucide-react';
import { events } from '../data/events';
import { categories, getCategoryById } from '../data/categories';
import './MapView.css';

// Fix leaflet default marker
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom colored marker
const createColoredIcon = (color) => {
  return L.divIcon({
    className: 'pulse-marker-wrapper',
    html: `
      <div class="pulse-marker" style="--marker-color: ${color};">
        <div class="pulse-marker-core"></div>
        <div class="pulse-marker-ring"></div>
        <div class="pulse-marker-shadow"></div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
};

function LocateButton() {
  const map = useMap();

  const handleLocate = () => {
    map.locate({ setView: true, maxZoom: 13 });
  };

  return (
    <button className="map-view__locate-btn" onClick={handleLocate} title="Find my location" id="map-locate-btn">
      <Locate size={18} />
    </button>
  );
}

export default function MapView() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredEvents = activeCategory === 'all'
    ? events
    : events.filter(e => e.category === activeCategory);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  // Center on India
  const center = [20.5937, 78.9629];

  return (
    <div className="map-view" id="map-view-page">
      {/* Filter overlay */}
      <div className="map-view__filters">
        <div className="map-view__filters-inner">
          <button
            className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            <MapIcon size={14} /> All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <cat.icon size={14} /> {cat.name}
            </button>
          ))}
        </div>
        <div className="map-view__event-count">
          {filteredEvents.length} events
        </div>
      </div>

      {/* Map */}
      <MapContainer
        center={center}
        zoom={5}
        className="map-view__map"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <LocateButton />

        {filteredEvents.map(event => {
          const cat = getCategoryById(event.category);
          return (
            <Marker
              key={event.id}
              position={[event.lat, event.lng]}
              icon={createColoredIcon(cat?.color || '#a78bfa')}
            >
              <Popup className="map-view__popup">
                <div className="map-view__popup-content">
                  <img src={event.image} alt="" className="map-view__popup-img" />
                  <div className="map-view__popup-body">
                    <div className="map-view__popup-header">
                      <span className={`badge badge-${event.category}`}>
                        {cat?.name}
                      </span>
                      <span className="map-view__popup-price">
                        {event.price === 0 ? 'Free' : `${event.currency}${event.price}`}
                      </span>
                    </div>
                    <h4 className="map-view__popup-title">{event.title}</h4>
                    <div className="map-view__popup-meta">
                      <span><Calendar size={13} /> {formatDate(event.date)}</span>
                      <span><MapPin size={13} /> {event.venue}</span>
                    </div>
                    <div className="map-view__popup-footer">
                      <Link to={`/event/${event.id}`} className="btn btn-primary map-view__popup-btn">
                        View Event
                      </Link>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
