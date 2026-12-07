import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Sparkles, MapPin, Calendar } from 'lucide-react';
import { WEDDING_INFO, type Lang } from '../data/weddingData';
import { fireWeddingConfetti } from '../utils/confetti';

interface WelcomeGateProps {
  isOpen: boolean;
  guestName: string;
  lang: Lang;
  onEnter: () => void;
}

export function WelcomeGate({ isOpen, guestName, lang, onEnter }: WelcomeGateProps) {
  const handleBoard = () => {
    fireWeddingConfetti('celebration');
    onEnter();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#043D2D] px-4 py-8"
        >
          {/* Ambient radial luxury glows */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#F4B8C1]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#C8A152]/20 blur-3xl" />

          {/* Subtle gold border frame */}
          <div className="pointer-events-none absolute inset-4 rounded-3xl border border-[#C8A152]/25 sm:inset-8" />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-[#C8A152]/50 bg-[#FAF5EE] shadow-2xl"
          >
            {/* Top Emerald Passport Band */}
            <div className="relative bg-gradient-to-r from-[#043D2D] via-[#065F46] to-[#043D2D] px-6 py-5 text-center text-[#FAF5EE]">
              <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#E2C278] uppercase">
                <Plane className="h-3.5 w-3.5" />
                <span>{WEDDING_INFO.cabinClass} • {WEDDING_INFO.flightNumber}</span>
              </div>
              <p className="mt-1.5 text-[11px] tracking-[0.2em] text-[#F4B8C1] uppercase">
                {WEDDING_INFO.families[lang]}
              </p>
            </div>

            {/* Inner Cream Invitation Card */}
            <div className="paper-grain relative px-6 py-8 text-center sm:px-10 sm:py-10">
              {/* Personalized To Badge */}
              <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#F4B8C1] bg-[#FDF2F4] px-4 py-1.5 text-xs font-semibold text-[#043D2D]">
                <span className="text-[#8E4B59] uppercase tracking-wider">
                  {lang === 'en' ? 'Prepared For:' : 'Préparé Pour :'}
                </span>
                <span className="font-bold text-[#065F46]">{guestName}</span>
              </div>

              <p className="text-xs font-medium tracking-[0.22em] text-[#4D5E55] uppercase">
                {lang === 'en'
                  ? 'Cordially Invite You to Celebrate'
                  : 'Ont la Joie de Vous Inviter au Mariage de'}
              </p>

              <h1 className="font-script mt-3 text-5xl leading-tight text-[#043D2D] sm:text-6xl">
                {WEDDING_INFO.groom}
                <span className="mx-2 block text-3xl text-[#C8A152] sm:inline">&amp;</span>
                {WEDDING_INFO.bride}
              </h1>

              {/* Color dots preview */}
              <div className="mt-5 flex items-center justify-center gap-2.5">
                <span className="h-3.5 w-3.5 rounded-full bg-[#065F46] ring-2 ring-[#C8A152]/60" title="Emerald Green" />
                <span className="h-3.5 w-3.5 rounded-full bg-[#EBD6BC] ring-2 ring-[#C8A152]/60" title="Beige" />
                <span className="h-3.5 w-3.5 rounded-full bg-[#F4B8C1] ring-2 ring-[#C8A152]/60" title="Blush Pink" />
              </div>

              {/* Quick flight info pills */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#18241E]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D2B8] bg-[#F3E7D7]/70 px-3.5 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#065F46]" />
                  {WEDDING_INFO.shortDate}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D2B8] bg-[#F3E7D7]/70 px-3.5 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#065F46]" />
                  Ngaoundéré, Cameroon
                </span>
              </div>

              {/* Primary CTA */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleBoard}
                className="group relative mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#065F46] px-7 py-4 text-sm font-semibold tracking-wider text-[#FAF5EE] uppercase shadow-lg shadow-[#065F46]/30 transition hover:bg-[#043D2D]"
              >
                <Sparkles className="h-4 w-4 text-[#F4B8C1] transition-transform group-hover:rotate-12" />
                <span>
                  {lang === 'en' ? 'Open Your Boarding Pass' : 'Ouvrir Votre Invitation'}
                </span>
                <Plane className="h-4 w-4 text-[#E2C278] transition-transform group-hover:translate-x-1" />
              </motion.button>

              <p className="mt-4 text-[11px] tracking-widest text-[#4D5E55]/80 uppercase">
                {WEDDING_INFO.hashtag} • {WEDDING_INFO.domain}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

