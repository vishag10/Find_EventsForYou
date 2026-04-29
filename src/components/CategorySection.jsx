import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { categories } from '../data/categories';
import { events } from '../data/events';
import './CategorySection.css';

export default function CategorySection() {
  const getCount = (catId) => events.filter(e => e.category === catId).length;

  return (
    <section className="categories section" id="categories-section">
      <div className="container">
        <div className="section-header">
          <h2>
            <Layers size={28} />
            Browse by Category
          </h2>
        </div>

        <div className="categories__grid stagger-children">
          {categories.map((cat) => (
            <Link
              to={`/?category=${cat.id}`}
              key={cat.id}
              className="categories__card glass-card"
              id={`category-card-${cat.id}`}
            >
              <div
                className="categories__card-icon"
                style={{ background: cat.bgColor, color: cat.color }}
              >
                <cat.icon size={28} />
              </div>
              <h3 className="categories__card-name">{cat.name}</h3>
              <p className="categories__card-desc">{cat.description}</p>
              <span className="categories__card-count" style={{ color: cat.color }}>
                {getCount(cat.id)} events
              </span>
              <div
                className="categories__card-glow"
                style={{ background: cat.gradient }}
              ></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
