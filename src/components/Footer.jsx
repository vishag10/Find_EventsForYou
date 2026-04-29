import { Link } from 'react-router-dom';
import { Zap, Globe, Mail, ArrowRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <div className="footer__logo-icon"><Zap size={18} /></div>
              <span>Event<span className="text-gradient">Pulse</span></span>
            </Link>
            <p className="footer__tagline">
              Discover the best events happening in your city.
              Concerts, comedy, tech, nightlife, and more.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Website"><Globe size={18} /></a>
              <a href="#" className="footer__social" aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Explore</h4>
            <Link to="/" className="footer__link">All Events</Link>
            <Link to="/map" className="footer__link">Map View</Link>
            <Link to="/?category=music" className="footer__link">Music</Link>
            <Link to="/?category=comedy" className="footer__link">Comedy</Link>
            <Link to="/?category=tech" className="footer__link">Tech</Link>
          </div>

          {/* For Organizers */}
          <div className="footer__col">
            <h4 className="footer__col-title">For Organizers</h4>
            <Link to="/submit" className="footer__link">Submit Event</Link>
            <a href="#" className="footer__link">Pricing</a>
            <a href="#" className="footer__link">Promote Event</a>
            <a href="#" className="footer__link">Analytics</a>
          </div>

          {/* Newsletter */}
          <div className="footer__col">
            <h4 className="footer__col-title">Stay Updated</h4>
            <p className="footer__newsletter-text">Get weekly event picks delivered to your inbox.</p>
            <form className="footer__newsletter" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                className="footer__newsletter-input"
                placeholder="your@email.com"
                id="footer-newsletter-input"
              />
              <button type="submit" className="footer__newsletter-btn" id="footer-newsletter-btn">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 EventPulse. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
