import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { GROOM_NAME, BRIDE_NAME, WEDDING } from '../invitation';
import { C, FONT, GOLD_TEXT, Lotus, Divider, Corners, lattice } from './Ornaments';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
};

/**
 * Elephant-themed title screen: names and date above, the two ceremonial
 * elephants and the pavilion rising from the bottom and fading into the paper.
 */
export const HeroContent: React.FC = () => (
  <section
    aria-label="දිනය මතක තබාගන්න"
    className="relative h-[100dvh] min-h-[600px] overflow-hidden"
    style={{ background: 'linear-gradient(180deg, #FFFDF8 0%, #FBF3E4 55%, #F6E5CA 100%)' }}
  >
    <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.1)} aria-hidden="true" />

    {/* Slowly turning gold halo behind the names */}
    <motion.svg
      className="pointer-events-none absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 w-[min(120vw,640px)] h-[min(120vw,640px)]"
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 140, ease: 'linear' }}
    >
      <circle cx="100" cy="100" r="96" stroke={C.gold} strokeOpacity="0.22" strokeWidth="0.4" />
      <circle cx="100" cy="100" r="89" stroke={C.gold} strokeOpacity="0.16" strokeWidth="0.3" strokeDasharray="1 3" />
      <circle cx="100" cy="100" r="80" stroke={C.gold} strokeOpacity="0.12" strokeWidth="0.3" />
      {Array.from({ length: 24 }, (_, i) => (
        <polygon key={i} points="100,3 101.5,5.5 100,8 98.5,5.5" fill={C.gold} fillOpacity="0.35" transform={`rotate(${i * 15} 100 100)`} />
      ))}
    </motion.svg>

    {/* Elephants and pavilion, faded into the paper at the top edge */}
    <motion.img
      src="/new/elephants-band.webp"
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-auto select-none"
      style={{
        width: 'min(100%, 760px, calc(46dvh * 906 / 737))',
        WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 28%, #000 100%)',
        maskImage: 'linear-gradient(180deg, transparent 0%, #000 28%, #000 100%)',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.6, ease: 'easeOut', delay: 0.2 }}
      fetchPriority="high"
    />

    {/* Double gold frame */}
    <div className="pointer-events-none absolute inset-3 sm:inset-5 border z-10" style={{ borderColor: 'rgba(184,137,58,0.5)' }} aria-hidden="true" />
    <div className="pointer-events-none absolute inset-5 sm:inset-8 border z-10" style={{ borderColor: 'rgba(184,137,58,0.2)' }} aria-hidden="true" />
    <div className="pointer-events-none absolute inset-3 sm:inset-5 z-10" aria-hidden="true">
      <Corners />
    </div>

    <motion.div
      className="relative z-10 flex flex-col items-center text-center px-6 pt-[9dvh] sm:pt-[8dvh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <Lotus className="w-16 h-10 sm:w-20 sm:h-12" />
      </motion.div>

      <motion.p variants={itemVariants} className="mt-3 text-[11px] sm:text-sm tracking-[0.3em]" style={{ fontFamily: FONT.sinhala, color: C.gold }}>
        ශුභ විවාහ මංගල්‍යය
      </motion.p>

      <motion.h1
        variants={itemVariants}
        className="mt-3 font-semibold leading-tight whitespace-nowrap"
        style={{ fontFamily: FONT.sinhala, fontSize: 'clamp(2.1rem, 10vw, 3.8rem)', ...GOLD_TEXT }}
      >
        {GROOM_NAME}
        <span className="mx-2 sm:mx-3" style={{ fontFamily: FONT.script, fontSize: '0.8em' }}>&amp;</span>
        {BRIDE_NAME}
      </motion.h1>

      <motion.div variants={itemVariants} className="mt-3">
        <Divider />
      </motion.div>

      {/* Date block: weekday | day | month, year beneath */}
      <motion.div variants={itemVariants} className="mt-4 flex items-center justify-center gap-3 sm:gap-4 w-full max-w-[19rem]">
        <span className="flex-1 py-1 text-xs sm:text-sm font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink, borderTop: `1px solid ${C.gold}`, borderBottom: `1px solid ${C.gold}` }}>
          {WEDDING.weekday}
        </span>
        <span className="font-bold leading-none" style={{ fontFamily: FONT.serif, color: C.goldDeep, fontSize: 'clamp(2.4rem, 10vw, 3.4rem)' }}>
          {WEDDING.day}
        </span>
        <span className="flex-1 py-1 text-xs sm:text-sm font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink, borderTop: `1px solid ${C.gold}`, borderBottom: `1px solid ${C.gold}` }}>
          {WEDDING.month}
        </span>
      </motion.div>
      <motion.p variants={itemVariants} className="mt-1 font-bold tracking-[0.35em] text-sm sm:text-base" style={{ fontFamily: FONT.serif, color: C.goldDeep }}>
        {WEDDING.year}
      </motion.p>

      <motion.p variants={itemVariants} className="mt-2 text-[12px] sm:text-sm leading-relaxed" style={{ fontFamily: FONT.sinhala, color: C.muted }}>
        පෝරුව චාරිත්‍රය {WEDDING.poruwa} ට · {WEDDING.hotel}, {WEDDING.town}
      </motion.p>
    </motion.div>

    {/* Scroll Down Indicator */}
    <motion.button
      type="button"
      aria-label="පහළට යන්න"
      className="absolute bottom-6 sm:bottom-9 left-1/2 -translate-x-1/2 z-20 w-10 h-10 grid place-items-center rounded-full bg-white/70 backdrop-blur-sm"
      style={{ border: '1px solid rgba(184,137,58,0.5)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 1 }}
      onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
    >
      <motion.div animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
        <ChevronDown className="w-5 h-5" style={{ color: C.goldDeep }} strokeWidth={1.5} />
      </motion.div>
    </motion.button>
  </section>
);
