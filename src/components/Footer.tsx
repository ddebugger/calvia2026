import { Heart, Plane } from 'lucide-react';
import { WEDDING_INFO, type Lang } from '../data/weddingData';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#043D2D] pt-16 pb-10 text-center text-[#FAF5EE]">
      <div className="gold-shimmer absolute top-0 right-0 left-0 h-1" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C8A152] bg-[#065F46] font-serif text-2xl font-bold text-[#FAF5EE] shadow-lg">
          {WEDDING_INFO.monogram}
        </div>

        <h2 className="font-script mt-5 text-5xl text-[#FAF5EE] sm:text-6xl">
          {WEDDING_INFO.groom} &amp; {WEDDING_INFO.bride}
        </h2>

        <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#F4B8C1] uppercase">
          <Plane className="h-3.5 w-3.5 text-[#E2C278]" />
          <span>19 DEC 2026 • NGAOUNDÉRÉ, CAMEROON</span>
        </p>

        <p className="mt-3 text-xs text-[#E6D2B8]">
          {WEDDING_INFO.venue.name} • {WEDDING_INFO.hashtag} • {WEDDING_INFO.domain}
        </p>

        {/* Color ribbon */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="h-2.5 w-10 rounded-full bg-[#0D7A5F]" />
          <span className="h-2.5 w-10 rounded-full bg-[#EBD6BC]" />
          <span className="h-2.5 w-10 rounded-full bg-[#F4B8C1]" />
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[#E6D2B8]/75">
          <p className="inline-flex items-center gap-1.5">
            {lang === 'en' ? 'Crafted with' : 'Créé avec'}
            <Heart className="h-3.5 w-3.5 fill-[#F4B8C1] text-[#F4B8C1]" />
            {lang === 'en'
              ? 'for The Nwenjoh & Mbunwe Families'
              : 'pour Les Familles Nwenjoh & Mbunwe'}
          </p>
        </div>
      </div>
    </footer>
  );
}

