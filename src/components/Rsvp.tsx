import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Armchair, Minus, Plus } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { useGuest } from '../useGuest';
import { C, SectionHeading, Corners, lattice, fadeUp } from './Ornaments';

const GOLD_DEEP = '#8C6420';
const GOLD = '#B98A2F';
const INK = '#5A4A33';
const MAX_WITHOUT_RESERVATION = 10;

export const Rsvp: React.FC = () => {
  const { guest, reservedSeats } = useGuest();
  const maxCount = reservedSeats ?? MAX_WITHOUT_RESERVATION;

  const [name, setName] = useState(guest?.name ?? '');
  const [status, setStatus] = useState<'accept' | 'decline' | null>(null);
  const [count, setCount] = useState(reservedSeats ?? 1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCount, setSubmittedCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.');
      return;
    }
    if (!status) {
      setError('ඔබට සහභාගී විය හැකිදැයි කරුණාකර අපට දන්වන්න.');
      return;
    }

    const attendingCount = status === 'accept' ? Math.min(Math.max(count, 1), maxCount) : 0;
    setIsSubmitting(true);
    setError(null);

    try {
      await submitToGoogleSheet('rsvp', {
        name: name.trim(),
        status,
        attendingCount,
        reservedSeats: reservedSeats ?? '',
        invitedAs: guest?.display ?? '',
        prefix: guest?.prefix ?? '',
      });
      setSubmittedCount(attendingCount);
    } catch (err) {
      console.error(err);
      setError('කණගාටුයි, ඔබගේ පිළිතුර යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSubmitted = submittedCount !== null;

  return (
    <section className="relative w-full flex justify-center overflow-hidden px-5 py-16 sm:py-24 text-stone-900" id="rsvp" style={{ background: C.cream }}>
      <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.12)} aria-hidden="true" />
      <div className="relative w-full max-w-md">
        <div className="w-full relative z-10">
          <SectionHeading eyebrow="ඔබගේ පැමිණීම" title="කරුණාකර පිළිතුරු දෙන්න" />
          <motion.p {...fadeUp(0.1)} className="mt-4 mb-8 text-center text-sm sm:text-base leading-relaxed" style={{ color: INK }}>
            ඔබගේ පැමිණීම අපට ඉමහත් සතුටකි. ඔබට සහභාගී විය හැකිදැයි කරුණාකර අපට දන්වන්න.
          </motion.p>

          {/* Reserved seats badge (only for personalised links that carry ?seats=) */}
          {reservedSeats && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mx-auto mb-5 flex items-center justify-center gap-3 rounded-2xl px-4 py-3 text-center"
              style={{ background: 'rgba(252,248,238,0.92)', border: `1px solid ${GOLD}66`, boxShadow: '0 14px 30px -24px rgba(140,100,32,0.6)' }}
            >
              <span className="grid place-items-center w-10 h-10 rounded-full flex-shrink-0" style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DEEP})` }}>
                <Armchair className="w-5 h-5 text-[#FDF8EC]" />
              </span>
              <span className="text-left leading-snug">
                <span className="block text-xs" style={{ color: GOLD }}>ඔබ වෙනුවෙන් වෙන් කළ</span>
                <span className="block font-bold text-base sm:text-lg" style={{ color: GOLD_DEEP }}>
                  ආසන {reservedSeats}
                </span>
              </span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl p-6 sm:p-9 border"
            style={{ background: C.ivory, borderColor: 'rgba(184,137,58,0.45)', boxShadow: '0 30px 60px -40px rgba(140,100,32,0.5)' }}
          >
            <div className="pointer-events-none absolute inset-2 rounded-xl border" style={{ borderColor: 'rgba(184,137,58,0.25)' }} aria-hidden="true" />
            <Corners />
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: `${GOLD}22` }}>
                    <svg className="w-8 h-8" style={{ color: GOLD_DEEP }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-2" style={{ color: GOLD_DEEP }}>ස්තූතියි!</h3>
                  <p style={{ color: INK }}>
                    {status === 'accept'
                      ? `අමුත්තන් ${submittedCount} දෙනෙකු ලෙස සටහන් කර ගත්තෙමු. ඔබ සමඟ සැමරීමට අපි නොඉවසිලිමත්ව සිටිමු!`
                      : "ඔබට පැමිණීමට නොහැකි වීම ගැන අපි කණගාටු වෙමු. අපගේ විශේෂ දිනයේ ඔබ අපගේ හදවත් තුළ සිටිනු ඇත."}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: INK }}>
                      සම්පූර්ණ නම
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/80 border border-stone-200 rounded-lg px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#B98A2F] focus:ring-1 focus:ring-[#B98A2F] transition-colors font-light shadow-sm"
                      placeholder="ඔබගේ නම"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <p className="block text-sm font-medium mb-3" style={{ color: INK }}>ඔබ සහභාගී වන්නේද?</p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setStatus('accept')}
                        disabled={isSubmitting}
                        aria-pressed={status === 'accept'}
                        className={`py-3 px-3 rounded-lg border transition-all duration-300 shadow-sm text-sm sm:text-base ${
                          status === 'accept'
                            ? 'border-[#B98A2F] bg-[#B98A2F]/10 text-[#8C6420] font-medium'
                            : 'border-stone-200 bg-white/50 hover:border-[#B98A2F]/50 text-stone-600'
                        }`}
                      >
                        සතුටින් පැමිණෙමි
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus('decline')}
                        disabled={isSubmitting}
                        aria-pressed={status === 'decline'}
                        className={`py-3 px-3 rounded-lg border transition-all duration-300 shadow-sm text-sm sm:text-base ${
                          status === 'decline'
                            ? 'border-red-500 bg-red-500/10 text-red-500 font-medium'
                            : 'border-stone-200 bg-white/50 hover:border-red-500/50 text-stone-600'
                        }`}
                      >
                        කණගාටුයි, නොපැමිණෙමි
                      </button>
                    </div>
                  </div>

                  {/* How many will attend — only after accepting */}
                  <AnimatePresence>
                    {status === 'accept' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="block text-sm font-medium mb-3" style={{ color: INK }}>අමුත්තන් ගණන</p>
                        <div className="flex items-center justify-center gap-4">
                          <button
                            type="button"
                            onClick={() => setCount((n) => Math.max(1, n - 1))}
                            disabled={isSubmitting || count <= 1}
                            className="w-11 h-11 grid place-items-center rounded-full border border-[#B98A2F]/50 text-[#8C6420] bg-white/70 hover:bg-white disabled:opacity-40"
                            aria-label="අඩු කරන්න"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <div className="min-w-[4.5rem] text-center">
                            <span className="block text-4xl font-bold leading-none" style={{ color: GOLD_DEEP, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                              {count}
                            </span>
                            <span className="block text-xs mt-1" style={{ color: INK }}>{'දෙනා'}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCount((n) => Math.min(maxCount, n + 1))}
                            disabled={isSubmitting || count >= maxCount}
                            className="w-11 h-11 grid place-items-center rounded-full border border-[#B98A2F]/50 text-[#8C6420] bg-white/70 hover:bg-white disabled:opacity-40"
                            aria-label="වැඩි කරන්න"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        {reservedSeats && (
                          <p className="mt-2 text-center text-xs" style={{ color: GOLD }}>
                            වෙන් කළ ආසන {reservedSeats} ක් දක්වා
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting || !name.trim() || !status}
                    className="w-full text-white font-bold py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: `linear-gradient(135deg, #C99A45, #8A6424)` }}
                  >
                    {isSubmitting ? 'යවමින්...' : 'පිළිතුර යවන්න'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
