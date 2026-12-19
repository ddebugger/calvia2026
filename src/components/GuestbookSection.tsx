import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  MessageSquareHeart,
  Send,
  Loader2,
  CheckCircle2,
  Mail,
  Search,
  Sparkles,
  Quote,
  AlertCircle,
} from 'lucide-react';
import { INITIAL_WISHES, type Lang, type WishEntry } from '../data/weddingData';
import { fireWeddingConfetti } from '../utils/confetti';

interface GuestbookSectionProps {
  lang: Lang;
}

const WISHES_KEY = 'calvia2026_wishes';
const LIKES_KEY = 'calvia2026_wishes_liked';
const RECIPIENT_EMAIL = 'nforcarlton@iclan.cm';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

type SortMode = 'recent' | 'loved';
type SubmitStatus =
  | { type: 'idle' }
  | { type: 'sent'; name: string }
  | { type: 'saved_offline'; mailtoHref: string };

const AVATAR_STYLES = [
  'bg-[#065F46] text-[#FAF5EE]',
  'bg-[#F4B8C1] text-[#043D2D]',
  'bg-[#EBD6BC] text-[#043D2D]',
];

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function loadSavedWishes(): WishEntry[] {
  try {
    const raw = localStorage.getItem(WISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WishEntry[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_WISHES;
}

function loadSavedLikes(): string[] {
  try {
    const raw = localStorage.getItem(LIKES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as string[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function formatNowLabel(): string {
  return new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function GuestbookSection({ lang }: GuestbookSectionProps) {
  const [wishes, setWishes] = useState<WishEntry[]>(loadSavedWishes);
  const [likedIds, setLikedIds] = useState<string[]>(loadSavedLikes);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [sortMode, setSortMode] = useState<SortMode>('recent');
  const [searchQuery, setSearchQuery] = useState('');

  const persistWishes = (next: WishEntry[]) => {
    setWishes(next);
    try {
      localStorage.setItem(WISHES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const persistLikes = (next: string[]) => {
    setLikedIds(next);
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const buildMailtoHref = (senderName: string, senderRelation: string, body: string) => {
    const subject = `Wedding Wish from ${senderName} — #CalVia2026`;
    const mailBody = [
      `New wedding wish for Nfor Carlton & Nwenjoh Sylvia:`,
      ``,
      `From: ${senderName}`,
      `Relationship: ${senderRelation}`,
      ``,
      `Message:`,
      `"${body}"`,
    ].join('\n');
    return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleAddWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanRelation =
      relation.trim() || (lang === 'en' ? 'Dear Guest' : 'Cher Invité');
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage || isSending) return;

    setIsSending(true);
    setStatus({ type: 'idle' });

    const newWish: WishEntry = {
      id: `w-${Date.now()}`,
      name: cleanName,
      relation: cleanRelation,
      message: cleanMessage,
      timestamp: formatNowLabel(),
      likes: 1,
    };

    // Always persist to the wishes wall immediately so it survives refresh
    persistWishes([newWish, ...wishes]);
    setSortMode('recent');
    setSearchQuery('');
    fireWeddingConfetti('soft');

    // Send email notification to nforcarlton@iclan.cm via FormSubmit AJAX
    let emailDelivered = false;
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Wedding Wish from ${cleanName} (#CalVia2026)`,
          _template: 'table',
          _captcha: 'false',
          Name: cleanName,
          Relationship: cleanRelation,
          Message: cleanMessage,
          Submitted: new Date().toLocaleString(),
        }),
      });
      if (response.ok) {
        const result = (await response.json().catch(() => null)) as
          | { success?: string | boolean }
          | null;
        emailDelivered =
          result === null ||
          result.success === true ||
          result.success === 'true';
      }
    } catch {
      emailDelivered = false;
    }

    setName('');
    setRelation('');
    setMessage('');
    setIsSending(false);

    if (emailDelivered) {
      setStatus({ type: 'sent', name: cleanName });
    } else {
      setStatus({
        type: 'saved_offline',
        mailtoHref: buildMailtoHref(cleanName, cleanRelation, cleanMessage),
      });
    }
  };

  const handleLike = (id: string) => {
    if (likedIds.includes(id)) return;
    persistLikes([...likedIds, id]);
    const next = wishes.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w));
    persistWishes(next);
  };

  const displayedWishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? wishes.filter(
          (w) =>
            w.name.toLowerCase().includes(q) ||
            w.relation.toLowerCase().includes(q) ||
            w.message.toLowerCase().includes(q)
        )
      : wishes;

    if (sortMode === 'loved') {
      return [...filtered].sort((a, b) => b.likes - a.likes);
    }
    return filtered;
  }, [wishes, searchQuery, sortMode]);

  return (
    <section id="wishes" className="paper-grain relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B8C1] bg-[#FDF2F4] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#065F46] uppercase">
            <MessageSquareHeart className="h-3.5 w-3.5 text-[#DF8E9D]" />
            {lang === 'en' ? 'Love Notes & Prayers' : 'Livre d’Or & Bénédictions'}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#043D2D] sm:text-5xl">
            {lang === 'en'
              ? 'Leave a Wish for Carlton & Sylvia'
              : 'Laissez un Mot Doux aux Mariés'}
          </h2>
          <p className="mt-3 text-sm text-[#4D5E55] sm:text-base">
            {lang === 'en'
              ? 'Share a blessing, favorite memory, or marriage advice—it will be posted below and sent straight to the couple.'
              : 'Partagez une prière, un souvenir ou un conseil — votre message sera affiché ci-dessous et envoyé directement aux mariés.'}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Compose Wish Form */}
          <form
            onSubmit={handleAddWish}
            className="rounded-[2rem] border-2 border-[#E6D2B8] bg-white p-6 shadow-lg sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-[#043D2D]">
                {lang === 'en' ? 'Write Your Blessing' : 'Écrire un Message'}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EE] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#065F46] uppercase">
                <Mail className="h-3 w-3" />
                Direct Mail
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                  {lang === 'en' ? 'Your Name *' : 'Votre Nom *'}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Samuel & Grace"
                  className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm outline-none transition focus:border-[#065F46] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                  {lang === 'en' ? 'How You Know the Couple' : 'Lien avec les Mariés'}
                </label>
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'e.g. Colleague, Friend, Family'
                      : 'ex. Collègue, Ami, Famille'
                  }
                  className="w-full rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm outline-none transition focus:border-[#065F46] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-[#043D2D] uppercase">
                  {lang === 'en' ? 'Your Message *' : 'Votre Message *'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Wishing you a lifetime of joy and love...'
                      : 'Tous nos vœux de bonheur et de prospérité...'
                  }
                  className="w-full resize-none rounded-xl border border-[#E6D2B8] bg-[#FAF5EE]/70 px-4 py-3 text-sm outline-none transition focus:border-[#065F46] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#065F46] px-6 py-3.5 text-xs font-bold tracking-widest text-[#FAF5EE] uppercase shadow-md transition hover:bg-[#043D2D] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#F4B8C1]" />
                    {lang === 'en' ? 'Sending Wish...' : 'Envoi en Cours...'}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#F4B8C1]" />
                    {lang === 'en' ? 'Post & Send Wish' : 'Publier & Envoyer'}
                  </>
                )}
              </button>

              {/* Delivery Status Feedback */}
              <AnimatePresence>
                {status.type === 'sent' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#065F46]/25 bg-[#E6F2EE] p-3.5 text-xs text-[#043D2D]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#065F46]" />
                    <p>
                      {lang === 'en'
                        ? `Thank you, ${status.name}! Your wish is posted on the wall and sent to Carlton & Sylvia.`
                        : `Merci ${status.name} ! Votre vœu est affiché et envoyé à Carlton & Sylvia.`}
                    </p>
                  </motion.div>
                )}

                {status.type === 'saved_offline' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#C8A152]/50 bg-[#FAF5EE] p-3.5 text-xs text-[#4D5E55]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A152]" />
                    <div>
                      <p className="font-medium text-[#043D2D]">
                        {lang === 'en'
                          ? 'Your wish is saved on the wall! Automatic email could not connect right now.'
                          : 'Votre vœu est enregistré sur le mur ! L’envoi automatique par e-mail a échoué.'}
                      </p>
                      <a
                        href={status.mailtoHref}
                        className="mt-1 inline-flex items-center gap-1 font-bold text-[#065F46] underline underline-offset-2"
                      >
                        <Mail className="h-3 w-3" />
                        {lang === 'en'
                          ? `Send directly via email app`
                          : `Envoyer via votre messagerie`}
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>

          {/* Compact Scrollable Wishes Wall */}
          <div className="overflow-hidden rounded-[2rem] border-2 border-[#E6D2B8] bg-white shadow-lg lg:col-span-7">
            {/* Wall Header & Controls */}
            <div className="border-b border-[#F3E7D7] bg-[#FAF5EE]/90 px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#C8A152]" />
                  <h3 className="font-serif text-2xl font-semibold text-[#043D2D]">
                    {lang === 'en' ? 'Wishes Wall' : 'Mur de Vœux'}
                  </h3>
                  <span className="rounded-full bg-[#065F46] px-2.5 py-0.5 text-[11px] font-bold text-[#FAF5EE]">
                    {wishes.length}
                  </span>
                </div>

                {/* Sort Toggle */}
                <div className="inline-flex rounded-full border border-[#E6D2B8] bg-white p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSortMode('recent')}
                    className={`cursor-pointer rounded-full px-3 py-1 transition ${
                      sortMode === 'recent'
                        ? 'bg-[#065F46] text-[#FAF5EE]'
                        : 'text-[#4D5E55] hover:text-[#043D2D]'
                    }`}
                  >
                    {lang === 'en' ? 'Recent' : 'Récents'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMode('loved')}
                    className={`cursor-pointer rounded-full px-3 py-1 transition ${
                      sortMode === 'loved'
                        ? 'bg-[#065F46] text-[#FAF5EE]'
                        : 'text-[#4D5E55] hover:text-[#043D2D]'
                    }`}
                  >
                    {lang === 'en' ? 'Most Loved' : 'Aimés'}
                  </button>
                </div>
              </div>

              {/* Search Input (shows smoothly when there are several wishes) */}
              {wishes.length > 4 && (
                <div className="relative mt-3">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4D5E55]/70" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Search wishes by name or message...'
                        : 'Rechercher un vœu...'
                    }
                    className="w-full rounded-full border border-[#E6D2B8] bg-white py-2 pr-4 pl-9 text-xs text-[#18241E] outline-none transition focus:border-[#065F46]"
                  />
                </div>
              )}
            </div>

            {/* Scrollable Messages Viewport */}
            <div className="relative">
              <div className="max-h-[470px] space-y-3 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 [scrollbar-width:thin]">
                {displayedWishes.length === 0 ? (
                  <div className="py-14 text-center text-sm text-[#4D5E55]">
                    {lang === 'en'
                      ? 'No wishes match your search yet.'
                      : 'Aucun message ne correspond à votre recherche.'}
                  </div>
                ) : (
                  <AnimatePresence initial={false}>
                    {displayedWishes.map((wish, idx) => {
                      const liked = likedIds.includes(wish.id);
                      const avatarClass = AVATAR_STYLES[idx % AVATAR_STYLES.length];
                      return (
                        <motion.article
                          key={wish.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="group relative rounded-2xl border border-[#F3E7D7] bg-[#FFFDF9] p-4 transition hover:border-[#F4B8C1] hover:bg-white hover:shadow-sm"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-xs font-bold ring-1 ring-[#C8A152]/40 ${avatarClass}`}
                            >
                              {getInitials(wish.name)}
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h4 className="truncate font-serif text-lg font-bold leading-tight text-[#043D2D]">
                                    {wish.name}
                                  </h4>
                                  <p className="truncate text-[11px] font-semibold text-[#B56576]">
                                    {wish.relation} • {wish.timestamp}
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleLike(wish.id)}
                                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition ${
                                    liked
                                      ? 'border-[#F4B8C1] bg-[#FDF2F4] text-[#B56576]'
                                      : 'border-[#E6D2B8] bg-[#FAF5EE] text-[#4D5E55] hover:border-[#F4B8C1]'
                                  }`}
                                >
                                  <Heart
                                    className={`h-3 w-3 ${
                                      liked ? 'fill-[#DF8E9D] text-[#DF8E9D]' : ''
                                    }`}
                                  />
                                  {wish.likes}
                                </button>
                              </div>

                              <p className="mt-2 flex items-start gap-1.5 text-sm leading-relaxed text-[#4D5E55]">
                                <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A152]/70" />
                                <span>{wish.message}</span>
                              </p>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                )}
              </div>

              {/* Subtle bottom fade cue when list is long */}
              {displayedWishes.length > 3 && (
                <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-8 bg-gradient-to-t from-white to-transparent" />
              )}
            </div>

            {/* Wall Footer Summary */}
            <div className="flex items-center justify-between border-t border-[#F3E7D7] bg-[#FAF5EE]/75 px-5 py-2.5 text-[11px] font-medium text-[#4D5E55] sm:px-6">
              <span>
                {lang === 'en'
                  ? `Showing ${displayedWishes.length} of ${wishes.length} wishes`
                  : `${displayedWishes.length} sur ${wishes.length} vœux affichés`}
              </span>
              {displayedWishes.length > 3 && (
                <span className="font-semibold text-[#065F46]">
                  {lang === 'en' ? 'Scroll for more ↓' : 'Défiler pour voir plus ↓'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
