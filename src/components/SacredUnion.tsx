import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ChevronRight } from 'lucide-react';
import { GROOM_NAME, BRIDE_NAME, WEDDING } from '../invitation';

const SCRIPT = "'Great Vibes', cursive";
const LATIN = "'Cormorant Garamond', Georgia, serif";
const GOLD_DEEP = '#8C6420';
const GOLD = '#B98A2F';
const INK = '#5A4A33';
const MUTED = '#8A7A60';
const RED = '#9B1C2E';
const GOLD_GRADIENT = 'linear-gradient(170deg, #D8B45F 0%, #B98A2F 45%, #8C6420 100%)';
const RULE = '1.5px solid rgba(140, 100, 32, 0.85)';

const Flourish: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
    <div className="h-px w-10 sm:w-14" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
    <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="5,0 10,5 5,10 0,5" fill={GOLD} /></svg>
    <div className="h-px w-10 sm:w-14" style={{ background: `linear-gradient(270deg, transparent, ${GOLD})` }} />
  </div>
);

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.9, delay },
});

const caps = (size: string, color = INK, spacing = '0.08em'): React.CSSProperties => ({
  fontFamily: LATIN,
  fontWeight: 700,
  color,
  letterSpacing: spacing,
  fontSize: size,
  textTransform: 'uppercase',
});

export const SacredUnion: React.FC = () => {
  return (
    <div className="w-full flex justify-center bg-[#fdfaf5] overflow-hidden">
      <div
        className="relative w-full max-w-[862px] aspect-[862/1824]"
        style={{
          backgroundImage: `url('/ChatGPT Image Aug 11, 2026, 01_19_32 AM.webp')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Content sits inside the open arch, between the pillars */}
        <div className="absolute inset-x-[12%] top-[11%] bottom-[7%] flex flex-col items-center justify-center text-center">
          {/* Soft paper glow behind the text for legibility */}
          <div
            className="pointer-events-none absolute inset-0 -z-0"
            aria-hidden="true"
            style={{ background: 'radial-gradient(60% 55% at 50% 50%, rgba(252,248,238,0.9) 0%, rgba(252,248,238,0.55) 60%, rgba(252,248,238,0) 85%)' }}
          />

          <div className="relative z-10 flex flex-col items-center w-full">
            {/* Title */}
            <motion.div {...fade(0)} className="flex flex-col items-center">
              <h2
                className="leading-[1.2]"
                style={{
                  fontFamily: SCRIPT,
                  fontSize: 'clamp(2rem,8.5vw,3.6rem)',
                  backgroundImage: GOLD_GRADIENT,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                The Wedding Of
              </h2>
              <Flourish className="mt-1 sm:mt-3" />
            </motion.div>

            {/* Names */}
            <motion.p
              {...fade(0.15)}
              className="mt-3 sm:mt-5 whitespace-nowrap"
              style={{ fontFamily: SCRIPT, color: GOLD_DEEP, fontSize: 'clamp(2.1rem,9vw,3.8rem)', lineHeight: 1.15 }}
            >
              {GROOM_NAME} <span style={{ color: GOLD, fontSize: '0.6em' }}>&amp;</span> {BRIDE_NAME}
            </motion.p>

            {/* Invitation wording */}
            <motion.p
              {...fade(0.25)}
              className="mt-2 sm:mt-3 max-w-[30ch] leading-[1.7]"
              style={caps('clamp(0.66rem,2.7vw,1rem)', INK, '0.12em')}
            >
              Request the honour of your presence to celebrate their wedding on
            </motion.p>

            {/* Date block: month | day | weekday, then year */}
            <motion.div {...fade(0.35)} className="mt-4 sm:mt-7 w-full max-w-[22rem]">
              <div className="flex items-center justify-center gap-3 sm:gap-5">
                <span className="flex-1 py-1 text-center" style={{ ...caps('clamp(0.85rem,3.4vw,1.25rem)'), borderTop: RULE, borderBottom: RULE }}>
                  {WEDDING.month}
                </span>
                <span style={{ fontFamily: LATIN, fontWeight: 700, color: GOLD_DEEP, fontSize: 'clamp(2.6rem,12vw,4.6rem)', lineHeight: 0.95 }}>
                  {WEDDING.day}
                </span>
                <span className="flex-1 py-1 text-center" style={{ ...caps('clamp(0.85rem,3.4vw,1.25rem)'), borderTop: RULE, borderBottom: RULE }}>
                  {WEDDING.weekday}
                </span>
              </div>
              <div className="mt-1" style={caps('clamp(1.05rem,3.8vw,1.6rem)', GOLD_DEEP, '0.2em')}>
                {WEDDING.year}
              </div>
            </motion.div>

            {/* Time */}
            <motion.div {...fade(0.45)} className="mt-2 sm:mt-4">
              <p style={caps('clamp(0.85rem,3.4vw,1.25rem)')}>{WEDDING.hours}</p>
              <p style={caps('clamp(0.7rem,2.8vw,1rem)', MUTED, '0.06em')}>(Poruwa Ceremony at {WEDDING.poruwa})</p>
            </motion.div>

            <Flourish className="mt-3 sm:mt-5" />

            {/* Venue */}
            <motion.div {...fade(0.55)} className="mt-1 sm:mt-3 flex flex-col items-center">
              <p style={caps('clamp(0.66rem,2.6vw,0.9rem)', MUTED, '0.2em')}>At the</p>
              <p style={{ fontFamily: SCRIPT, color: RED, fontSize: 'clamp(1.9rem,8vw,3.2rem)', lineHeight: 1.15 }}>
                {WEDDING.hall}
              </p>
              <p style={caps('clamp(0.9rem,3.6vw,1.35rem)', GOLD_DEEP)}>{WEDDING.hotel}</p>
              <p style={caps('clamp(0.68rem,2.7vw,0.95rem)', INK, '0.1em')}>{WEDDING.address}</p>

              {/* Map card */}
              <a
                href={WEDDING.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 sm:mt-5 flex items-center gap-3 rounded-2xl px-3 py-2 sm:px-5 sm:py-3 text-left transition-colors hover:bg-white"
                style={{ background: 'rgba(252,248,238,0.92)', border: '1px solid rgba(185,138,47,0.4)', boxShadow: '0 18px 38px -28px rgba(140,100,32,0.45)' }}
              >
                <span
                  className="flex-shrink-0 grid place-items-center rounded-full w-8 h-8 sm:w-10 sm:h-10"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DEEP})` }}
                >
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#FDF8EC]" />
                </span>
                <span className="flex flex-col">
                  <span style={{ fontFamily: LATIN, fontWeight: 700, color: GOLD_DEEP, fontSize: 'clamp(0.9rem,3.4vw,1.15rem)' }}>View Location</span>
                  <span className="text-[10px] sm:text-xs" style={{ color: 'rgba(90,74,51,0.65)' }}>Google Maps</span>
                </span>
                <ChevronRight className="w-4 h-4 ml-1" style={{ color: GOLD_DEEP }} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
