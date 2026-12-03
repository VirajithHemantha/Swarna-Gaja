import React from 'react';
import { motion } from 'motion/react';
import { GROOM_NAME, BRIDE_NAME, WEDDING } from '../invitation';
import { C, FONT, GOLD_TEXT, Lotus, Divider, Corners, lattice, fadeUp } from './Ornaments';

export const Footer: React.FC = () => (
  <footer
    aria-label="පාදකය"
    className="relative overflow-hidden px-6 py-20 sm:py-28 text-center"
    style={{ background: `radial-gradient(120% 90% at 50% 100%, #FFFDF8 0%, ${C.cream} 100%)` }}
  >
    <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.12)} aria-hidden="true" />
    <div className="pointer-events-none absolute inset-3 sm:inset-5 border" style={{ borderColor: 'rgba(184,137,58,0.35)' }} aria-hidden="true" />
    <div className="pointer-events-none absolute inset-3 sm:inset-5" aria-hidden="true">
      <Corners color={C.gold} />
    </div>

    <motion.div {...fadeUp()} className="relative mx-auto max-w-lg">
      {/* Illustrated couple in Kandyan dress, fading into the paper below */}
      <div
        className="mx-auto w-full max-w-[22rem] rounded-t-full p-[2px] mb-6"
        style={{ background: `linear-gradient(170deg, #EBD39A, ${C.gold} 50%, rgba(184,137,58,0))` }}
      >
        <div className="rounded-t-full overflow-hidden aspect-[941/1080]" style={{ background: C.ivory }}>
          <img
            src="/ChatGPT Image Aug 4, 2026, 03_50_44 PM.webp"
            alt={`${GROOM_NAME} සහ ${BRIDE_NAME}`}
            loading="lazy"
            className="w-full h-full object-cover object-top"
            style={{
              WebkitMaskImage: 'linear-gradient(180deg, #000 70%, transparent 100%)',
              maskImage: 'linear-gradient(180deg, #000 70%, transparent 100%)',
            }}
          />
        </div>
      </div>
      <Lotus color={C.gold} className="w-16 h-10 mx-auto" />

      <h2 className="mt-6 font-semibold leading-snug" style={{ fontFamily: FONT.sinhala, ...GOLD_TEXT, fontSize: 'clamp(1.5rem, 6vw, 2.3rem)' }}>
        ඔබගේ ආශීර්වාදය අපට ශක්තියකි
      </h2>

      <p className="mt-4 mx-auto max-w-[32ch] text-sm sm:text-base leading-[1.9]" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
        අපගේ ජීවිතයේ මෙම සුන්දර මොහොත ඔබ සමඟ බෙදා ගැනීමට ලැබීම අපට මහත් සතුටකි. ඔබගේ පැමිණීමෙන් අපගේ මංගල දිනය තවත් අලංකාර වනු ඇත.
      </p>

      <Divider color={C.gold} className="my-6" />

      <p className="text-xs sm:text-sm" style={{ fontFamily: FONT.sinhala, color: C.muted }}>
        ආදරයෙන්,
      </p>
      <p className="mt-1 font-semibold" style={{ fontFamily: FONT.sinhala, color: C.goldDeep, fontSize: 'clamp(1.2rem, 5vw, 1.6rem)' }}>
        {GROOM_NAME} <span style={{ fontFamily: FONT.script }}>&amp;</span> {BRIDE_NAME}
      </p>
      <p className="mt-2 tracking-[0.35em] text-xs sm:text-sm" style={{ fontFamily: FONT.serif, color: C.muted }}>
        {WEDDING.dateDots}
      </p>

      <p className="mt-12 text-[11px] leading-relaxed" style={{ color: C.muted }}>
        මෙවැනි සුන්දර විවාහ වෙබ් අඩවියක් ඔබටත් අවශ්‍යද?{' '}
        <a target="_blank" rel="noreferrer" className="underline font-medium hover:opacity-80" style={{ color: C.goldDeep }} href="https://wa.me/94707819074">
          invitemint
        </a>{' '}
        සමඟ නිර්මාණය කරගන්න
      </p>
    </motion.div>
  </footer>
);
