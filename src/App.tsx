import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EssenceSection } from './components/EssenceSection';
import { CabinsAmenities } from './components/CabinsAmenities';
import { BookingWhatsAppSection } from './components/BookingWhatsAppSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SurroundingsSection } from './components/SurroundingsSection';
import { LocationFooter } from './components/LocationFooter';
import { type BookingDraft, getDefaultDates } from './utils/whatsapp';

export function App() {
  const [draft, setDraft] = useState<BookingDraft>(() => {
    const defaults = getDefaultDates();
    return {
      checkIn: defaults.checkIn,
      checkOut: defaults.checkOut,
      adults: 2,
      children: 0,
      preferences: [],
      guestName: '',
      notes: '',
    };
  });

  return (
    <div className="min-h-screen bg-sand text-ink">
      <Navbar />
      <main>
        <Hero draft={draft} onChange={setDraft} />
        <EssenceSection />
        <CabinsAmenities />
        <BookingWhatsAppSection draft={draft} onChange={setDraft} />
        <ReviewsSection />
        <SurroundingsSection />
      </main>
      <LocationFooter />
    </div>
  );
}

export default App;
