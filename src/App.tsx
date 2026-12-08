import { useState } from 'react';
import Navbar from './components/Navbar';
import Services from './sections/Services';
import Doctors from './sections/Doctors';
import Booking from './sections/Booking';
import LocationFooterSection from './sections/LocationFooter';
import Hero from './sections/Hero';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Services onSelectService={setSelectedService} />
        <Doctors onSelectDoctor={setSelectedDoctor} />
        <Booking selectedService={selectedService} selectedDoctor={selectedDoctor} />
        <LocationFooterSection />
      </main>
    </div>
  );
}
