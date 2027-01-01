import { useEffect, useState } from 'react';
import { ArtistsEventsSection } from './components/ArtistsEventsSection';
import { BookingSection } from './components/BookingSection';
import { Hero } from './components/Hero';
import { LessonsSection } from './components/LessonsSection';
import { LocationFooter } from './components/LocationFooter';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TalentSupportSection } from './components/TalentSupportSection';
import { STUDIO_SERVICES } from './data/studioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(STUDIO_SERVICES[0].title);
  const [presetNote, setPresetNote] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.protocol.startsWith('http')) {
      return;
    }
    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = currentUrl;
    }
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = currentUrl;
    }
  }, []);

  const scrollToBooking = (serviceTitle?: string, noteText?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    if (noteText !== undefined) {
      setPresetNote(noteText);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookEvent = (artistName?: string) => {
    const note = artistName
      ? `Event booking request featuring ${artistName} (please share event type, date, and venue).`
      : 'Event booking request for studio artists (please share event type, date, and venue).';
    scrollToBooking('Live Event & Occasion Performance', note);
  };

  return (
    <div className="min-h-screen bg-white text-[#141417]">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main>
        <Hero onBookClick={() => scrollToBooking()} />

        <ServicesSection onSelectService={(title) => scrollToBooking(title)} />

        <LessonsSection onBookLesson={() => scrollToBooking('Keyboard Lessons')} />

        <TalentSupportSection
          onApplySupport={() =>
            scrollToBooking(
              'Talent Support (Free Music Production)',
              'Applying for free music production support as an upcoming artist.'
            )
          }
        />

        <ArtistsEventsSection onBookEvent={handleBookEvent} />

        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          presetNote={presetNote}
        />
      </main>

      <LocationFooter />
    </div>
  );
}
