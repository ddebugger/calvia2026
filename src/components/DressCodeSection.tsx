import { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Check, Copy, Sparkles } from 'lucide-react';
import { WEDDING_INFO, type Lang } from '../data/weddingData';

interface DressCodeSectionProps {
  lang: Lang;
}

export function DressCodeSection({ lang }: DressCodeSectionProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <section
      id="dress-code"
      className="relative overflow-hidden bg-gradient-to-b from-[#FDF2F4] via-[#FAF5EE] to-[#F3E7D7]/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B8C1] bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase shadow-xs">
            <Palette className="h-3.5 w-3.5 text-[#DF8E9D]" />
            {lang === 'en' ? 'Official Wedding Colors' : 'Couleurs Officielles du Mariage'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en' ? 'Dress the Love Class Palette' : 'Le Code Couleur Classe Amour'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'We would love to see our guests shine in Emerald Green, Beige, and Blush Pink—whether in regal traditional attire or black-tie evening glamour.'
              : 'Nous serons ravis de vous voir rayonner en Vert Émeraude, Beige et Rose Poudré — en tenue traditionnelle royale ou en tenue de soirée élégante.'}
          </p>
        </motion.div>

        {/* Interactive Color Swatch Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WEDDING_INFO.colors.map((color, idx) => (
            <motion.div
              key={color.hex}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[2rem] border border-[#E6D2B8] bg-white p-6 text-center shadow-lg shadow-[#043D2D]/5"
            >
              {/* Tactile Silk-like Circle Swatch */}
              <div className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-full p-2 ring-2 ring-[#C8A152]/50 transition group-hover:scale-105">
                <div
                  className="h-full w-full rounded-full shadow-inner"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${color.hex}, ${color.ringHex})`,
                  }}
                />
              </div>

              <h3 className="mt-6 font-serif text-3xl font-semibold text-[#043D2D]">
                {color.name[lang]}
              </h3>

              <button
                type="button"
                onClick={() => handleCopyHex(color.hex)}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E6D2B8] bg-[#FAF5EE] px-3.5 py-1 text-xs font-semibold tracking-widest text-[#4D5E55] transition hover:border-[#065F46] hover:text-[#065F46]"
              >
                {copiedHex === color.hex ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#065F46]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    {color.hex}
                  </>
                )}
              </button>

              <p className="mt-4 text-sm leading-relaxed text-[#4D5E55]">
                {color.vibe[lang]}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Style Tip Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-3xl border border-[#C8A152]/40 bg-[#065F46] px-6 py-5 text-center text-[#FAF5EE] shadow-md sm:flex-row sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F4B8C1]/20 text-[#F4B8C1]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#E2C278] uppercase">
                {lang === 'en' ? 'Attire Tip' : 'Conseil Tenue'}
              </p>
              <p className="mt-0.5 text-sm text-[#F3E7D7]">
                {lang === 'en'
                  ? 'Ngaoundéré evenings in December can feel pleasantly cool—a light beige shawl, blazer, or emerald wrap is ideal for the evening reception!'
                  : 'Les soirées de décembre à Ngaoundéré peuvent être fraîches — un châle beige ou une veste élégante sera parfait pour la réception !'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

