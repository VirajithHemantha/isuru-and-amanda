import React from 'react';
import { motion } from 'motion/react';
import { GROOM_NAME, BRIDE_NAME, GROOM_PARENTS, BRIDE_PARENTS } from '../invitation';
import { GROOM_PHOTO, BRIDE_PHOTO, Photo } from '../photos';

const SCRIPT = "'Great Vibes', cursive";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const GOLD = '#B98A2F';
const GOLD_DEEP = '#8C6420';
const INK = '#3A2E1F';

interface PersonProps {
  role: string;
  name: string;
  relation: string;
  parents: string;
  photo: Photo;
  from: number;
}

/** Arch-framed portrait with the person's details underneath. */
const Person: React.FC<PersonProps> = ({ role, name, relation, parents, photo, from }) => (
  <motion.div
    initial={{ opacity: 0, x: from }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
    className="flex flex-col items-center text-center min-w-0"
  >
    <div
      className="w-full max-w-[15rem] rounded-t-full p-[3px] sm:p-1"
      style={{ background: 'linear-gradient(160deg, #EBD39A, #B98A2F 55%, #EBD39A)', boxShadow: '0 22px 40px -26px rgba(140,100,32,0.7)' }}
    >
      <div className="rounded-t-full overflow-hidden aspect-[3/4] bg-[#efe6d3]">
        <img
          src={photo.src}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ objectPosition: photo.focus }}
        />
      </div>
    </div>

    <span className="mt-4 uppercase font-bold text-[10px] sm:text-xs tracking-[0.3em]" style={{ color: GOLD }}>
      {role}
    </span>
    <h3 className="leading-none mt-1" style={{ fontFamily: SCRIPT, color: GOLD_DEEP, fontSize: 'clamp(2.2rem,10vw,3.6rem)' }}>
      {name}
    </h3>
    <p className="mt-2 italic text-[13px] sm:text-base" style={{ fontFamily: SERIF, color: GOLD }}>
      {relation}
    </p>
    <p className="font-semibold text-[13px] sm:text-lg leading-snug" style={{ fontFamily: SERIF, color: INK }}>
      {parents}
    </p>
  </motion.div>
);

export const CoupleDetails: React.FC = () => {
  return (
    <section
      aria-label="The Happy Couple"
      className="w-full px-4 py-14 sm:py-20"
      style={{ background: 'radial-gradient(120% 70% at 50% 0%, #FFFDF8 0%, #F8F0E0 100%)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-8 sm:mb-12"
      >
        <span className="uppercase font-semibold text-xs sm:text-sm tracking-[0.35em]" style={{ color: GOLD }}>
          The Happy Couple
        </span>
        <div className="flex items-center justify-center gap-2 mt-3" aria-hidden="true">
          <div className="h-px w-12" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
          <svg width="9" height="9" viewBox="0 0 10 10"><polygon points="5,0 10,5 5,10 0,5" fill={GOLD} /></svg>
          <div className="h-px w-12" style={{ background: `linear-gradient(270deg, transparent, ${GOLD})` }} />
        </div>
      </motion.div>

      <div className="mx-auto max-w-3xl grid grid-cols-2 gap-4 sm:gap-12 items-start">
        <Person role="The Groom" name={GROOM_NAME} relation="Beloved son of" parents={GROOM_PARENTS} photo={GROOM_PHOTO} from={-30} />
        <Person role="The Bride" name={BRIDE_NAME} relation="Beloved daughter of" parents={BRIDE_PARENTS} photo={BRIDE_PHOTO} from={30} />
      </div>
    </section>
  );
};
