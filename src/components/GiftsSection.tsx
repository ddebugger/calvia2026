import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Plane, Home, Utensils, Heart, Copy, Check } from 'lucide-react';
import { GIFT_OPTIONS, WEDDING_INFO, type Lang } from '../data/weddingData';
import { fireWeddingConfetti } from '../utils/confetti';

interface GiftsSectionProps {
  lang: Lang;
}

const ICONS = {
  plane: Plane,
  home: Home,
  utensils: Utensils,
  heart: Heart,
};

export function GiftsSection({ lang }: GiftsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      fireWeddingConfetti('soft');
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="gifts" className="relative bg-[#043D2D] py-24 text-[#FAF5EE] sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2C278]/50 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#F4B8C1] uppercase">
            <Gift className="h-3.5 w-3.5 text-[#E2C278]" />
            {lang === 'en' ? 'Gift Registry & Wishes' : 'Liste de Mariage & Cadeaux'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#FAF5EE] sm:text-5xl">
            {lang === 'en' ? 'Bless the Newlyweds' : 'Bénir les Jeunes Mariés'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E6D2B8] sm:text-base">
            {lang === 'en'
              ? 'Having you celebrate with us in Ngaoundéré is the greatest gift of all. Should you wish to honor Carlton & Sylvia with a gift, here are thoughtful ways to bless their new beginning.'
              : 'Votre présence à Ngaoundéré est notre plus beau cadeau. Si vous souhaitez gâter Carlton et Sylvia, voici quelques idées pour accompagner leur nouveau départ.'}
          </p>
        </motion.div>

        {/* Gift Category Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GIFT_OPTIONS.map((gift, idx) => {
            const Icon = ICONS[gift.icon];
            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="flex flex-col justify-between rounded-3xl border border-[#E2C278]/30 bg-white/8 p-6 backdrop-blur-sm transition hover:border-[#F4B8C1]/60 hover:bg-white/12"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4B8C1]/20 text-[#F4B8C1]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mt-4 inline-block text-[10px] font-bold tracking-[0.2em] text-[#E2C278] uppercase">
                    {gift.subtitle[lang]}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FAF5EE]">
                    {gift.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E6D2B8]">
                    {gift.description[lang]}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <span className="text-xs font-bold tracking-wider text-[#F4B8C1] uppercase">
                    {gift.suggestedAmount}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Money / Gift Channels */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-[2rem] border border-[#C8A152]/40 bg-[#FAF5EE] p-6 text-[#18241E] shadow-xl sm:p-8"
        >
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.22em] text-[#065F46] uppercase">
              {lang === 'en' ? 'Direct Gift Channels (Cameroon)' : 'Canaux de Don Directs'}
            </p>
            <p className="mt-1 text-xs text-[#4D5E55]">
              {lang === 'en'
                ? 'Tap to copy the number directly—please include your name & #CalVia2026 in the reference.'
                : 'Cliquez pour copier le numéro — merci d’indiquer votre nom et #CalVia2026.'}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {WEDDING_INFO.paymentChannels.map((ch) => (
              <div
                key={ch.provider}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6D2B8] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-bold ${ch.badgeColor}`}
                  >
                    {ch.provider}
                  </span>
                  <p className="mt-2 font-serif text-xl font-bold text-[#043D2D]">
                    {ch.number}
                  </p>
                  <p className="text-xs text-[#4D5E55]">
                    {ch.accountName} • {ch.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(ch.number, ch.provider)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#065F46] px-4 py-2.5 text-xs font-bold tracking-wider text-[#FAF5EE] uppercase transition hover:bg-[#043D2D]"
                >
                  {copiedId === ch.provider ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F4B8C1]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#E2C278]" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

