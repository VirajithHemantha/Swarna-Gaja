import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ChevronRight } from 'lucide-react';
import { GROOM_NAME, BRIDE_NAME, GROOM_PARENTS, BRIDE_PARENTS, WEDDING } from '../invitation';
import { C, FONT, GOLD_TEXT, Lotus, Divider, lattice, fadeUp } from './Ornaments';

const RULE = `1px solid ${C.gold}`;

/** The invitation proper, framed in a gold arch. */
export const SacredUnion: React.FC = () => (
  <section aria-label="විවාහ විස්තර" className="relative overflow-hidden px-4 py-16 sm:py-24" style={{ background: C.cream }}>
    <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.12)} aria-hidden="true" />

    <motion.div {...fadeUp()} className="relative mx-auto max-w-[30rem]">
      {/* Outer gold arch */}
      <div
        className="rounded-t-full p-[2px]"
        style={{ background: `linear-gradient(170deg, #E9D29A, ${C.gold} 50%, #E9D29A)`, boxShadow: '0 40px 70px -45px rgba(140,100,32,0.55)' }}
      >
        <div className="rounded-t-full p-2 sm:p-3" style={{ background: C.ivory }}>
          {/* Inner hairline arch */}
          <div
            className="relative rounded-t-full border px-6 sm:px-10 pt-20 sm:pt-28 pb-10 sm:pb-12 text-center"
            style={{ borderColor: 'rgba(184,137,58,0.5)', background: 'radial-gradient(90% 60% at 50% 0%, #FFFDF8 0%, #FBF4E6 100%)' }}
          >
            <Lotus className="w-16 h-10 mx-auto" />

            <p className="mt-4 text-[11px] sm:text-xs tracking-[0.3em]" style={{ fontFamily: FONT.sinhala, color: C.gold }}>
              ශුභ විවාහ මංගල්‍යය
            </p>

            <h2 className="mt-4 font-semibold leading-tight" style={{ fontFamily: FONT.sinhala, fontSize: 'clamp(2rem, 9vw, 3rem)', ...GOLD_TEXT }}>
              {GROOM_NAME}
            </h2>
            <p className="my-1" style={{ fontFamily: FONT.script, color: C.goldDeep, fontSize: '2rem', lineHeight: 1 }}>&amp;</p>
            <h2 className="font-semibold leading-tight" style={{ fontFamily: FONT.sinhala, fontSize: 'clamp(2rem, 9vw, 3rem)', ...GOLD_TEXT }}>
              {BRIDE_NAME}
            </h2>

            <p className="mt-5 text-[13px] sm:text-[15px] leading-[1.9]" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
              {GROOM_PARENTS}ගේ ආදරණීය පුත් {GROOM_NAME}
              <br />
              සහ
              <br />
              {BRIDE_PARENTS}ගේ ආදරණීය දියණිය {BRIDE_NAME}
            </p>

            <Divider className="my-6" />

            <p className="text-[13px] sm:text-[15px] leading-[1.9] max-w-[26ch] mx-auto" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
              ඔවුන්ගේ විවාහ මංගල්‍යය සැමරීමට ඔබගේ ගෞරවනීය පැමිණීම අපේක්ෂා කරමු
            </p>

            {/* Date: month | day | weekday, then year */}
            <div className="mt-7 flex items-center justify-center gap-3 sm:gap-5">
              <span className="flex-1 py-1.5 text-sm sm:text-base font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink, borderTop: RULE, borderBottom: RULE }}>
                {WEDDING.month}
              </span>
              <span className="font-bold leading-none" style={{ fontFamily: FONT.serif, color: C.goldDeep, fontSize: 'clamp(3rem, 13vw, 4.4rem)' }}>
                {WEDDING.day}
              </span>
              <span className="flex-1 py-1.5 text-sm sm:text-base font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink, borderTop: RULE, borderBottom: RULE }}>
                {WEDDING.weekday}
              </span>
            </div>
            <p className="mt-2 font-bold tracking-[0.3em]" style={{ fontFamily: FONT.serif, color: C.goldDeep, fontSize: '1.3rem' }}>
              {WEDDING.year}
            </p>

            <p className="mt-5 text-sm sm:text-base font-semibold" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
              {WEDDING.hours}
            </p>
            <p className="mt-1 text-[12px] sm:text-sm" style={{ fontFamily: FONT.sinhala, color: C.muted }}>
              පෝරුව චාරිත්‍රය {WEDDING.poruwa} ට
            </p>

            <Divider className="my-6" />

            <p className="text-[11px] tracking-[0.3em]" style={{ fontFamily: FONT.sinhala, color: C.muted }}>ස්ථානය</p>
            <p className="mt-2 font-semibold" style={{ fontFamily: FONT.sinhala, color: C.goldDeep, fontSize: 'clamp(1.4rem, 6vw, 1.9rem)' }}>
              {WEDDING.hall}
            </p>
            <p className="mt-1 font-semibold text-sm sm:text-base" style={{ fontFamily: FONT.sinhala, color: C.goldDeep }}>{WEDDING.hotel}</p>
            <p className="mt-1 text-[13px] sm:text-sm" style={{ fontFamily: FONT.sinhala, color: C.ink }}>{WEDDING.address}</p>

            <a
              href={WEDDING.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-full pl-2 pr-5 py-2 transition-transform hover:-translate-y-0.5"
              style={{ background: `linear-gradient(135deg, #C99A45, ${C.goldDeep})`, boxShadow: '0 14px 28px -16px rgba(140,100,32,0.7)' }}
            >
              <span className="grid place-items-center w-9 h-9 rounded-full" style={{ background: '#FFFDF8' }}>
                <MapPin className="w-4 h-4" style={{ color: C.goldDeep }} />
              </span>
              <span className="text-sm font-semibold" style={{ fontFamily: FONT.sinhala, color: '#FFFDF8' }}>ස්ථානය බලන්න</span>
              <ChevronRight className="w-4 h-4" style={{ color: '#FFFDF8' }} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  </section>
);
