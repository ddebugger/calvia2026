import { motion } from 'framer-motion';
import {
  Clock,
  MapPin,
  Navigation,
  CalendarPlus,
  Plane,
  Train,
  Building2,
} from 'lucide-react';
import {
  SCHEDULE_EVENTS,
  VENUE_IMAGE,
  WEDDING_INFO,
  type Lang,
} from '../data/weddingData';
import { downloadWeddingICS } from '../utils/calendar';
import { SolemnisationProgram } from './SolemnisationProgram';

interface ScheduleVenueSectionProps {
  lang: Lang;
}

export function ScheduleVenueSection({ lang }: ScheduleVenueSectionProps) {
  return (
    <section id="schedule" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6D2B8] bg-[#F3E7D7] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase">
            <Clock className="h-3.5 w-3.5 text-[#C8A152]" />
            {lang === 'en' ? 'Flight Itinerary • 19 Dec 2026' : 'Programme du Jour • 19 Déc 2026'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en' ? 'Order of Events & Venue' : 'Programme & Lieu de Célébration'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'Every moment of our Saturday celebration at Château Beka Hoséré (Oasis Hotel), Ngaoundéré.'
              : 'Chaque moment de notre célébration au Château Beka Hoséré (Oasis Hotel) à Ngaoundéré.'}
          </p>
        </motion.div>

        {/* Itinerary Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SCHEDULE_EVENTS.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                event.highlight
                  ? 'border-[#C8A152]/70 bg-gradient-to-br from-[#065F46] to-[#043D2D] text-[#FAF5EE]'
                  : 'border-[#E6D2B8] bg-white/90 text-[#18241E]'
              }`}
            >
              {/* Top row: time + badge */}
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold tracking-wider uppercase ${
                    event.highlight
                      ? 'bg-[#F4B8C1] text-[#043D2D]'
                      : 'bg-[#E6F2EE] text-[#065F46]'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {event.time}
                </span>

                <span
                  className={`rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-[0.2em] uppercase ${
                    event.highlight
                      ? 'border-[#E2C278]/50 text-[#E2C278]'
                      : 'border-[#F4B8C1] bg-[#FDF2F4] text-[#8E4B59]'
                  }`}
                >
                  {event.badge[lang]}
                </span>
              </div>

              <h3
                className={`mt-5 font-serif text-2xl font-semibold sm:text-3xl ${
                  event.highlight ? 'text-[#FAF5EE]' : 'text-[#043D2D]'
                }`}
              >
                {event.title[lang]}
              </h3>
              <p
                className={`mt-1 font-serif text-base italic ${
                  event.highlight ? 'text-[#F4B8C1]' : 'text-[#B56576]'
                }`}
              >
                {event.subtitle[lang]}
              </p>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  event.highlight ? 'text-[#E6D2B8]' : 'text-[#4D5E55]'
                }`}
              >
                {event.description[lang]}
              </p>

              <div
                className={`mt-5 flex items-center gap-2 border-t pt-4 text-xs font-semibold ${
                  event.highlight
                    ? 'border-white/15 text-[#F3E7D7]'
                    : 'border-[#F3E7D7] text-[#065F46]'
                }`}
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#C8A152]" />
                <span>{event.location}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Official Solemnisation Order of Service */}
        <SolemnisationProgram lang={lang} />

        {/* Venue Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-14 overflow-hidden rounded-[2rem] border-2 border-[#E6D2B8] bg-white shadow-xl shadow-[#043D2D]/8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Venue Photo */}
            <div className="relative min-h-[280px] lg:col-span-6">
              <img
                src={VENUE_IMAGE}
                alt={WEDDING_INFO.venue.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#043D2D]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[#FAF5EE]">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] text-[#F4B8C1] uppercase">
                    Destination • {WEDDING_INFO.venue.airportCode}
                  </span>
                  <p className="font-serif text-2xl font-semibold">
                    {WEDDING_INFO.venue.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Venue Details & Travel Guide */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#065F46] uppercase ring-1 ring-[#F4B8C1]">
                  <MapPin className="h-3.5 w-3.5 text-[#C8A152]" />
                  Ngaoundéré, Adamawa Region
                </span>

                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#043D2D]">
                  {WEDDING_INFO.venue.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4D5E55]">
                  {lang === 'en'
                    ? 'Nestled in the scenic cool highlands of Ngaoundéré, Château Beka Hoséré (Oasis Hotel) offers lush gardens, refined banquet halls, and comfortable guest suites all in one serene location.'
                    : 'Niché sur les hauts plateaux de Ngaoundéré, le Château Beka Hoséré (Oasis Hotel) offre des jardins verdoyants, une salle de réception raffinée et des suites confortables sur place.'}
                </p>

                {/* Travel mini-badges */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[#F3E7D7] bg-[#FAF5EE] p-3.5">
                    <Plane className="h-4 w-4 text-[#065F46]" />
                    <p className="mt-2 text-xs font-bold text-[#043D2D]">By Air</p>
                    <p className="mt-0.5 text-[11px] text-[#4D5E55]">
                      Ngaoundéré Airport (NGE)
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#F3E7D7] bg-[#FAF5EE] p-3.5">
                    <Train className="h-4 w-4 text-[#065F46]" />
                    <p className="mt-2 text-xs font-bold text-[#043D2D]">By Rail</p>
                    <p className="mt-0.5 text-[11px] text-[#4D5E55]">
                      Camrail Express Station
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#F3E7D7] bg-[#FAF5EE] p-3.5">
                    <Building2 className="h-4 w-4 text-[#065F46]" />
                    <p className="mt-2 text-xs font-bold text-[#043D2D]">Stay</p>
                    <p className="mt-0.5 text-[11px] text-[#4D5E55]">
                      On-site Oasis Hotel Suites
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WEDDING_INFO.venue.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#065F46] px-6 py-3 text-xs font-bold tracking-widest text-[#FAF5EE] uppercase shadow-md transition hover:bg-[#043D2D]"
                >
                  <Navigation className="h-4 w-4 text-[#F4B8C1]" />
                  {lang === 'en' ? 'Open in Google Maps' : 'Ouvrir dans Google Maps'}
                </a>

                <button
                  type="button"
                  onClick={downloadWeddingICS}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C8A152] bg-[#FAF5EE] px-5 py-3 text-xs font-bold tracking-widest text-[#043D2D] uppercase transition hover:bg-[#F3E7D7]"
                >
                  <CalendarPlus className="h-4 w-4 text-[#065F46]" />
                  {lang === 'en' ? 'Add to Calendar' : 'Ajouter à l’Agenda'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

