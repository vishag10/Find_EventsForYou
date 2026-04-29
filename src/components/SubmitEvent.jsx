import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PlusCircle, CheckCircle, MapPin } from 'lucide-react';
import { categories } from '../data/categories';
import './SubmitEvent.css';

// Fix leaflet default marker
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function LocationPicker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return position ? <Marker position={position} /> : null;
}

export default function SubmitEvent() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    date: '',
    time: '',
    endTime: '',
    venue: '',
    address: '',
    city: '',
    state: '',
    price: '',
    imageUrl: '',
    organizer: '',
    tags: '',
  });
  const [position, setPosition] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Event title is required';
    if (!formData.description.trim()) errs.description = 'Description is required';
    if (!formData.category) errs.category = 'Select a category';
    if (!formData.date) errs.date = 'Date is required';
    if (!formData.time) errs.time = 'Start time is required';
    if (!formData.venue.trim()) errs.venue = 'Venue is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // In a real app, this would POST to an API
    console.log('Event submitted:', {
      ...formData,
      lat: position?.[0],
      lng: position?.[1],
      price: Number(formData.price) || 0,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="submit-event__success" id="submit-success">
        <div className="submit-event__success-content animate-fade-in-up">
          <div className="submit-event__success-icon">
            <CheckCircle size={64} />
          </div>
          <h2>Event Submitted! 🎉</h2>
          <p>Your event has been submitted for review. Our team will approve it within 24 hours.</p>
          <button className="btn btn-primary" onClick={() => { setSubmitted(false); setFormData({ title: '', description: '', category: '', date: '', time: '', endTime: '', venue: '', address: '', city: '', state: '', price: '', imageUrl: '', organizer: '', tags: '' }); setPosition(null); }}>
            <PlusCircle size={18} /> Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="submit-event" id="submit-event-page">
      <div className="container">
        <div className="submit-event__header animate-fade-in-up">
          <h1>Submit Your <span className="text-gradient">Event</span></h1>
          <p>Are you an event organizer? Get your event featured on EventPulse and reach thousands of people.</p>
        </div>

        <form className="submit-event__form animate-fade-in-up" onSubmit={handleSubmit} style={{ animationDelay: '150ms' }}>
          <div className="submit-event__grid">
            {/* Title */}
            <div className="submit-event__field submit-event__field--full">
              <label className="input-label" htmlFor="submit-title">Event Title *</label>
              <input
                type="text"
                className={`input-field ${errors.title ? 'input-field--error' : ''}`}
                name="title"
                id="submit-title"
                placeholder="e.g. Neon Frequencies Music Festival"
                value={formData.title}
                onChange={handleChange}
              />
              {errors.title && <span className="submit-event__error">{errors.title}</span>}
            </div>

            {/* Description */}
            <div className="submit-event__field submit-event__field--full">
              <label className="input-label" htmlFor="submit-description">Description *</label>
              <textarea
                className={`input-field submit-event__textarea ${errors.description ? 'input-field--error' : ''}`}
                name="description"
                id="submit-description"
                placeholder="Tell people what to expect at your event..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
              {errors.description && <span className="submit-event__error">{errors.description}</span>}
            </div>

            {/* Category */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-category">Category *</label>
              <select
                className={`input-field ${errors.category ? 'input-field--error' : ''}`}
                name="category"
                id="submit-category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.category && <span className="submit-event__error">{errors.category}</span>}
            </div>

            {/* Date */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-date">Date *</label>
              <input
                type="date"
                className={`input-field ${errors.date ? 'input-field--error' : ''}`}
                name="date"
                id="submit-date"
                value={formData.date}
                onChange={handleChange}
              />
              {errors.date && <span className="submit-event__error">{errors.date}</span>}
            </div>

            {/* Start Time */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-time">Start Time *</label>
              <input
                type="time"
                className={`input-field ${errors.time ? 'input-field--error' : ''}`}
                name="time"
                id="submit-time"
                value={formData.time}
                onChange={handleChange}
              />
              {errors.time && <span className="submit-event__error">{errors.time}</span>}
            </div>

            {/* End Time */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-endTime">End Time</label>
              <input
                type="time"
                className="input-field"
                name="endTime"
                id="submit-endTime"
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>

            {/* Venue */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-venue">Venue *</label>
              <input
                type="text"
                className={`input-field ${errors.venue ? 'input-field--error' : ''}`}
                name="venue"
                id="submit-venue"
                placeholder="e.g. Phoenix Arena"
                value={formData.venue}
                onChange={handleChange}
              />
              {errors.venue && <span className="submit-event__error">{errors.venue}</span>}
            </div>

            {/* Address */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-address">Address</label>
              <input
                type="text"
                className="input-field"
                name="address"
                id="submit-address"
                placeholder="Full address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            {/* City */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-city">City *</label>
              <input
                type="text"
                className={`input-field ${errors.city ? 'input-field--error' : ''}`}
                name="city"
                id="submit-city"
                placeholder="e.g. Bangalore"
                value={formData.city}
                onChange={handleChange}
              />
              {errors.city && <span className="submit-event__error">{errors.city}</span>}
            </div>

            {/* State */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-state">State</label>
              <input
                type="text"
                className="input-field"
                name="state"
                id="submit-state"
                placeholder="e.g. Karnataka"
                value={formData.state}
                onChange={handleChange}
              />
            </div>

            {/* Price */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-price">Price (₹)</label>
              <input
                type="number"
                className="input-field"
                name="price"
                id="submit-price"
                placeholder="0 for free events"
                value={formData.price}
                onChange={handleChange}
                min="0"
              />
            </div>

            {/* Image URL */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-imageUrl">Image URL</label>
              <input
                type="url"
                className="input-field"
                name="imageUrl"
                id="submit-imageUrl"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>

            {/* Organizer */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-organizer">Organizer Name</label>
              <input
                type="text"
                className="input-field"
                name="organizer"
                id="submit-organizer"
                placeholder="Your organization name"
                value={formData.organizer}
                onChange={handleChange}
              />
            </div>

            {/* Tags */}
            <div className="submit-event__field">
              <label className="input-label" htmlFor="submit-tags">Tags (comma separated)</label>
              <input
                type="text"
                className="input-field"
                name="tags"
                id="submit-tags"
                placeholder="e.g. Music, Festival, DJ"
                value={formData.tags}
                onChange={handleChange}
              />
            </div>

            {/* Map Picker */}
            <div className="submit-event__field submit-event__field--full">
              <label className="input-label">
                <MapPin size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Pin Location on Map (click to set)
              </label>
              <div className="submit-event__map-wrap">
                <MapContainer
                  center={[20.5937, 78.9629]}
                  zoom={5}
                  className="submit-event__map"
                  scrollWheelZoom={true}
                >
                  <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  />
                  <LocationPicker position={position} setPosition={setPosition} />
                </MapContainer>
              </div>
              {position && (
                <span className="submit-event__coords">
                  📍 Lat: {position[0].toFixed(4)}, Lng: {position[1].toFixed(4)}
                </span>
              )}
            </div>
          </div>

          <button type="submit" className="btn btn-primary submit-event__submit" id="submit-event-btn">
            <PlusCircle size={18} />
            Submit Event for Review
          </button>
        </form>
      </div>
    </div>
  );
}
