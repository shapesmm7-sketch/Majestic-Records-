import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Hero } from './components/Hero';
import { LessonsSection } from './components/LessonsSection';
import { LocationFooter } from './components/LocationFooter';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { STUDIO_SERVICES } from './data/studioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(STUDIO_SERVICES[0].title);

  const scrollToBooking = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#141417]">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main>
        <Hero onBookClick={() => scrollToBooking()} />

        <ServicesSection onSelectService={(title) => scrollToBooking(title)} />

        <LessonsSection onBookLesson={() => scrollToBooking('Keyboard Lessons')} />

        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <LocationFooter />
    </div>
  );
}
