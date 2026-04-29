import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, Tag, ArrowLeft, ExternalLink, Share2, Heart, Ticket } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getEventById, events } from '../data/events';
import { getCategoryById } from '../data/categories';
import EventCard from './EventCard';
import './EventDetail.css';

// Fix leaflet default marker
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="event-detail__404 container">
        <h2>Event Not Found</h2>
        <p>The event you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="btn btn-primary">Back to Events</Link>
      </div>
    );
  }

  const cat = getCategoryById(event.category);
  const fillPercentage = Math.round((event.attendees / event.maxCapacity) * 100);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const formatTime = (time) => {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  };

  const relatedEvents = events
    .filter(e => e.category === event.category && e.id !== event.id)
    .slice(0, 3);

  return (
    <div className="event-detail" id={`event-detail-${event.id}`}>
      {/* Hero Image */}
      <div className="event-detail__hero">
        <img src={event.image} alt={event.title} className="event-detail__hero-img" />
        <div className="event-detail__hero-overlay"></div>

        <div className="event-detail__hero-content container">
          <button className="event-detail__back btn btn-secondary" onClick={() => navigate(-1)} id="event-detail-back">
            <ArrowLeft size={18} /> Back
          </button>

          <div className="event-detail__hero-info">
            <span className={`badge badge-${event.category}`}>
              {cat && <cat.icon size={12} />}
              {cat?.name}
            </span>
            <h1 className="event-detail__title">{event.title}</h1>
            <div className="event-detail__hero-meta">
              <span><Calendar size={16} /> {formatDate(event.date)}</span>
              <span><MapPin size={16} /> {event.city}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container event-detail__content">
        <div className="event-detail__main">
          {/* Info Cards */}
          <div className="event-detail__info-grid">
            <div className="event-detail__info-card glass-card">
              <Calendar size={22} style={{ color: cat?.color }} />
              <div>
                <span className="event-detail__info-label">Date</span>
                <span className="event-detail__info-value">{formatDate(event.date)}</span>
              </div>
            </div>
            <div className="event-detail__info-card glass-card">
              <Clock size={22} style={{ color: cat?.color }} />
              <div>
                <span className="event-detail__info-label">Time</span>
                <span className="event-detail__info-value">{formatTime(event.time)} — {formatTime(event.endTime)}</span>
              </div>
            </div>
            <div className="event-detail__info-card glass-card">
              <MapPin size={22} style={{ color: cat?.color }} />
              <div>
                <span className="event-detail__info-label">Venue</span>
                <span className="event-detail__info-value">{event.venue}</span>
              </div>
            </div>
            <div className="event-detail__info-card glass-card">
              <Users size={22} style={{ color: cat?.color }} />
              <div>
                <span className="event-detail__info-label">Attendees</span>
                <span className="event-detail__info-value">{event.attendees.toLocaleString()} / {event.maxCapacity.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="event-detail__section">
            <h3>About This Event</h3>
            <p className="event-detail__description">{event.description}</p>
          </div>

          {/* Tags */}
          <div className="event-detail__section">
            <h3><Tag size={18} /> Tags</h3>
            <div className="event-detail__tags">
              {event.tags.map(tag => (
                <span key={tag} className="event-detail__tag">{tag}</span>
              ))}
            </div>
          </div>

          {/* Mini Map */}
          <div className="event-detail__section">
            <h3><MapPin size={18} /> Location</h3>
            <p className="event-detail__address">{event.address}, {event.city}, {event.state}</p>
            <div className="event-detail__map-wrap">
              <MapContainer
                center={[event.lat, event.lng]}
                zoom={15}
                className="event-detail__map"
                scrollWheelZoom={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <Marker position={[event.lat, event.lng]}>
                  <Popup>{event.venue}</Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="event-detail__sidebar">
          <div className="event-detail__ticket-card glass-card">
            <div className="event-detail__ticket-price">
              {event.price === 0 ? (
                <span className="event-detail__price-free">Free Entry</span>
              ) : (
                <>
                  <span className="event-detail__price-amount">{event.currency}{event.price.toLocaleString()}</span>
                  <span className="event-detail__price-label">per person</span>
                </>
              )}
            </div>

            <div className="event-detail__capacity-wrap">
              <div className="event-detail__capacity-header">
                <span>{fillPercentage}% filled</span>
                <span>{event.maxCapacity - event.attendees} spots left</span>
              </div>
              <div className="event-detail__capacity-bar">
                <div
                  className="event-detail__capacity-fill"
                  style={{
                    width: `${fillPercentage}%`,
                    background: fillPercentage > 80 ? '#ef4444' : cat?.gradient
                  }}
                ></div>
              </div>
            </div>

            <button className="btn btn-primary event-detail__ticket-btn" id="event-detail-get-tickets">
              <Ticket size={18} />
              Get Tickets
            </button>

            <div className="event-detail__ticket-actions">
              <button className="btn btn-ghost" id="event-detail-share">
                <Share2 size={16} /> Share
              </button>
              <button className="btn btn-ghost" id="event-detail-save">
                <Heart size={16} /> Save
              </button>
            </div>

            <div className="event-detail__organizer">
              <span className="event-detail__info-label">Organized by</span>
              <span className="event-detail__organizer-name">{event.organizer}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <section className="event-detail__related section">
          <div className="container">
            <h2>Similar Events</h2>
            <div className="event-detail__related-grid stagger-children">
              {relatedEvents.map((ev, i) => (
                <EventCard key={ev.id} event={ev} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
