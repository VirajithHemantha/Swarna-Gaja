import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { GROOM_NAME, BRIDE_NAME } from '../invitation';
import { useGuest } from '../useGuest';
import { C, SectionHeading, Corners, fadeUp } from './Ornaments';

const GOLD_DEEP = '#8C6420';
const GOLD = '#B98A2F';
const INK = '#5A4A33';
const MAX_LENGTH = 1000;

export const Wishes: React.FC = () => {
  const { guest } = useGuest();
  const [name, setName] = useState(guest?.name ?? '');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.');
      return;
    }
    if (!message.trim()) {
      setError('කරුණාකර ඔබගේ සුබපැතුම ලියන්න.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('wishes', {
        name: name.trim(),
        message: message.trim(),
        invitedAs: guest?.display ?? '',
      });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError('කණගාටුයි, ඔබගේ සුබපැතුම යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = 'w-full bg-white/80 border border-stone-200 rounded-lg px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#B98A2F] focus:ring-1 focus:ring-[#B98A2F] transition-colors font-light shadow-sm';

  return (
    <section id="wishes" className="w-full flex justify-center px-5 py-16 sm:py-24" style={{ background: C.ivory }}>
      <div className="w-full max-w-md">
        <SectionHeading eyebrow="නවයුවළට" title="සුබපැතුම් සහ ආශීර්වාද" />
        <motion.p {...fadeUp(0.1)} className="mt-4 mb-8 text-center text-sm sm:text-base leading-relaxed" style={{ color: INK }}>
          නව ජීවන ගමනක් අරඹන {GROOM_NAME} &amp; {BRIDE_NAME} හට ඔබගේ සුබපැතුම් වචන කිහිපයක් තබා යන්න.
        </motion.p>

        <motion.div
          {...fadeUp(0.15)}
          className="relative rounded-2xl p-6 sm:p-9 border"
          style={{ background: C.cream, borderColor: 'rgba(184,137,58,0.45)', boxShadow: '0 30px 60px -40px rgba(140,100,32,0.5)' }}
        >
          <div className="pointer-events-none absolute inset-2 rounded-xl border" style={{ borderColor: 'rgba(184,137,58,0.25)' }} aria-hidden="true" />
          <Corners />
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="w-16 h-16 rounded-full grid place-items-center mx-auto mb-5" style={{ background: `${GOLD}22` }}>
                  <Heart className="w-7 h-7" style={{ color: GOLD_DEEP }} fill={GOLD_DEEP} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2" style={{ color: GOLD_DEEP }}>ස්තූතියි!</h3>
                <p style={{ color: INK }}>ඔබගේ සුබපැතුම {GROOM_NAME} &amp; {BRIDE_NAME} වෙත යවන ලදී.</p>
                <button
                  type="button"
                  onClick={() => { setSent(false); setMessage(''); }}
                  className="mt-5 text-sm underline"
                  style={{ color: GOLD_DEEP }}
                >
                  තවත් සුබපැතුමක් යවන්න
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="wish-name" className="block text-sm font-medium mb-2" style={{ color: INK }}>ඔබගේ නම</label>
                  <input
                    id="wish-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ඔබගේ නම"
                    className={field}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="wish-message" className="block text-sm font-medium mb-2" style={{ color: INK }}>ඔබගේ සුබපැතුම</label>
                  <textarea
                    id="wish-message"
                    rows={5}
                    maxLength={MAX_LENGTH}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="නවයුවළට ඔබගේ ආශීර්වාද ලියන්න…"
                    className={`${field} resize-none`}
                    disabled={isSubmitting}
                  />
                  <p className="mt-1 text-right text-xs text-stone-400">{message.length}/{MAX_LENGTH}</p>
                </div>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting || !name.trim() || !message.trim()}
                  className="w-full text-white font-bold py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: `linear-gradient(135deg, #C99A45, #8A6424)` }}
                >
                  {isSubmitting ? 'යවමින්...' : 'සුබපැතුම යවන්න'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
