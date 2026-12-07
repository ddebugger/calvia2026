import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Plane,
  Copy,
  Check,
  Sparkles,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import { WEDDING_INFO, type Lang } from '../data/weddingData';
import { downloadBoardingPassPNG } from '../utils/boardingPassCanvas';
import { fireWeddingConfetti } from '../utils/confetti';

interface BoardingPassStudioProps {
  initialGuestName: string;
  lang: Lang;
}

const SEAT_PRESETS = ['01A • LOVE', '07C • VIP', '19D • ROYAL', '26F • BLUSH'];

export function BoardingPassStudio({ initialGuestName, lang }: BoardingPassStudioProps) {
  const [guestName, setGuestName] = useState(initialGuestName);
  const [partySize, setPartySize] = useState(1);
  const [seatCode, setSeatCode] = useState(SEAT_PRESETS[0]);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleDownload = () => {
    downloadBoardingPassPNG({
      guestName: guestName.trim() || 'Honored Guest',
      partySize,
      seatCode,
    });
    fireWeddingConfetti('soft');
  };

  const handleSharePersonalLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('to', guestName.trim() || 'Honored Guest');
    url.hash = 'boarding-pass';
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const displayGuest = guestName.trim() || 'Honored Guest';

  return (
    <section
      id="boarding-pass"
      className="relative overflow-hidden bg-gradient-to-b from-[#043D2D] via-[#065F46] to-[#043D2D] py-24 text-[#FAF5EE] sm:py-28"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#F4B8C1]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-96 w-96 rounded-full bg-[#E2C278]/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2C278]/50 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#F4B8C1] uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E2C278]" />
            {lang === 'en' ? 'Interactive VIP Pass' : 'Carte d’Embarquement VIP'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#FAF5EE] sm:text-5xl">
            {lang === 'en'
              ? 'Your Love Class Boarding Pass'
              : 'Votre Carte d’Embarquement Classe Amour'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E6D2B8] sm:text-base">
            {lang === 'en'
              ? 'Personalize your official #CalVia2026 invitation ticket with your name and download a crisp keepsake pass for the big day.'
              : 'Personnalisez votre invitation officielle #CalVia2026 avec votre nom et téléchargez-la pour le grand jour.'}
          </p>
        </motion.div>

        {/* Personalization Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 rounded-3xl border border-[#E2C278]/30 bg-white/10 p-5 backdrop-blur-md sm:grid-cols-12"
        >
          <div className="sm:col-span-5">
            <label className="mb-1.5 block text-[11px] font-semibold tracking-widest text-[#F4B8C1] uppercase">
              {lang === 'en' ? 'Guest / Group Name' : 'Nom de l’Invité / Groupe'}
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              maxLength={32}
              placeholder="e.g. Innovative Clan"
              className="w-full rounded-xl border border-[#E2C278]/40 bg-[#043D2D]/70 px-4 py-2.5 text-sm font-medium text-[#FAF5EE] placeholder-[#E6D2B8]/50 outline-none transition focus:border-[#F4B8C1]"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1.5 block text-[11px] font-semibold tracking-widest text-[#F4B8C1] uppercase">
              {lang === 'en' ? 'Seats' : 'Places'}
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-[#E2C278]/40 bg-[#043D2D]/70 px-3 py-2">
              <Users className="h-4 w-4 text-[#E2C278]" />
              <select
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-medium text-[#FAF5EE] outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n} className="bg-[#043D2D] text-[#FAF5EE]">
                    {n} {n === 1 ? (lang === 'en' ? 'Guest' : 'Invité') : lang === 'en' ? 'Guests' : 'Invités'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="sm:col-span-4">
            <label className="mb-1.5 block text-[11px] font-semibold tracking-widest text-[#F4B8C1] uppercase">
              {lang === 'en' ? 'Cabin Seat' : 'Siège Cabine'}
            </label>
            <select
              value={seatCode}
              onChange={(e) => setSeatCode(e.target.value)}
              className="w-full rounded-xl border border-[#E2C278]/40 bg-[#043D2D]/70 px-4 py-2.5 text-sm font-medium text-[#FAF5EE] outline-none"
            >
              {SEAT_PRESETS.map((seat) => (
                <option key={seat} value={seat} className="bg-[#043D2D] text-[#FAF5EE]">
                  {seat}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Live Interactive Boarding Pass Ticket */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-8 max-w-5xl"
        >
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#C8A152] bg-[#FAF5EE] text-[#18241E] shadow-2xl shadow-black/40">
            {/* Ticket Top Band */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#043D2D] via-[#065F46] to-[#043D2D] px-6 py-4 text-[#FAF5EE] sm:px-8">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.24em] uppercase">
                <Plane className="h-4 w-4 text-[#E2C278]" />
                <span>LOVE CLASS</span>
                <span className="text-[#F4B8C1]">|</span>
                <span className="text-[#E2C278]">BOARDING PASS</span>
              </div>
              <div className="text-xs font-semibold tracking-[0.2em] text-[#F4B8C1] uppercase">
                FLIGHT {WEDDING_INFO.flightNumber} • {WEDDING_INFO.shortDate}
              </div>
            </div>

            {/* Gold foil hairline */}
            <div className="gold-shimmer h-1 w-full" />

            {/* Main + Tear-off Stub Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Main Ticket Left (8 cols) */}
              <div className="paper-grain relative p-6 sm:p-8 lg:col-span-8">
                {/* Blush glow accent */}
                <div className="pointer-events-none absolute right-0 bottom-0 h-52 w-52 rounded-full bg-[#F4B8C1]/25 blur-3xl" />

                <div className="relative flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4D5E55] uppercase">
                      {WEDDING_INFO.families[lang]}
                    </p>
                    <h3 className="font-script mt-1 text-4xl text-[#043D2D] sm:text-5xl">
                      {WEDDING_INFO.groom}{' '}
                      <span className="text-[#C8A152]">&amp;</span>{' '}
                      {WEDDING_INFO.bride}
                    </h3>
                  </div>

                  {/* Circular Passport Stamp */}
                  <div className="flex h-20 w-20 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#C8A152] bg-[#FDF2F4]/90 text-center shadow-sm">
                    <span className="text-[8px] font-bold tracking-widest text-[#065F46] uppercase">
                      NGAOUNDÉRÉ
                    </span>
                    <Plane className="my-0.5 h-4 w-4 text-[#C8A152]" />
                    <span className="text-[8px] font-bold tracking-widest text-[#065F46] uppercase">
                      CAMEROON
                    </span>
                  </div>
                </div>

                {/* Route Strip */}
                <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#E6D2B8] bg-[#F3E7D7]/60 px-4 py-3 sm:px-5">
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                      {lang === 'en' ? 'Passenger' : 'Passager'}
                    </span>
                    <span className="font-serif text-xl font-bold text-[#043D2D] sm:text-2xl">
                      {displayGuest}
                    </span>
                  </div>
                  <div className="hidden flex-1 items-center justify-center gap-2 sm:flex">
                    <span className="h-2 w-2 rounded-full bg-[#065F46]" />
                    <span className="h-px flex-1 border-t-2 border-dashed border-[#C8A152]" />
                    <Plane className="h-4 w-4 text-[#065F46]" />
                    <span className="h-px flex-1 border-t-2 border-dashed border-[#C8A152]" />
                    <span className="h-2 w-2 rounded-full bg-[#F4B8C1] ring-2 ring-[#065F46]" />
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                      Destination
                    </span>
                    <span className="font-serif text-xl font-bold text-[#065F46] sm:text-2xl">
                      NGE • CMR
                    </span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                      Date
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#043D2D]">
                      {WEDDING_INFO.shortDate}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                      {lang === 'en' ? 'Solemnisation' : 'Bénédiction'}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#065F46]">
                      {WEDDING_INFO.solemnisationTime}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                      {lang === 'en' ? 'Reception' : 'Réception'}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#065F46]">
                      {WEDDING_INFO.receptionTime}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                      {lang === 'en' ? 'Party Size' : 'Places'}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#043D2D]">
                      {partySize} {partySize === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                </div>

                {/* Venue Banner */}
                <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-[#065F46] px-4 py-3 text-xs font-semibold text-[#FAF5EE] sm:text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F4B8C1]" />
                  <span>
                    {WEDDING_INFO.venue.name}, {WEDDING_INFO.venue.city}
                  </span>
                </div>

                {/* Official Color Swatches */}
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#4D5E55]">
                  <span className="font-bold tracking-widest text-[#043D2D] uppercase">
                    {lang === 'en' ? 'Dress Colors:' : 'Couleurs :'}
                  </span>
                  {WEDDING_INFO.colors.map((c) => (
                    <span key={c.hex} className="inline-flex items-center gap-1.5">
                      <span
                        className="h-4 w-4 rounded-full border border-[#C8A152]"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name[lang]}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tear-off Stub Right (4 cols) */}
              <div className="relative flex flex-col justify-between border-t-2 border-dashed border-[#C9B193] bg-[#F3E7D7]/70 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l-2">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.22em] text-[#065F46] uppercase">
                      VIP STUB
                    </span>
                    <span className="rounded-full bg-[#FDF2F4] px-2.5 py-0.5 text-[10px] font-bold text-[#043D2D] ring-1 ring-[#F4B8C1]">
                      {seatCode}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                        {lang === 'en' ? 'To:' : 'Pour :'}
                      </span>
                      <span className="font-serif text-xl font-bold text-[#043D2D]">
                        {displayGuest}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                          Gate
                        </span>
                        <span className="font-bold text-[#065F46]">OASIS-01</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold tracking-widest text-[#4D5E55] uppercase">
                          Boarding
                        </span>
                        <span className="font-bold text-[#065F46]">2:00 PM</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E6D2B8] bg-[#FAF5EE] p-3 text-xs">
                      <span className="flex items-center gap-1.5 font-bold text-[#065F46]">
                        <Phone className="h-3.5 w-3.5 text-[#C8A152]" />
                        {lang === 'en' ? 'Directives Hotline' : 'Infos & Protocole'}
                      </span>
                      <p className="mt-1 font-medium text-[#18241E]">+237 670 741 078</p>
                      <p className="font-medium text-[#18241E]">+237 696 987 483</p>
                    </div>
                  </div>
                </div>

                {/* Stylized Vector Barcode */}
                <div className="mt-6">
                  <div className="flex h-12 items-stretch justify-between gap-[2px] overflow-hidden rounded-lg bg-[#FAF5EE] p-2 ring-1 ring-[#E6D2B8]">
                    {Array.from({ length: 34 }).map((_, idx) => {
                      const wide = (idx * 7 + displayGuest.length) % 3 === 0;
                      return (
                        <span
                          key={idx}
                          className="bg-[#043D2D]"
                          style={{ width: wide ? '4px' : '2px', opacity: idx % 5 === 0 ? 0.65 : 1 }}
                        />
                      );
                    })}
                  </div>
                  <p className="mt-2 text-center text-[10px] font-bold tracking-[0.25em] text-[#4D5E55] uppercase">
                    {WEDDING_INFO.hashtag} • {WEDDING_INFO.domain}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons Below Pass */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleDownload}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F4B8C1] px-7 py-3.5 text-xs font-bold tracking-widest text-[#043D2D] uppercase shadow-lg transition hover:bg-[#FAF5EE]"
            >
              <Download className="h-4 w-4 text-[#065F46]" />
              {lang === 'en' ? 'Download Boarding Pass (PNG)' : 'Télécharger la Carte (PNG)'}
            </motion.button>

            <button
              type="button"
              onClick={handleSharePersonalLink}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2C278]/60 bg-white/10 px-6 py-3.5 text-xs font-semibold tracking-widest text-[#FAF5EE] uppercase backdrop-blur-sm transition hover:bg-white/20"
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4 text-[#F4B8C1]" />
                  {lang === 'en' ? 'Personal Link Copied!' : 'Lien Copié !'}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#E2C278]" />
                  {lang === 'en' ? 'Copy Personalized Invite Link' : 'Copier le Lien Personnalisé'}
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

