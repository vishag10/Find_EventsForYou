import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Sparkles, Calendar, Users, Building2 } from 'lucide-react';
import { categories } from '../data/categories';
import { events, getCities, searchEvents } from '../data/events';
import './Hero.css';

export default function Hero() {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('all');
  const [category, setCategory] = useState('all');
  const [results, setResults] = useState([]);

  const cities = getCities();

  const handleSearch = (e) => {
    e.preventDefault();
    let filtered = searchEvents(query || '');
    if (city !== 'all') filtered = filtered.filter(ev => ev.city === city);
    if (category !== 'all') filtered = filtered.filter(ev => ev.category === category);
    setResults(filtered.slice(0, 5));
  };

  const stats = [
    { icon: Calendar, value: events.length + '+', label: 'Events' },
    { icon: Building2, value: getCities().length + '+', label: 'Cities' },
    { icon: Users, value: '50K+', label: 'Attendees' },
  ];

  return (
    <section className="hero" id="hero-section">
      {/* Animated background orbs */}
      <div className="hero__orbs">
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
      </div>

      <div className="container hero__content">
        <div className="hero__badge animate-fade-in-up">
          <Sparkles size={14} />
          <span>Discover What Matters</span>
        </div>

        <h1 className="hero__title animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          Find Events That<br />
          Match Your <span className="text-gradient">Vibe</span>
        </h1>

        <p className="hero__subtitle animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          Concerts, comedy shows, hackathons, parties, and more — all happening near you.
          Your next unforgettable experience is just a search away.
        </p>

        {/* Search Bar */}
        <form className="hero__search animate-fade-in-up" style={{ animationDelay: '300ms' }} onSubmit={handleSearch} id="hero-search-form">
          <div className="hero__search-field hero__search-field--main">
            <Search size={18} className="hero__search-field-icon" />
            <input
              type="text"
              placeholder="Search events, artists, venues..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              id="hero-search-input"
            />
          </div>

          <div className="hero__search-field">
            <MapPin size={18} className="hero__search-field-icon" />
            <select value={city} onChange={e => setCity(e.target.value)} id="hero-city-select">
              <option value="all">All Cities</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="hero__search-field hero__search-field--hide-mobile">
            <select value={category} onChange={e => setCategory(e.target.value)} id="hero-category-select">
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <button type="submit" className="hero__search-btn btn btn-primary" id="hero-search-btn">
            <Search size={18} />
            <span>Search</span>
          </button>
        </form>

        {/* Search Results Dropdown */}
        {results.length > 0 && (
          <div className="hero__results animate-fade-in">
            {results.map(ev => (
              <Link to={`/event/${ev.id}`} key={ev.id} className="hero__result-item">
                <img src={ev.image} alt="" />
                <div>
                  <div className="hero__result-title">{ev.title}</div>
                  <div className="hero__result-meta">{ev.venue} · {ev.city}</div>
                </div>
                <span className={`badge badge-${ev.category}`}>{ev.category}</span>
              </Link>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="hero__stats animate-fade-in-up" style={{ animationDelay: '450ms' }}>
          {stats.map((stat, i) => (
            <div key={i} className="hero__stat">
              <stat.icon size={18} className="hero__stat-icon" />
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
