import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Users,
  Sparkles,
  Music,
  BookOpen,
  Heart,
  Mic,
  Star,
  User,
  BellOff,
  ChevronRight,
  Printer,
  Calendar,
} from 'lucide-react';
import {
  PROGRAM_COORDINATORS,
  SOLEMNISATION_PROGRAM,
  WEDDING_INFO,
  type Lang,
  type ProgramItem,
} from '../data/weddingData';

interface SolemnisationProgramProps {
  lang: Lang;
}

type PhaseId = 'all' | 'highlights' | 'arrival' | 'worship' | 'vows';

interface PhaseMeta {
  id: Exclude<PhaseId, 'all' | 'highlights'>;
  partLabel: { en: string; fr: string };
  title: { en: string; fr: string };
  timeRange: string;
  range: [number, number];
}

const PHASES: PhaseMeta[] = [
  {
    id: 'arrival',
    partLabel: { en: 'Part I', fr: 'Partie I' },
    title: { en: 'Arrival & Procession', fr: 'Accueil & Procession' },
    timeRange: '2:30 – 3:05 PM',
    range: [1, 3],
  },
  {
    id: 'worship',
    partLabel: { en: 'Part II', fr: 'Partie II' },
    title: { en: 'Worship & The Word', fr: 'Louange & Parole' },
    timeRange: '3:05 – 4:25 PM',
    range: [4, 12],
  },
  {
    id: 'vows',
    partLabel: { en: 'Part III', fr: 'Partie III' },
    title: { en: 'Sacred Vows & Sending', fr: 'Vœux Sacrés & Sortie' },
    timeRange: '4:25 – 5:00 PM',
    range: [13, 16],
  },
];

function getItemPhase(num: number): PhaseMeta {
  if (num <= 3) return PHASES[0];
  if (num <= 12) return PHASES[1];
  return PHASES[2];
}

function getItemIcon(num: number) {
  switch (num) {
    case 1:
    case 10:
    case 14:
      return Mic;
    case 2:
    case 16:
      return ChevronRight;
    case 3:
      return Sparkles;
    case 4:
    case 7:
    case 15:
      return Heart;
    case 5:
    case 6:
    case 9:
    case 12:
      return Music;
    case 11:
      return BookOpen;
    case 13:
      return Star;
    default:
      return Users;
  }
}

function isTeamOfficiant(text?: string) {
  if (!text) return false;
  return /team|choir|coordinators/i.test(text);
}

export function SolemnisationProgram({ lang }: SolemnisationProgramProps) {
  const [activePhase, setActivePhase] = useState<PhaseId>('all');

  const counts = useMemo(
    () => ({
      all: SOLEMNISATION_PROGRAM.length,
      highlights: SOLEMNISATION_PROGRAM.filter((i) => i.highlight).length,
      arrival: SOLEMNISATION_PROGRAM.filter((i) => i.number >= 1 && i.number <= 3).length,
      worship: SOLEMNISATION_PROGRAM.filter((i) => i.number >= 4 && i.number <= 12).length,
      vows: SOLEMNISATION_PROGRAM.filter((i) => i.number >= 13 && i.number <= 16).length,
    }),
    []
  );

  const filterTabs: { id: PhaseId; label: { en: string; fr: string } }[] = [
    { id: 'all', label: { en: 'Full Program', fr: 'Tout Voir' } },
    { id: 'highlights', label: { en: 'Key Moments', fr: 'Temps Forts' } },
    { id: 'arrival', label: { en: 'Arrival', fr: 'Accueil' } },
    { id: 'worship', label: { en: 'Worship & Word', fr: 'Louange & Parole' } },
    { id: 'vows', label: { en: 'Vows & Closing', fr: 'Vœux & Sortie' } },
  ];

  const groupedSections = useMemo(() => {
    if (activePhase === 'highlights') {
      return [
        {
          id: 'highlights',
          partLabel: { en: 'Highlights', fr: 'Moments Clés' },
          title: { en: 'Key Moments of the Ceremony', fr: 'Temps Forts de la Cérémonie' },
          timeRange: '3:00 – 4:50 PM',
          items: SOLEMNISATION_PROGRAM.filter((item) => item.highlight),
        },
      ];
    }

    const phasesToShow =
      activePhase === 'all' ? PHASES : PHASES.filter((p) => p.id === activePhase);

    return phasesToShow.map((phase) => ({
      id: phase.id,
      partLabel: phase.partLabel,
      title: phase.title,
      timeRange: phase.timeRange,
      items: SOLEMNISATION_PROGRAM.filter(
        (item) => item.number >= phase.range[0] && item.number <= phase.range[1]
      ),
    }));
  }, [activePhase]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65 }}
      className="mt-16 overflow-hidden rounded-[2.25rem] border border-[#C8A152]/55 bg-[#FFFDF9] shadow-2xl shadow-[#043D2D]/10 print:shadow-none"
    >
      {/* Editorial Emerald Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#043D2D] via-[#065F46] to-[#043D2D] px-6 py-10 text-[#FAF5EE] sm:px-10 sm:py-12">
        {/* Ambient Blush & Gold Glows */}
        <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#F4B8C1]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E2C278]/20 blur-3xl" />

        {/* Subtle Inner Decorative Frame */}
        <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-[#E2C278]/20" />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2C278]/50 bg-white/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#F4B8C1] uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E2C278]" />
            {lang === 'en' ? 'Official Order of Service' : 'Déroulement Officiel du Culte'}
          </div>

          <h3 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#FAF5EE] sm:text-5xl">
            {lang === 'en'
              ? 'Solemnisation Program'
              : 'Programme de la Bénédiction Nuptiale'}
          </h3>

          <p className="mt-2 font-serif text-lg italic text-[#E6D2B8]">
            {WEDDING_INFO.groom} &amp; {WEDDING_INFO.bride} • {WEDDING_INFO.venue.name}
          </p>

          {/* Compact Stats Strip */}
          <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 divide-x divide-[#E2C278]/25 rounded-2xl border border-[#E2C278]/30 bg-[#043D2D]/55 px-2 py-3 backdrop-blur-sm">
            <div className="px-2">
              <span className="flex items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.2em] text-[#F4B8C1] uppercase">
                <Calendar className="h-3 w-3" />
                {lang === 'en' ? 'Begins' : 'Début'}
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-[#FAF5EE] sm:text-2xl">
                2:30 PM
              </span>
            </div>
            <div className="px-2">
              <span className="flex items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.2em] text-[#F4B8C1] uppercase">
                <Clock className="h-3 w-3" />
                {lang === 'en' ? 'Concludes' : 'Fin'}
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-[#FAF5EE] sm:text-2xl">
                5:00 PM
              </span>
            </div>
            <div className="px-2">
              <span className="flex items-center justify-center gap-1 text-[10px] font-semibold tracking-[0.2em] text-[#E2C278] uppercase">
                <Star className="h-3 w-3" />
                {lang === 'en' ? 'Segments' : 'Étapes'}
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-[#FAF5EE] sm:text-2xl">
                16 {lang === 'en' ? 'Parts' : 'Temps'}
              </span>
            </div>
          </div>

          {/* Coordinators Spotlight Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-[#E2C278]/45 bg-[#FAF5EE] px-5 py-3 text-left text-[#18241E] shadow-lg sm:rounded-full">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#065F46] text-[#F4B8C1]">
              <Users className="h-4 w-4" />
            </span>
            <div className="text-center sm:text-left">
              <span className="block text-[10px] font-bold tracking-[0.22em] text-[#065F46] uppercase">
                {PROGRAM_COORDINATORS.label[lang]}
              </span>
              <span className="block text-sm font-bold text-[#043D2D]">
                {PROGRAM_COORDINATORS.names}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Gold foil divider */}
      <div className="gold-shimmer h-1 w-full" />

      {/* Filter Toolbar */}
      <div className="border-b border-[#E6D2B8]/70 bg-[#FAF5EE]/90 px-4 py-4 sm:px-8 print:hidden">
        <div className="flex flex-col items-center justify-between gap-3 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filterTabs.map((tab) => {
              const isActive = activePhase === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePhase(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-bold tracking-wider uppercase transition ${
                    isActive
                      ? 'text-[#FAF5EE]'
                      : 'border border-[#E6D2B8] bg-white text-[#4D5E55] hover:border-[#065F46] hover:text-[#065F46]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="programFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#065F46] shadow-md shadow-[#065F46]/25"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.id === 'highlights' && (
                      <Sparkles
                        className={`h-3 w-3 ${isActive ? 'text-[#F4B8C1]' : 'text-[#C8A152]'}`}
                      />
                    )}
                    {tab.label[lang]}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? 'bg-white/20 text-[#FAF5EE]'
                          : 'bg-[#F3E7D7] text-[#043D2D]'
                      }`}
                    >
                      {counts[tab.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A152]/70 bg-white px-4 py-2 text-[11px] font-bold tracking-widest text-[#043D2D] uppercase transition hover:bg-[#F3E7D7]"
          >
            <Printer className="h-3.5 w-3.5 text-[#065F46]" />
            {lang === 'en' ? 'Print' : 'Imprimer'}
          </button>
        </div>
      </div>

      {/* Chronological Booklet Timeline */}
      <div className="paper-grain px-4 py-8 sm:px-8 sm:py-10 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePhase}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-4xl space-y-10"
          >
            {groupedSections.map((group) => (
              <div key={group.id}>
                {/* Chapter Divider Header */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D2B8] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#FDF2F4] px-3 py-1 text-[10px] font-bold tracking-[0.22em] text-[#8E4B59] uppercase ring-1 ring-[#F4B8C1]">
                      {group.partLabel[lang]}
                    </span>
                    <h4 className="font-serif text-2xl font-semibold text-[#043D2D] sm:text-3xl">
                      {group.title[lang]}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#065F46] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[#C8A152]" />
                    {group.timeRange}
                  </span>
                </div>

                {/* Vertical Timeline Items */}
                <div className="relative space-y-4">
                  {/* Continuous vertical rail on sm+ */}
                  <div className="pointer-events-none absolute top-6 bottom-6 left-[18px] w-px bg-gradient-to-b from-[#C8A152]/70 via-[#E6D2B8] to-[#C8A152]/70 sm:left-[156px]" />

                  {group.items.map((item: ProgramItem) => {
                    const Icon = getItemIcon(item.number);
                    const phase = getItemPhase(item.number);
                    const isTeam = isTeamOfficiant(item.officiant);

                    return (
                      <div
                        key={item.number}
                        className="group relative flex items-start gap-4 sm:gap-6"
                      >
                        {/* Left Time Column (Desktop / Tablet) */}
                        <div className="hidden w-[124px] shrink-0 pt-3.5 text-right sm:block">
                          <span
                            className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums tracking-wide ${
                              item.highlight
                                ? 'bg-[#065F46] text-[#FAF5EE] shadow-sm'
                                : 'bg-[#F3E7D7]/85 text-[#043D2D]'
                            }`}
                          >
                            {item.time}
                          </span>
                        </div>

                        {/* Timeline Node Dot */}
                        <div className="relative z-10 mt-2.5 flex shrink-0 items-center justify-center sm:mt-2.5">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-sm transition group-hover:scale-110 ${
                              item.highlight
                                ? 'border-[#C8A152] bg-[#065F46] text-[#F4B8C1] shadow-[#065F46]/25'
                                : 'border-[#E6D2B8] bg-[#FAF5EE] text-[#065F46] group-hover:border-[#C8A152] group-hover:bg-white'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                        </div>

                        {/* Right Item Card */}
                        <div
                          className={`flex-1 rounded-2xl border p-4 transition sm:p-5 ${
                            item.highlight
                              ? 'border-[#C8A152]/75 bg-gradient-to-r from-[#FDF2F4] via-white to-[#FAF5EE] shadow-md shadow-[#C8A152]/10'
                              : 'border-[#E6D2B8]/80 bg-white/95 hover:border-[#C8A152]/60 hover:bg-white hover:shadow-md'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase ${
                                  item.highlight
                                    ? 'bg-[#065F46] text-[#FAF5EE]'
                                    : 'bg-[#F3E7D7] text-[#4D5E55]'
                                }`}
                              >
                                {String(item.number).padStart(2, '0')}
                              </span>

                              {/* Mobile Time Badge */}
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EE] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#065F46] sm:hidden">
                                <Clock className="h-3 w-3" />
                                {item.time}
                              </span>

                              {item.highlight && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4B8C1]/45 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#043D2D] uppercase">
                                  <Sparkles className="h-2.5 w-2.5 text-[#065F46]" />
                                  {lang === 'en' ? 'Key Moment' : 'Temps Fort'}
                                </span>
                              )}
                            </div>

                            <span className="hidden text-[10px] font-semibold tracking-[0.18em] text-[#4D5E55]/70 uppercase md:inline">
                              {phase.partLabel[lang]}
                            </span>
                          </div>

                          <h5
                            className={`mt-2 font-serif text-xl font-semibold leading-snug sm:text-2xl ${
                              item.highlight ? 'text-[#043D2D]' : 'text-[#18241E]'
                            }`}
                          >
                            {item.title[lang]}
                          </h5>

                          {item.officiant && (
                            <p className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-[#6B4A52] sm:text-sm">
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FDF2F4] text-[#065F46] ring-1 ring-[#F4B8C1]/70">
                                {isTeam ? (
                                  <Users className="h-3 w-3" />
                                ) : (
                                  <User className="h-3 w-3" />
                                )}
                              </span>
                              <span>{item.officiant}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Gentle Ceremony Etiquette Footer */}
      <div className="flex flex-col items-center justify-center gap-2 border-t border-[#E6D2B8]/70 bg-[#F3E7D7]/55 px-6 py-4 text-center text-xs font-medium text-[#4D5E55] sm:flex-row">
        <BellOff className="h-4 w-4 shrink-0 text-[#065F46]" />
        <span>
          {lang === 'en'
            ? 'Kindly keep mobile phones on silent during the ceremony and remain seated during prayers and the solemnisation.'
            : 'Merci de mettre vos téléphones en mode silencieux pendant la cérémonie et de rester assis durant les prières et la bénédiction.'}
        </span>
      </div>
    </motion.div>
  );
}

