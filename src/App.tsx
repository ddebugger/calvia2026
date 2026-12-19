import { useState, useEffect } from 'react';
import { WelcomeGate } from './components/WelcomeGate';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LoveStorySection } from './components/LoveStorySection';
// import { BoardingPassStudio } from './components/BoardingPassStudio';
import { ScheduleVenueSection } from './components/ScheduleVenueSection';
import { DressCodeSection } from './components/DressCodeSection';
import { GallerySection } from './components/GallerySection';
import { WeddingCrewSection } from './components/WeddingCrewSection';
import { RsvpSection } from './components/RsvpSection';
import { GiftsSection } from './components/GiftsSection';
import { GuestbookSection } from './components/GuestbookSection';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import type { Lang } from './data/weddingData';

function getInitialGuestFromUrl(): string {
  if (typeof window === 'undefined') return 'Innovative Clan';
  const params = new URLSearchParams(window.location.search);
  const invited = params.get('to') || params.get('guest');
  return invited?.trim() || 'Innovative Clan';
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [guestName, setGuestName] = useState<string>(getInitialGuestFromUrl);
  const [gateOpen, setGateOpen] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('calvia2026_boarded') !== 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleEnterSite = () => {
    setGateOpen(false);
    try {
      sessionStorage.setItem('calvia2026_boarded', 'true');
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#18241E]">
      <WelcomeGate
        isOpen={gateOpen}
        guestName={guestName}
        lang={lang}
        onEnter={handleEnterSite}
      />

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))}
      />

      <main>
        <HeroSection lang={lang} />
        <LoveStorySection lang={lang} />
        {/* <BoardingPassStudio
          key={guestName}
          initialGuestName={guestName}
          lang={lang}
        /> */}
        <ScheduleVenueSection lang={lang} />
        <DressCodeSection lang={lang} />
        <GallerySection lang={lang} />
        <WeddingCrewSection lang={lang} />
        <RsvpSection
          initialGuestName={guestName}
          lang={lang}
          onSyncGuestName={setGuestName}
        />
        <GiftsSection lang={lang} />
        <GuestbookSection lang={lang} />
        <FaqContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}

