import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarPlus,
  Heart,
  MapPin,
  Plane,
  // Ticket,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { HERO_IMAGE, WEDDING_INFO, type Lang } from '../data/weddingData';
import { downloadWeddingICS } from '../utils/calendar';

interface HeroSectionProps {
  lang: Lang;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_INFO.weddingDateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
  };
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const countdownUnits = [
    { value: timeLeft.days, label: lang === 'en' ? 'Days' : 'Jours' },
    { value: timeLeft.hours, label: lang === 'en' ? 'Hours' : 'Heures' },
    { value: timeLeft.minutes, label: lang === 'en' ? 'Minutes' : 'Minutes' },
    { value: timeLeft.seconds, label: lang === 'en' ? 'Seconds' : 'Secondes' },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Full-bleed Background Couple Photo */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Nfor Carlton & Nwenjoh Sylvia"
          className="h-full w-full object-cover object-[50%_20%] scale-105"
        />
        {/* Layered Emerald + Warm Espresso Atmospheric Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#043D2D]/82 via-[#043D2D]/60 to-[#043D2D]/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#043D2D]/50 via-transparent to-[#043D2D]/50" />
      </div>

      {/* Floating ambient blush & gold particles */}
      <motion.div
        animate={{ y: [-10, 12, -10], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 right-12 h-64 w-64 rounded-full bg-[#F4B8C1]/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [14, -12, 14], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 left-10 h-72 w-72 rounded-full bg-[#E2C278]/20 blur-3xl"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        {/* Flight Badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#E2C278]/45 bg-[#043D2D]/65 px-5 py-2 text-xs font-semibold tracking-[0.24em] text-[#FAF5EE] uppercase backdrop-blur-md"
        >
          <Plane className="h-3.5 w-3.5 text-[#E2C278]" />
          <span>{WEDDING_INFO.cabinClass}</span>
          <span className="text-[#F4B8C1]">•</span>
          <span className="text-[#E2C278]">FLIGHT {WEDDING_INFO.flightNumber}</span>
          <span className="text-[#F4B8C1]">•</span>
          <span>NGAOUNDÉRÉ</span>
        </motion.div>

        {/* Family Invitation Line */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mt-6 text-xs font-medium tracking-[0.26em] text-[#F4B8C1] uppercase sm:text-sm"
        >
          {WEDDING_INFO.families[lang]}
        </motion.p>

        {/* Couple Calligraphy Title */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="font-script mt-3 text-6xl leading-[1.12] text-[#FAF5EE] drop-shadow-lg sm:text-7xl md:text-8xl"
        >
          {WEDDING_INFO.groom}
          <span className="mx-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E2C278]/60 bg-[#065F46]/80 font-serif text-2xl text-[#E2C278] align-middle sm:h-14 sm:w-14 sm:text-3xl">
            &amp;
          </span>
          {WEDDING_INFO.bride}
        </motion.h1>

        {/* Subtle Heart & Flight Route Divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-4 flex max-w-md items-center justify-center gap-3 text-[#F4B8C1]"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E2C278]/70" />
          <Heart className="h-4 w-4 fill-[#F4B8C1] text-[#F4B8C1]" />
          <span className="font-serif text-sm tracking-[0.2em] text-[#F3E7D7] uppercase">
            {WEDDING_INFO.dateDisplay[lang]}
          </span>
          <Heart className="h-4 w-4 fill-[#F4B8C1] text-[#F4B8C1]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E2C278]/70" />
        </motion.div>

        {/* Boarding Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38 }}
          className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-3 rounded-3xl border border-[#E2C278]/35 bg-[#FAF5EE]/12 p-4 text-[#FAF5EE] backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-[#E2C278]/25"
        >
          <div className="flex flex-col items-center justify-center px-3 py-1">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-[#F4B8C1] uppercase">
              <Clock className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Solemnisation' : 'Bénédiction'}
            </span>
            <span className="mt-1 font-serif text-2xl font-semibold text-[#FAF5EE]">
              {WEDDING_INFO.solemnisationTime}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-3 py-1">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-[#F4B8C1] uppercase">
              <Clock className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Reception' : 'Réception'}
            </span>
            <span className="mt-1 font-serif text-2xl font-semibold text-[#FAF5EE]">
              {WEDDING_INFO.receptionTime}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-3 py-1">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-[#E2C278] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Venue' : 'Lieu'}
            </span>
            <span className="mt-1 text-xs font-semibold leading-snug text-[#FAF5EE] sm:text-sm">
              Château Beka Hoséré (Oasis Hotel), Ngaoundéré
            </span>
          </div>
        </motion.div>

        {/* Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48 }}
          className="mt-8"
        >
          <p className="mb-3 text-[11px] font-semibold tracking-[0.28em] text-[#E2C278] uppercase">
            {timeLeft.isLive
              ? lang === 'en'
                ? 'Today is the Day — Welcome Aboard!'
                : 'C’est le Grand Jour — Bienvenue à Bord !'
              : lang === 'en'
              ? 'Countdown to Takeoff'
              : 'Compte à Rebours Avant le Décollage'}
          </p>
          <div className="mx-auto grid max-w-xl grid-cols-4 gap-2.5 sm:gap-4">
            {countdownUnits.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl border border-[#E2C278]/45 bg-[#043D2D]/75 px-2 py-3.5 shadow-lg backdrop-blur-md sm:py-4"
              >
                <div className="font-serif text-3xl font-bold tabular-nums text-[#FAF5EE] sm:text-5xl">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#F4B8C1] uppercase sm:text-xs">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Primary Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#rsvp"
            className="inline-flex items-center gap-2 rounded-full bg-[#F4B8C1] px-7 py-3.5 text-xs font-bold tracking-widest text-[#043D2D] uppercase shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#FAF5EE]"
          >
            <Heart className="h-4 w-4 fill-[#065F46] text-[#065F46]" />
            {lang === 'en' ? 'Confirm Attendance (RSVP)' : 'Confirmer Votre Présence'}
          </a>

          {/* <a
            href="#boarding-pass"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2C278]/70 bg-[#065F46]/80 px-6 py-3.5 text-xs font-semibold tracking-widest text-[#FAF5EE] uppercase backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[#065F46]"
          >
            <Ticket className="h-4 w-4 text-[#E2C278]" />
            {lang === 'en' ? 'Get Boarding Pass' : 'Ma Carte d’Embarquement'}
          </a> */}

          <button
            type="button"
            onClick={downloadWeddingICS}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FAF5EE]/35 bg-white/10 px-5 py-3.5 text-xs font-semibold tracking-widest text-[#FAF5EE] uppercase backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20"
          >
            <CalendarPlus className="h-4 w-4 text-[#F4B8C1]" />
            {lang === 'en' ? 'Save Date' : 'Agenda'}
          </button>
        </motion.div>

        {/* Wedding Colors Pill Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 inline-flex items-center gap-4 rounded-full border border-white/15 bg-black/20 px-5 py-2 text-[11px] font-medium text-[#F3E7D7] backdrop-blur-sm"
        >
          <span className="tracking-widest uppercase text-[#E2C278]">
            {lang === 'en' ? 'Wedding Colors:' : 'Couleurs :'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#065F46] ring-1 ring-white/60" />
            Emerald Green
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#EBD6BC] ring-1 ring-white/60" />
            Beige
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#F4B8C1] ring-1 ring-white/60" />
            Blush Pink
          </span>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#story"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="mx-auto mt-10 flex w-fit flex-col items-center text-[#FAF5EE]/70 transition hover:text-[#F4B8C1]"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase">
            {lang === 'en' ? 'Explore' : 'Découvrir'}
          </span>
          <ChevronDown className="mt-1 h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}

