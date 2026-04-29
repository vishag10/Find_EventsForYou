import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { getCategoryById } from '../data/categories';
import './EventCard.css';

export default function EventCard({ event, index = 0 }) {
  const cat = getCategoryById(event.category);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formatTime = (time) => {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  };

  const fillPercentage = Math.round((event.attendees / event.maxCapacity) * 100);

  return (
    <Link
      to={`/event/${event.id}`}
      className="event-card glass-card"
      style={{ animationDelay: `${index * 80}ms` }}
      id={`event-card-${event.id}`}
    >
      <div className="event-card__image-wrap">
        <img src={event.image} alt={event.title} className="event-card__image" loading="lazy" />
        <div className="event-card__image-overlay"></div>

        <span
          className={`badge badge-${event.category} event-card__badge`}
        >
          {cat && <cat.icon size={12} />}
          {cat?.name}
        </span>

        {event.price === 0 && (
          <span className="event-card__free-badge">FREE</span>
        )}

        <div className="event-card__date-chip">
          <Calendar size={12} />
          {formatDate(event.date)}
        </div>
      </div>

      <div className="event-card__body">
        <h3 className="event-card__title">{event.title}</h3>

        <div className="event-card__meta">
          <div className="event-card__meta-item">
            <MapPin size={14} />
            <span>{event.venue}, {event.city}</span>
          </div>
          <div className="event-card__meta-item">
            <Clock size={14} />
            <span>{formatTime(event.time)}</span>
          </div>
        </div>

        <div className="event-card__footer">
          <div className="event-card__price">
            {event.price === 0 ? (
              <span className="event-card__price-free">Free Entry</span>
            ) : (
              <>
                <span className="event-card__price-value">{event.currency}{event.price.toLocaleString()}</span>
                <span className="event-card__price-label">onwards</span>
              </>
            )}
          </div>

          <div className="event-card__capacity">
            <Users size={12} />
            <div className="event-card__capacity-bar">
              <div
                className="event-card__capacity-fill"
                style={{
                  width: `${fillPercentage}%`,
                  background: fillPercentage > 80 ? '#ef4444' : cat?.color
                }}
              ></div>
            </div>
            <span className="event-card__capacity-text">{fillPercentage}%</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
