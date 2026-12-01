import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { GROOM_NAME, BRIDE_NAME } from '../invitation';
import { useGuest } from '../useGuest';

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
      setError('Please enter your name.');
      return;
    }
    if (!message.trim()) {
      setError('Please write your wish.');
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
      setError('Sorry, we could not send your wish. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = 'w-full bg-white/80 border border-stone-200 rounded-lg px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#B98A2F] focus:ring-1 focus:ring-[#B98A2F] transition-colors font-light shadow-sm';

  return (
    <section id="wishes" className="w-full flex justify-center px-5 py-16 sm:py-24" style={{ background: 'radial-gradient(120% 80% at 50% 0%, #FFFDF7 0%, #F7EEDB 100%)' }}>
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-[2.6rem] sm:text-6xl leading-none mb-3" style={{ color: GOLD_DEEP, fontFamily: "'Great Vibes', cursive" }}>
            Wishes &amp; Blessings
          </h2>
          <p className="text-sm sm:text-base font-light" style={{ color: INK }}>
            Leave a few words for {GROOM_NAME} &amp; {BRIDE_NAME} as they begin their journey together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="bg-[#fcf8ee]/90 p-5 sm:p-8 rounded-2xl border border-[#b98a2f]/30 shadow-xl"
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="w-16 h-16 rounded-full grid place-items-center mx-auto mb-5" style={{ background: `${GOLD}22` }}>
                  <Heart className="w-7 h-7" style={{ color: GOLD_DEEP }} fill={GOLD_DEEP} />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2" style={{ color: GOLD_DEEP }}>Thank you!</h3>
                <p style={{ color: INK }}>Your wish has been sent to {GROOM_NAME} &amp; {BRIDE_NAME}.</p>
                <button
                  type="button"
                  onClick={() => { setSent(false); setMessage(''); }}
                  className="mt-5 text-sm underline"
                  style={{ color: GOLD_DEEP }}
                >
                  Send another wish
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="wish-name" className="block text-sm font-medium mb-2" style={{ color: INK }}>Your Name</label>
                  <input
                    id="wish-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={field}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="wish-message" className="block text-sm font-medium mb-2" style={{ color: INK }}>Your Wish</label>
                  <textarea
                    id="wish-message"
                    rows={5}
                    maxLength={MAX_LENGTH}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your blessings for the couple…"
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
                  style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DEEP})` }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Wish'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
