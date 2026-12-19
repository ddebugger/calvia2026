import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Heart,
  Music,
  Plane,
  Send,
  MessageCircle,
  // Ticket,
} from 'lucide-react';
import { WEDDING_INFO, type Lang } from '../data/weddingData';
import { fireWeddingConfetti } from '../utils/confetti';

interface RsvpSectionProps {
  initialGuestName: string;
  lang: Lang;
  onSyncGuestName: (name: string) => void;
}

interface RsvpSubmission {
  fullName: string;
  phone: string;
  email: string;
  attendance: 'yes' | 'no';
  events: 'both' | 'solemnisation' | 'reception';
  guestsCount: number;
  dietary: string;
  songRequest: string;
  submittedAt: string;
}

const STORAGE_KEY = 'calvia2026_rsvp';

export function RsvpSection({
  initialGuestName,
  lang,
  onSyncGuestName,
}: RsvpSectionProps) {
  const [fullName, setFullName] = useState(
    initialGuestName === 'Innovative Clan' ? '' : initialGuestName
  );
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes');
  const [events, setEvents] = useState<'both' | 'solemnisation' | 'reception'>('both');
  const [guestsCount, setGuestsCount] = useState(1);
  const [dietary, setDietary] = useState('');
  const [songRequest, setSongRequest] = useState('');
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedRsvp(JSON.parse(raw) as RsvpSubmission);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    const entry: RsvpSubmission = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      attendance,
      events,
      guestsCount,
      dietary: dietary.trim(),
      songRequest: songRequest.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    setSavedRsvp(entry);
    onSyncGuestName(entry.fullName);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // ignore storage errors
    }

    if (attendance === 'yes') {
      fireWeddingConfetti('celebration');
    }
  };

  const buildWhatsAppLink = (entry: RsvpSubmission) => {
    const statusText =
      entry.attendance === 'yes'
        ? `Joyfully Accepts (${entry.guestsCount} guest${entry.guestsCount > 1 ? 's' : ''}, ${entry.events})`
        : 'Regretfully Unable to Attend';
    const message = [
      `Hello #CalVia2026 Wedding Desk!`,
      `RSVP for Nfor Carlton & Nwenjoh Sylvia (19 Dec 2026):`,
      `• Name: ${entry.fullName}`,
      `• Response: ${statusText}`,
      entry.songRequest ? `• DJ Song Request: ${entry.songRequest}` : '',
      entry.dietary ? `• Note/Dietary: ${entry.dietary}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WEDDING_INFO.contacts[0].phoneRaw}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EE] via-[#FDF2F4]/60 to-[#FAF5EE] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute top-12 left-10 h-72 w-72 rounded-full bg-[#065F46]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 bottom-12 h-72 w-72 rounded-full bg-[#F4B8C1]/30 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B8C1] bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#065F46] uppercase">
            <Plane className="h-3.5 w-3.5 text-[#C8A152]" />
            {lang === 'en' ? 'Flight Check-In' : 'Enregistrement du Vol'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en' ? 'Confirm Your Attendance' : 'Confirmez Votre Présence'}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'Kindly check in for Flight CV-1926 so we can reserve your Love Class seat at Château Beka Hoséré.'
              : 'Merci de confirmer votre présence afin que nous puissions réserver votre place au Château Beka Hoséré.'}
          </p>
        </motion.div>

        {/* Form or Confirmation Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 overflow-hidden rounded-[2rem] border-2 border-[#E6D2B8] bg-white shadow-xl shadow-[#043D2D]/8"
        >
          {savedRsvp ? (
            <div className="p-8 text-center sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F2EE] text-[#065F46]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-5 font-serif text-3xl font-semibold text-[#043D2D] sm:text-4xl">
                {savedRsvp.attendance === 'yes'
                  ? lang === 'en'
                    ? `You’re Checked In, ${savedRsvp.fullName}!`
                    : `Vous êtes enregistré(e), ${savedRsvp.fullName} !`
                  : lang === 'en'
                  ? `Thank You for Letting Us Know, ${savedRsvp.fullName}`
                  : `Merci de Nous Avoir Prévenus, ${savedRsvp.fullName}`}
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm text-[#4D5E55]">
                {savedRsvp.attendance === 'yes'
                  ? lang === 'en'
                    ? 'We cannot wait to celebrate with you in Emerald Green, Beige & Blush Pink at Château Beka Hoséré on 19 December 2026!'
                    : 'Nous avons hâte de célébrer avec vous le 19 décembre 2026 au Château Beka Hoséré !'
                  : lang === 'en'
                  ? 'You will be dearly missed in Ngaoundéré—thank you for keeping Nfor Carlton & Nwenjoh Sylvia in your prayers.'
                  : 'Vous nous manquerez à Ngaoundéré — merci pour vos pensées et prières.'}
              </p>

              {/* Summary Strip */}
              <div className="mx-auto mt-6 grid max-w-lg grid-cols-2 gap-3 rounded-2xl border border-[#F3E7D7] bg-[#FAF5EE] p-4 text-left text-xs sm:grid-cols-3">
                <div>
                  <span className="block font-bold tracking-wider text-[#4D5E55] uppercase">
                    Status
                  </span>
                  <span className="mt-1 block font-bold text-[#065F46]">
                    {savedRsvp.attendance === 'yes' ? 'Attending' : 'Unable to Attend'}
                  </span>
                </div>
                <div>
                  <span className="block font-bold tracking-wider text-[#4D5E55] uppercase">
                    Party Size
                  </span>
                  <span className="mt-1 block font-bold text-[#043D2D]">
                    {savedRsvp.guestsCount} {savedRsvp.guestsCount === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>
                <div>
                  <span className="block font-bold tracking-wider text-[#4D5E55] uppercase">
                    Events
                  </span>
                  <span className="mt-1 block font-bold capitalize text-[#043D2D]">
                    {savedRsvp.events}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppLink(savedRsvp)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#065F46] px-6 py-3.5 text-xs font-bold tracking-widest text-[#FAF5EE] uppercase shadow-md transition hover:bg-[#043D2D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F4B8C1]" />
                  {lang === 'en'
                    ? 'Send Confirmation via WhatsApp'
                    : 'Envoyer sur WhatsApp'}
                </a>

                {/* <a
                  href="#boarding-pass"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C8A152] bg-[#FAF5EE] px-6 py-3.5 text-xs font-bold tracking-widest text-[#043D2D] uppercase transition hover:bg-[#F3E7D7]"
                >
                  <Ticket className="h-4 w-4 text-[#065F46]" />
                  {lang === 'en' ? 'Get My Boarding Pass' : 'Ma Carte d’Embarquement'}
                </a> */}

                <button
                  type="button"
                  onClick={() => setSavedRsvp(null)}
                  className="cursor-pointer rounded-full px-4 py-2 text-xs font-semibold text-[#4D5E55] underline underline-offset-4 hover:text-[#065F46]"
                >
                  {lang === 'en' ? 'Update Response' : 'Modifier ma réponse'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-10">
              {/* Attendance Toggle */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setAttendance('yes')}
                  className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-2 px-5 py-4 text-sm font-bold transition ${
                    attendance === 'yes'
                      ? 'border-[#065F46] bg-[#065F46] text-[#FAF5EE] shadow-md'
                      : 'border-[#E6D2B8] bg-[#FAF5EE] text-[#4D5E55] hover:border-[#065F46]/50'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      attendance === 'yes' ? 'fill-[#F4B8C1] text-[#F4B8C1]' : ''
                    }`}
                  />
                  {lang === 'en' ? 'Joyfully Accepts!' : 'J’accepte avec Joie !'}
                </button>

                <button
                  type="button"
                  onClick={() => setAttendance('no')}
                  className={`flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-2 px-5 py-4 text-sm font-bold transition ${
                    attendance === 'no'
                      ? 'border-[#8E4B59] bg-[#FDF2F4] text-[#8E4B59]'
                      : 'border-[#E6D2B8] bg-[#FAF5EE] text-[#4D5E55] hover:border-[#F4B8C1]'
                  }`}
                >
                  {lang === 'en'
                    ? 'Regretfully Unable to Attend'
                    : 'Ne Pourra Malheureusement Assister'}
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                    {lang === 'en' ? 'Full Name *' : 'Nom Complet *'}
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Jean-Paul Mbah"
                    className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm text-[#18241E] outline-none transition focus:border-[#065F46] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                    {lang === 'en' ? 'Phone / WhatsApp' : 'Téléphone / WhatsApp'}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm text-[#18241E] outline-none transition focus:border-[#065F46] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm text-[#18241E] outline-none transition focus:border-[#065F46] focus:bg-white"
                  />
                </div>

                {attendance === 'yes' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                      {lang === 'en' ? 'Number of Guests' : 'Nombre d’Invités'}
                    </label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Number(e.target.value))}
                      className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm text-[#18241E] outline-none transition focus:border-[#065F46] focus:bg-white"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {attendance === 'yes' && (
                <>
                  <div className="mt-5">
                    <label className="mb-2 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                      {lang === 'en' ? 'Events Attending' : 'Événements'}
                    </label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        {
                          id: 'both' as const,
                          label:
                            lang === 'en'
                              ? 'Both Ceremony & Reception'
                              : 'Cérémonie & Réception',
                        },
                        {
                          id: 'solemnisation' as const,
                          label:
                            lang === 'en' ? 'Solemnisation (2:30 PM)' : 'Bénédiction (14h30)',
                        },
                        {
                          id: 'reception' as const,
                          label:
                            lang === 'en' ? 'Reception (6:00 PM)' : 'Réception (18h00)',
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEvents(opt.id)}
                          className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                            events === opt.id
                              ? 'border-[#065F46] bg-[#E6F2EE] text-[#065F46]'
                              : 'border-[#E6D2B8] bg-[#FAF5EE]/60 text-[#4D5E55] hover:border-[#065F46]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                        <Music className="h-3.5 w-3.5 text-[#C8A152]" />
                        {lang === 'en' ? 'DJ Dancefloor Song Request' : 'Chanson pour le DJ'}
                      </label>
                      <input
                        type="text"
                        value={songRequest}
                        onChange={(e) => setSongRequest(e.target.value)}
                        placeholder="What gets you dancing?"
                        className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm text-[#18241E] outline-none transition focus:border-[#065F46] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                        {lang === 'en' ? 'Dietary Notes / Message' : 'Allergies / Remarque'}
                      </label>
                      <input
                        type="text"
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        placeholder={
                          lang === 'en' ? 'Optional preferences' : 'Optionnel'
                        }
                        className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm text-[#18241E] outline-none transition focus:border-[#065F46] focus:bg-white"
                      />
                    </div>
                  </div>
                </>
              )}

              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#065F46] px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#FAF5EE] uppercase shadow-lg shadow-[#065F46]/25 transition hover:bg-[#043D2D]"
              >
                <Send className="h-4 w-4 text-[#F4B8C1]" />
                {lang === 'en' ? 'Confirm My Seat on Flight CV-1926' : 'Confirmer Ma Place'}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

