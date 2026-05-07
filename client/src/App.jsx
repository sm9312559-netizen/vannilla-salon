import React, { useState, useEffect } from 'react';
import { Calendar, Phone, User, Clock, Scissors, Sparkles, Heart, Star } from 'lucide-react';

function App() {
  const [services, setServices] = useState([]);
  const [bookingStatus, setBookingStatus] = useState('idle'); // idle, loading, success, error

  useEffect(() => {
    // Fetch services from Node.js backend
    fetch('http://localhost:5000/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error fetching services:", err));
  }, []);

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingStatus('loading');
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        setBookingStatus('success');
      } else {
        setBookingStatus('error');
      }
    } catch (error) {
      setBookingStatus('error');
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="site-header">
        <nav className="container nav">
          <div className="brand">
            <h1 className="text-logo">Premium Beauty</h1>
          </div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#booking" className="btn btn--gold btn--sm">Book Now</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero__overlay"></div>
        <div className="hero__grid container">
          <div className="hero__content">
            <span className="eyebrow">Luxury Experience</span>
            <h1>Luxury Beauty Experience in Mumbai</h1>
            <p className="lead">Hair, Skin & Bridal Experts</p>
            <div className="hero__cta">
              <a href="#booking" className="btn btn--gold">Book Appointment</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section section--services">
        <div className="container">
          <div className="section__head">
            <h2>Our Signature Services</h2>
            <p>Experience the pinnacle of luxury with our curated beauty treatments.</p>
          </div>
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-card__icon">
                  {service.icon === 'hair' && <Scissors />}
                  {service.icon === 'skin' && <Sparkles />}
                  {service.icon === 'bridal' && <Heart />}
                  {service.icon === 'nail' && <Star />}
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-card__footer">
                  <span className="price">Starting from {service.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="section section--booking">
        <div className="container booking-container">
          <div className="booking-content">
            <h2>Book Your Experience</h2>
            <p>Select your preferred service and time.</p>
          </div>

          <div className="form-wrapper">
            {bookingStatus === 'success' ? (
              <div className="success-message">
                <h3>Booking Successful!</h3>
                <p>We will contact you shortly.</p>
                <button onClick={() => setBookingStatus('idle')} className="btn">New Booking</button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleBooking}>
                <div className="form-group">
                  <label><User size={16} /> Name</label>
                  <input type="text" name="name" required />
                </div>
                <div className="form-group">
                  <label><Phone size={16} /> Phone</label>
                  <input type="tel" name="phone" required />
                </div>
                <div className="form-group">
                  <label>Service</label>
                  <select name="service" required>
                    {services.map(s => <option key={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label><Calendar size={16} /> Date</label>
                    <input type="date" name="date" required />
                  </div>
                  <div className="form-group">
                    <label><Clock size={16} /> Time</label>
                    <input type="time" name="time" required />
                  </div>
                </div>
                <button type="submit" className="btn btn--gold btn--full" disabled={bookingStatus === 'loading'}>
                  {bookingStatus === 'loading' ? 'Processing...' : 'Request Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
