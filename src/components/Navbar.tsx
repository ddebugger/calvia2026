import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Globe } from 'lucide-react';
import { WEDDING_INFO, type Lang } from '../data/weddingData';
import { fireWeddingConfetti } from '../utils/confetti';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: { en: 'Home', fr: 'Accueil' } },
  { href: '#story', label: { en: 'Our Story', fr: 'Histoire' } },
  // { href: '#boarding-pass', label: { en: 'Boarding Pass', fr: 'Invitation' } },
  { href: '#schedule', label: { en: 'Schedule', fr: 'Programme' } },
  { href: '#dress-code', label: { en: 'Colors', fr: 'Couleurs' } },
  { href: '#gallery', label: { en: 'Gallery', fr: 'Galerie' } },
  { href: '#gifts', label: { en: 'Gifts', fr: 'Cadeaux' } },
  { href: '#wishes', label: { en: 'Wishes', fr: 'Vœux' } },
];

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E6D2B8]/80 bg-[#FAF5EE]/92 py-3 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-[#043D2D]/70 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram Logo */}
        <a href="#home" className="group flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full border font-serif text-base font-bold transition ${
              scrolled
                ? 'border-[#C8A152] bg-[#065F46] text-[#FAF5EE]'
                : 'border-[#E2C278]/80 bg-[#043D2D]/70 text-[#FAF5EE] backdrop-blur-sm'
            }`}
          >
            {WEDDING_INFO.monogram}
          </div>
          <div className="leading-tight">
            <span
              className={`block font-serif text-lg font-semibold tracking-wide transition ${
                scrolled ? 'text-[#043D2D]' : 'text-[#FAF5EE]'
              }`}
            >
              {WEDDING_INFO.brandName}
              <span className="ml-1 text-[#C8A152]">’26</span>
            </span>
            <span
              className={`block text-[10px] font-medium tracking-[0.22em] uppercase transition ${
                scrolled ? 'text-[#4D5E55]' : 'text-[#F4B8C1]'
              }`}
            >
              19 DEC 2026
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs font-semibold tracking-wider uppercase transition hover:text-[#C8A152] ${
                scrolled ? 'text-[#18241E]' : 'text-[#FAF5EE]/95'
              }`}
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Confetti sparkle fun button */}
          <button
            type="button"
            onClick={() => fireWeddingConfetti('soft')}
            title={lang === 'en' ? 'Celebrate!' : 'Célébrer !'}
            className={`hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition sm:inline-flex ${
              scrolled
                ? 'border-[#F4B8C1] bg-[#FDF2F4] text-[#065F46] hover:bg-[#F4B8C1]/40'
                : 'border-[#FAF5EE]/30 bg-white/10 text-[#F4B8C1] hover:bg-white/20'
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold tracking-wider uppercase transition ${
              scrolled
                ? 'border-[#E6D2B8] bg-[#F3E7D7] text-[#043D2D] hover:border-[#065F46]'
                : 'border-[#FAF5EE]/30 bg-white/10 text-[#FAF5EE] hover:bg-white/20'
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-[#C8A152]" />
            <span>{lang === 'en' ? 'FR' : 'EN'}</span>
          </button>

          {/* RSVP Pill */}
          <a
            href="#rsvp"
            className="hidden rounded-full bg-[#065F46] px-5 py-2.5 text-xs font-semibold tracking-widest text-[#FAF5EE] uppercase shadow-md shadow-[#065F46]/25 transition hover:bg-[#043D2D] sm:inline-flex"
          >
            RSVP
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? 'border-[#E6D2B8] bg-[#F3E7D7] text-[#043D2D]'
                : 'border-white/30 bg-white/10 text-white'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#E6D2B8] bg-[#FAF5EE] shadow-xl lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-5 py-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#18241E] transition hover:bg-[#F3E7D7] hover:text-[#065F46]"
                >
                  {item.label[lang]}
                </a>
              ))}
              <a
                href="#rsvp"
                onClick={() => setMobileOpen(false)}
                className="mt-3 rounded-full bg-[#065F46] px-5 py-3 text-center text-xs font-bold tracking-widest text-[#FAF5EE] uppercase"
              >
                {lang === 'en' ? 'Confirm Attendance (RSVP)' : 'Confirmer Votre Présence'}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

