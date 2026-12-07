import { motion } from 'framer-motion';
import { Users, Plane } from 'lucide-react';
import { WEDDING_CREW, type Lang } from '../data/weddingData';

interface WeddingCrewSectionProps {
  lang: Lang;
}

const ACCENT_STYLES = {
  emerald: 'bg-[#065F46] text-[#FAF5EE] ring-[#C8A152]/60',
  blush: 'bg-[#F4B8C1] text-[#043D2D] ring-[#C8A152]/60',
  beige: 'bg-[#EBD6BC] text-[#043D2D] ring-[#C8A152]/60',
};

export function WeddingCrewSection({ lang }: WeddingCrewSectionProps) {
  return (
    <section className="relative bg-[#F3E7D7]/55 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6D2B8] bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase">
            <Users className="h-3.5 w-3.5 text-[#C8A152]" />
            {lang === 'en' ? 'Love Class Flight Crew' : 'L’Équipage d’Honneur'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en' ? 'Bridal Party & VIP Crew' : 'Cortège & Invités d’Honneur'}
          </h2>
          <p className="mt-3 text-sm text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'The cherished family, friends, and crew standing beside Nfor Carlton & Nwenjoh Sylvia on takeoff day.'
              : 'La famille, les amis et les témoins qui accompagnent Nfor Carlton & Nwenjoh Sylvia pour ce grand jour.'}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WEDDING_CREW.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className="group flex flex-col items-center rounded-3xl border border-[#E6D2B8] bg-[#FAF5EE] p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#C8A152] hover:shadow-lg"
            >
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-full font-serif text-2xl font-bold ring-2 transition group-hover:scale-105 ${ACCENT_STYLES[member.accent]}`}
              >
                {member.initials}
              </div>

              <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#FDF2F4] px-3 py-0.5 text-[10px] font-bold tracking-widest text-[#8E4B59] uppercase ring-1 ring-[#F4B8C1]">
                <Plane className="h-2.5 w-2.5" />
                {member.role[lang]}
              </span>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#043D2D]">
                {member.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#4D5E55]">
                {member.note[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

