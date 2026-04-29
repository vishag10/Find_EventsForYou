import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ChevronLeft, ChevronRight, Calendar, MapPin } from 'lucide-react';
import { getFeaturedEvents } from '../data/events';
import { getCategoryById } from '../data/categories';
import './FeaturedEvents.css';

export default function FeaturedEvents() {
  const scrollRef = useRef(null);
  const featured = getFeaturedEvents();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    el?.addEventListener('scroll', checkScroll);
    return () => el?.removeEventListener('scroll', checkScroll);
  }, []);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 400, behavior: 'smooth' });
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <section className="featured section" id="featured-section">
      <div className="container">
        <div className="section-header">
          <h2>
            <TrendingUp size={28} />
            Trending Events
          </h2>
          <div className="featured__arrows">
            <button
              className={`featured__arrow ${!canScrollLeft ? 'featured__arrow--disabled' : ''}`}
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              id="featured-scroll-left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className={`featured__arrow ${!canScrollRight ? 'featured__arrow--disabled' : ''}`}
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              id="featured-scroll-right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="featured__scroll" ref={scrollRef}>
          {featured.map((event, i) => {
            const cat = getCategoryById(event.category);
            return (
              <Link
                to={`/event/${event.id}`}
                key={event.id}
                className="featured__card animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
                id={`featured-card-${event.id}`}
              >
                <img src={event.image} alt={event.title} className="featured__card-img" loading="lazy" />
                <div className="featured__card-overlay"></div>

                <div className="featured__card-content">
                  <span className={`badge badge-${event.category}`}>
                    {cat && <cat.icon size={12} />}
                    {cat?.name}
                  </span>

                  <h3 className="featured__card-title">{event.title}</h3>

                  <div className="featured__card-meta">
                    <span><Calendar size={14} /> {formatDate(event.date)}</span>
                    <span><MapPin size={14} /> {event.city}</span>
                  </div>

                  <div className="featured__card-price">
                    {event.price === 0 ? 'Free' : `${event.currency}${event.price.toLocaleString()}`}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
