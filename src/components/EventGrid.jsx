import { useState } from 'react';
import { LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { categories } from '../data/categories';
import { events } from '../data/events';
import EventCard from './EventCard';
import './EventGrid.css';

export default function EventGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filteredEvents = activeCategory === 'all'
    ? [...events]
    : events.filter(e => e.category === activeCategory);

  const sortedEvents = filteredEvents.sort((a, b) => {
    if (sortBy === 'date') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'popular') return b.attendees - a.attendees;
    return 0;
  });

  return (
    <section className="event-grid-section section" id="events-section">
      <div className="container">
        <div className="section-header">
          <h2>
            <LayoutGrid size={28} />
            All Events
          </h2>
          <div className="event-grid__sort">
            <SlidersHorizontal size={16} />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="event-grid__sort-select"
              id="event-grid-sort"
            >
              <option value="date">Date (Soonest)</option>
              <option value="price-low">Price (Low to High)</option>
              <option value="price-high">Price (High to Low)</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}
        <div className="event-grid__filters" id="event-grid-filters">
          <button
            className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
            id="filter-all"
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              id={`filter-${cat.id}`}
              style={activeCategory === cat.id ? {} : { '--pill-color': cat.color }}
            >
              <cat.icon size={14} />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="event-grid stagger-children" key={activeCategory + sortBy}>
          {sortedEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        {sortedEvents.length === 0 && (
          <div className="event-grid__empty">
            <p>No events found in this category. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}
