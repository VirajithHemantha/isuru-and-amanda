import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Armchair, Minus, Phone, Plus } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { CONTACTS } from '../invitation';
import { useGuest } from '../useGuest';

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
      setError('Please enter your name.');
      return;
    }
    if (!status) {
      setError('Please let us know if you can attend.');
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
      setError('Sorry, we could not send your reply. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSubmitted = submittedCount !== null;

  return (
    <section className="w-full flex justify-center bg-[#fbf6ec] text-stone-900" id="rsvp">
      {/* Column sized to the portrait artwork so it shows in full; grows only if the form needs more room */}
      <div
        className="relative w-full max-w-[600px] flex items-center justify-center px-[12%] py-[22%] sm:py-[18%]"
        style={{
          minHeight: 'calc(min(100vw, 600px) * 1672 / 941)',
          backgroundImage: `url('/ChatGPT%20Image%20Aug%2017,%202026,%2001_00_12%20AM.webp')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-6 sm:mb-8"
          >
            <h2 className="text-[2.6rem] sm:text-6xl mb-2 leading-none" style={{ color: GOLD_DEEP, fontFamily: "'Great Vibes', cursive" }}>
              Kindly Respond
            </h2>
            <p className="text-sm sm:text-base font-light" style={{ color: INK }}>
              Your presence would mean the world to us. Please let us know if you can join.
            </p>
          </motion.div>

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
                <span className="block text-xs" style={{ color: GOLD }}>Reserved in your honour</span>
                <span className="block font-bold text-base sm:text-lg" style={{ color: GOLD_DEEP }}>
                  {reservedSeats} {reservedSeats === 1 ? 'seat' : 'seats'}
                </span>
              </span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#fcf8ee]/85 backdrop-blur-sm p-5 sm:p-8 rounded-2xl border border-[#b98a2f]/30 shadow-xl relative"
          >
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
                  <h3 className="text-2xl font-serif font-bold mb-2" style={{ color: GOLD_DEEP }}>Thank you!</h3>
                  <p style={{ color: INK }}>
                    {status === 'accept'
                      ? `We've noted ${submittedCount} ${submittedCount === 1 ? 'guest' : 'guests'}. We can't wait to celebrate with you!`
                      : "We're sorry you can't make it. You'll be in our hearts on our special day."}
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
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/80 border border-stone-200 rounded-lg px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#B98A2F] focus:ring-1 focus:ring-[#B98A2F] transition-colors font-light shadow-sm"
                      placeholder="Your name"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <p className="block text-sm font-medium mb-3" style={{ color: INK }}>Will you attend?</p>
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
                        Joyfully Accept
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
                        Regretfully Decline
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
                        <p className="block text-sm font-medium mb-3" style={{ color: INK }}>Number of guests</p>
                        <div className="flex items-center justify-center gap-4">
                          <button
                            type="button"
                            onClick={() => setCount((n) => Math.max(1, n - 1))}
                            disabled={isSubmitting || count <= 1}
                            className="w-11 h-11 grid place-items-center rounded-full border border-[#B98A2F]/50 text-[#8C6420] bg-white/70 hover:bg-white disabled:opacity-40"
                            aria-label="Fewer guests"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <div className="min-w-[4.5rem] text-center">
                            <span className="block text-4xl font-bold leading-none" style={{ color: GOLD_DEEP, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                              {count}
                            </span>
                            <span className="block text-xs mt-1" style={{ color: INK }}>{count === 1 ? 'guest' : 'guests'}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCount((n) => Math.min(maxCount, n + 1))}
                            disabled={isSubmitting || count >= maxCount}
                            className="w-11 h-11 grid place-items-center rounded-full border border-[#B98A2F]/50 text-[#8C6420] bg-white/70 hover:bg-white disabled:opacity-40"
                            aria-label="More guests"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        {reservedSeats && (
                          <p className="mt-2 text-center text-xs" style={{ color: GOLD }}>
                            Up to {reservedSeats} reserved {reservedSeats === 1 ? 'seat' : 'seats'}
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
                    style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DEEP})` }}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Reply'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contacts */}
          <div className="mt-6 text-center">
            <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: GOLD }}>For inquiries</p>
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3">
              {CONTACTS.map((c) => (
                <a
                  key={c.tel}
                  href={`tel:${c.tel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm transition-colors hover:bg-white"
                  style={{ background: 'rgba(252,248,238,0.9)', border: `1px solid ${GOLD}55`, color: GOLD_DEEP }}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span className="font-semibold">{c.phone}</span>
                  <span style={{ color: INK }}>– {c.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
