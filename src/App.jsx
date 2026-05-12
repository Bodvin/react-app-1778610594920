import React, { useState } from 'react';
import './App.css';

const services = [
  {
    id: 1,
    name: 'Klipp & Styling',
    description: 'Profesjonell klipp og styling tilpasset din stil.',
    price: '400 NOK'
  },
  {
    id: 2,
    name: 'Farging',
    description: 'Moderne og skånsom farging for nytt uttrykk.',
    price: '800 NOK'
  },
  {
    id: 3,
    name: 'Kurbehandling',
    description: 'Gir håret glans og styrke fra rot til spiss.',
    price: '300 NOK'
  },
  {
    id: 4,
    name: 'Brudepakke',
    description: 'Eksklusiv styling for din store dag.',
    price: '1500 NOK'
  }
];

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    serviceId: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleContactClick = () => {
    const email = 'booking@frisor.no';
    window.location.href = `mailto:${email}?subject=Booking forespørsel`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.name && formData.phone && formData.date && formData.serviceId) {
      alert(`Takk for din booking, ${formData.name}! Vi kontakter deg snart.`);
      setFormData({ name: '', phone: '', date: '', serviceId: '' });
      setSubmitted(true);
    } else {
      alert('Vennligst fyll ut alle feltene før du sender inn.');
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <h1>Velkommen til FrisørSalongen</h1>
          <p>Ekspertise og stil for ditt perfekte hår</p>
          <button className="contact-btn" onClick={handleContactClick} aria-label="Kontakt oss via e-post">Kontakt oss</button>
        </div>
      </header>

      <main>
        <section className="services">
          <h2>Tjenester & Priser</h2>
          <ul>
            {services.map(service => (
              <li key={service.id} className="service-item">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span className="price">{service.price}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="booking">
          <h2>Book en time</h2>
          <form onSubmit={handleSubmit} className="booking-form" noValidate>
            <div className="form-group">
              <label htmlFor="name">Navn:</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Telefon:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9+\- ]{7,15}"
                placeholder="f.eks. +47 123 45 678"
                required
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Dato:</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                aria-required="true"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label htmlFor="serviceId">Velg tjeneste:</label>
              <select 
                id="serviceId" 
                name="serviceId" 
                value={formData.serviceId} 
                onChange={handleChange} 
                required 
                aria-required="true"
              >
                <option value="" disabled>-- Velg en tjeneste --</option>
                {services.map(service => (
                  <option key={service.id} value={service.id}>{service.name}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="submit-btn">Send booking</button>
          </form>
          {submitted && <p className="success-msg" role="alert">Din booking er mottatt!</p>}
        </section>
      </main>

      <footer className="footer">
        <p>© 2024 FrisørSalongen. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
