import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageSquareHeart, Send } from 'lucide-react';
import { INITIAL_WISHES, type Lang, type WishEntry } from '../data/weddingData';
import { fireWeddingConfetti } from '../utils/confetti';

interface GuestbookSectionProps {
  lang: Lang;
}

const WISHES_KEY = 'calvia2026_wishes';

export function GuestbookSection({ lang }: GuestbookSectionProps) {
  const [wishes, setWishes] = useState<WishEntry[]>(INITIAL_WISHES);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [likedIds, setLikedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(WISHES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WishEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistWishes = (next: WishEntry[]) => {
    setWishes(next);
    try {
      localStorage.setItem(WISHES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: WishEntry = {
      id: `w-${Date.now()}`,
      name: name.trim(),
      relation: relation.trim() || (lang === 'en' ? 'Dear Guest' : 'Cher Invité'),
      message: message.trim(),
      timestamp: lang === 'en' ? 'Just now' : 'À l’instant',
      likes: 1,
    };

    persistWishes([newWish, ...wishes]);
    setName('');
    setRelation('');
    setMessage('');
    fireWeddingConfetti('soft');
  };

  const handleLike = (id: string) => {
    if (likedIds.includes(id)) return;
    setLikedIds((prev) => [...prev, id]);
    const next = wishes.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w));
    persistWishes(next);
  };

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
              ? 'Share a blessing, favorite memory, or marriage advice for our Love Class couple.'
              : 'Partagez une prière, un souvenir ou un conseil pour le couple #CalVia2026.'}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Compose Wish Form */}
          <form
            onSubmit={handleAddWish}
            className="h-fit rounded-[2rem] border-2 border-[#E6D2B8] bg-white p-6 shadow-lg sm:p-8 lg:col-span-5"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#043D2D]">
              {lang === 'en' ? 'Write Your Blessing' : 'Écrire un Message'}
            </h3>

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
                  placeholder={lang === 'en' ? 'e.g. Colleague, Friend, Family' : 'ex. Collègue, Ami, Famille'}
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
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#065F46] px-6 py-3.5 text-xs font-bold tracking-widest text-[#FAF5EE] uppercase shadow-md transition hover:bg-[#043D2D]"
              >
                <Send className="h-4 w-4 text-[#F4B8C1]" />
                {lang === 'en' ? 'Post Love Note' : 'Publier Mon Vœu'}
              </button>
            </div>
          </form>

          {/* Live Wishes Wall */}
          <div className="space-y-4 lg:col-span-7">
            <AnimatePresence initial={false}>
              {wishes.map((wish) => {
                const liked = likedIds.includes(wish.id);
                return (
                  <motion.div
                    key={wish.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-[#E6D2B8] bg-white/95 p-6 shadow-sm transition hover:border-[#F4B8C1] hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-serif text-xl font-bold text-[#043D2D]">
                          {wish.name}
                        </h4>
                        <p className="text-xs font-semibold text-[#B56576]">
                          {wish.relation} • {wish.timestamp}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLike(wish.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
                          liked
                            ? 'border-[#F4B8C1] bg-[#FDF2F4] text-[#B56576]'
                            : 'border-[#E6D2B8] bg-[#FAF5EE] text-[#4D5E55] hover:border-[#F4B8C1]'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${
                            liked ? 'fill-[#DF8E9D] text-[#DF8E9D]' : ''
                          }`}
                        />
                        {wish.likes}
                      </button>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4D5E55]">
                      “{wish.message}”
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

