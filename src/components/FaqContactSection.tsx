import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Phone, MessageCircle, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS, WEDDING_INFO, type Lang } from '../data/weddingData';

interface FaqContactSectionProps {
  lang: Lang;
}

export function FaqContactSection({ lang }: FaqContactSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-b from-[#F3E7D7]/60 to-[#FAF5EE] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* FAQ Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6D2B8] bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase">
              <HelpCircle className="h-3.5 w-3.5 text-[#C8A152]" />
              {lang === 'en' ? 'Travel Desk & FAQ' : 'Questions Fréquentes'}
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D]">
              {lang === 'en' ? 'Good to Know Before Boarding' : 'Bon à Savoir Avant le Départ'}
            </h2>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#E6D2B8] bg-white shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-serif text-xl font-semibold text-[#043D2D]">
                        {item.question[lang]}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#065F46] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-[#F3E7D7] px-5 py-4 text-sm leading-relaxed text-[#4D5E55]">
                            {item.answer[lang]}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Official Contact Hotline Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 overflow-hidden rounded-[2rem] border-2 border-[#C8A152]/60 bg-[#065F46] p-7 text-[#FAF5EE] shadow-xl sm:p-8">
              <span className="inline-block rounded-full bg-[#F4B8C1]/20 px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] text-[#F4B8C1] uppercase">
                {lang === 'en' ? 'Directives & Inquiries' : 'Directives & Renseignements'}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-semibold">
                {lang === 'en' ? 'Need Assistance?' : 'Besoin d’Assistance ?'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E6D2B8]">
                {lang === 'en'
                  ? 'For directions to Château Beka Hoséré, hotel coordination, or any special directives, reach our dedicated team anytime:'
                  : 'Pour tout renseignement, itinéraire vers le Château Beka Hoséré ou directives, contactez nos numéros officiels :'}
              </p>

              <div className="mt-6 space-y-4">
                {WEDDING_INFO.contacts.map((contact) => (
                  <div
                    key={contact.phoneRaw}
                    className="rounded-2xl border border-[#E2C278]/30 bg-[#043D2D]/70 p-4"
                  >
                    <p className="text-[11px] font-bold tracking-widest text-[#E2C278] uppercase">
                      {contact.label[lang]}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-bold text-[#FAF5EE]">
                      {contact.phoneDisplay}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={`tel:+${contact.phoneRaw}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EE] px-4 py-1.5 text-xs font-bold text-[#043D2D] transition hover:bg-[#F4B8C1]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#065F46]" />
                        {lang === 'en' ? 'Call' : 'Appeler'}
                      </a>
                      <a
                        href={`https://wa.me/${contact.phoneRaw}?text=${encodeURIComponent(
                          'Hello! Reaching out regarding Nfor Carlton & Nwenjoh Sylvia wedding (#CalVia2026).'
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F4B8C1]/60 bg-[#F4B8C1]/15 px-4 py-1.5 text-xs font-bold text-[#FAF5EE] transition hover:bg-[#F4B8C1] hover:text-[#043D2D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

