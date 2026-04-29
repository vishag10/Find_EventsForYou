import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, MapPin, Menu, X, Zap } from 'lucide-react';
import { searchEvents } from '../data/events';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      setSearchResults(searchEvents(searchQuery).slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const navLinks = [
    { to: '/', label: 'Explore' },
    { to: '/map', label: 'Map View' },
    { to: '/submit', label: 'Submit Event' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`} id="main-navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo" id="navbar-logo">
          <div className="navbar__logo-icon">
            <Zap size={20} />
          </div>
          <span className="navbar__logo-text">Event<span className="text-gradient">Pulse</span></span>
        </Link>

        <div className={`navbar__links ${isMobileMenuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
              id={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar__actions">
          <button
            className="navbar__search-toggle"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            id="navbar-search-toggle"
            aria-label="Toggle search"
          >
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          <button
            className="navbar__mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="navbar-mobile-toggle"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Search Dropdown */}
      <div className={`navbar__search ${isSearchOpen ? 'navbar__search--open' : ''}`}>
        <div className="container">
          <div className="navbar__search-input-wrap">
            <Search size={18} className="navbar__search-icon" />
            <input
              type="text"
              className="navbar__search-input"
              placeholder="Search events, cities, venues..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={isSearchOpen}
              id="navbar-search-input"
            />
          </div>
          {searchResults.length > 0 && (
            <div className="navbar__search-results">
              {searchResults.map(event => (
                <Link
                  to={`/event/${event.id}`}
                  key={event.id}
                  className="navbar__search-result"
                  id={`search-result-${event.id}`}
                >
                  <img src={event.image} alt="" className="navbar__search-result-img" />
                  <div>
                    <div className="navbar__search-result-title">{event.title}</div>
                    <div className="navbar__search-result-meta">
                      <MapPin size={12} /> {event.venue}, {event.city}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
