import { motion } from 'framer-motion';
import { Plane, Heart } from 'lucide-react';
import { STORY_MILESTONES, type Lang } from '../data/weddingData';

interface LoveStorySectionProps {
  lang: Lang;
}

export function LoveStorySection({ lang }: LoveStorySectionProps) {
  return (
    <section id="story" className="paper-grain relative overflow-hidden py-24 sm:py-28">
      {/* Subtle decorative blush glow */}
      <div className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-[#F4B8C1]/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-80 w-80 rounded-full bg-[#065F46]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B8C1] bg-[#FDF2F4] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase">
            <Plane className="h-3.5 w-3.5 text-[#C8A152]" />
            {lang === 'en' ? 'Flight Log of Our Love' : 'Carnet de Vol de Notre Amour'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en' ? 'Our Journey Together' : 'Notre Histoire d’Amour'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'From the first spark to our Love Class destination in Ngaoundéré—every mile has been sweeter side by side.'
              : 'De la première étincelle jusqu’à notre destination à Ngaoundéré — chaque instant partagé est une bénédiction.'}
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-16 space-y-12 md:space-y-20">
          {/* Center flight route line on desktop */}
          <div className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-0.5 -translate-x-1/2 border-l-2 border-dashed border-[#C8A152]/60 md:block" />

          {STORY_MILESTONES.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                {/* Center milestone badge */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C8A152] bg-[#065F46] text-[#FAF5EE] shadow-md md:flex">
                  {idx === STORY_MILESTONES.length - 1 ? (
                    <Heart className="h-5 w-5 fill-[#F4B8C1] text-[#F4B8C1]" />
                  ) : (
                    <Plane className="h-5 w-5 text-[#E2C278]" />
                  )}
                </div>

                {/* Photo Card */}
                <div className={`${isEven ? 'md:order-1' : 'md:order-2'}`}>
                  <div className="group relative overflow-hidden rounded-[2rem] border-2 border-[#E6D2B8] bg-white p-2.5 shadow-xl shadow-[#043D2D]/8">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-[#F3E7D7]">
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 rounded-full border border-[#E2C278]/60 bg-[#043D2D]/85 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#FAF5EE] uppercase backdrop-blur-sm">
                        {item.year}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative Card */}
                <div className={`${isEven ? 'md:order-2 md:pl-4' : 'md:order-1 md:pr-4 md:text-right'}`}>
                  <span className="inline-block rounded-full bg-[#E6F2EE] px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] text-[#065F46] uppercase">
                    {item.flightLeg}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-semibold text-[#043D2D] sm:text-4xl">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-[#B56576]">
                    {item.subtitle[lang]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4D5E55] sm:text-base">
                    {item.description[lang]}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

