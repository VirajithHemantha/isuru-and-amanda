import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { GROOM_NAME, BRIDE_NAME, WEDDING } from '../invitation';
import { HERO_PHOTO } from '../photos';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.25, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

export const HeroContent: React.FC = () => {
  const shadow = { textShadow: '0 2px 14px rgba(0,0,0,0.45)' };
  return (
    <section aria-label="Hero — Save the Date" className="relative h-[100dvh] overflow-hidden bg-[#1b140c]">
      {/* Blurred copy fills the sides on wide screens */}
      <img
        src={HERO_PHOTO.thumb}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-60"
      />

      {/* Portrait column sized to the photo so it is never cropped badly on desktop */}
      <div className="relative mx-auto h-full w-full max-w-[calc(100dvh*2/3)] overflow-hidden">
        <motion.img
          src={HERO_PHOTO.src}
          alt={`${GROOM_NAME} & ${BRIDE_NAME}`}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: HERO_PHOTO.focus }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: 'easeOut' }}
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{ background: 'linear-gradient(180deg, rgba(20,14,8,0) 45%, rgba(20,14,8,0.55) 68%, rgba(20,14,8,0.85) 100%)' }}
        />

        <motion.div
          className="absolute inset-x-0 bottom-[9%] mx-auto flex w-[88%] flex-col items-center text-center z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={itemVariants} className="text-[#F3E3BC] font-serif text-[11px] sm:text-[13px] uppercase tracking-[0.35em]" style={shadow}>
            The Wedding Of
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-white leading-tight mt-1 whitespace-nowrap"
            style={{ fontFamily: "'Great Vibes', cursive", fontSize: 'clamp(2.8rem, 12vw, 4.4rem)', ...shadow }}
          >
            {GROOM_NAME} <span className="text-[#E2C27A] text-[0.6em]">&amp;</span> {BRIDE_NAME}
          </motion.h1>

          <motion.div variants={itemVariants} className="flex items-center gap-2 w-32 mx-auto my-2 sm:my-3" aria-hidden="true">
            <div className="h-px flex-1 bg-[#E2C27A]/80" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[#E2C27A]" />
            <div className="h-px flex-1 bg-[#E2C27A]/80" />
          </motion.div>

          <motion.p variants={itemVariants} className="text-white font-serif text-base sm:text-xl tracking-[0.35em] font-bold" style={shadow}>
            {WEDDING.dateDots}
          </motion.p>

          <motion.p variants={itemVariants} className="text-[#F3E3BC] font-serif text-[11px] sm:text-[13px] mt-2 leading-relaxed" style={shadow}>
            {WEDDING.weekday} · Poruwa Ceremony at {WEDDING.poruwa}
            <br />
            {WEDDING.hall}, {WEDDING.hotel}, Kuruwita
          </motion.p>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.button
          type="button"
          aria-label="Scroll down"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
            <ChevronDown className="w-5 h-5 text-[#F3E3BC]" strokeWidth={1.5} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};
