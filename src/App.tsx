import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Doctors from './components/Doctors';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import AppointmentModal from './components/AppointmentModal';
import Footer from './components/Footer';

function App() {
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navigation onBookAppointment={() => setShowAppointmentModal(true)} />
      <Hero onBookAppointment={() => setShowAppointmentModal(true)} />
      <About />
      <Doctors />
      <Services />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
      {showAppointmentModal && (
        <AppointmentModal onClose={() => setShowAppointmentModal(false)} />
      )}
    </div>
  );
}

export default App;
