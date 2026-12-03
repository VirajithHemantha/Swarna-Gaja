import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { motion } from 'motion/react';
import { WEDDING } from '../invitation';
import { C, FONT, SectionHeading, Corners, lattice, fadeUp } from './Ornaments';

interface CountdownProps {
  targetDate: Date;
}

const compute = (target: Date) => {
  const now = new Date();
  return {
    days: Math.max(0, differenceInDays(target, now)),
    hours: Math.max(0, differenceInHours(target, now) % 24),
    minutes: Math.max(0, differenceInMinutes(target, now) % 60),
    seconds: Math.max(0, differenceInSeconds(target, now) % 60),
  };
};

export const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [t, setT] = useState(() => compute(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setT(compute(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: 'දින', value: t.days },
    { label: 'පැය', value: t.hours },
    { label: 'මිනිත්තු', value: t.minutes },
    { label: 'තත්පර', value: t.seconds },
  ];

  return (
    <section
      aria-label="ගණන් කිරීම"
      id="countdown"
      className="relative overflow-hidden px-5 py-20 sm:py-28"
      style={{ background: C.cream }}
    >
      <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.12)} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-3 sm:inset-5 border" style={{ borderColor: 'rgba(184,137,58,0.45)' }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-5 sm:inset-7 border" style={{ borderColor: 'rgba(184,137,58,0.2)' }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-3 sm:inset-5" aria-hidden="true">
        <Corners />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <SectionHeading eyebrow="පෝරුව චාරිත්‍රය දක්වා" title="අපගේ මංගල දිනයට තව" />

        <motion.div {...fadeUp(0.2)} className="mt-10 sm:mt-14 grid grid-cols-4 gap-2.5 sm:gap-6 max-w-xl mx-auto">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-t-full p-px"
              style={{ background: `linear-gradient(180deg, ${C.gold}, rgba(184,137,58,0.15))` }}
            >
              <div
                className="rounded-t-full flex flex-col items-center justify-end pt-8 sm:pt-12 pb-3 sm:pb-4"
                style={{ background: `linear-gradient(180deg, #FFFDF8, ${C.ivory})` }}
              >
                <span
                  className="leading-none font-semibold"
                  style={{ fontFamily: FONT.serif, color: C.goldDeep, fontSize: 'clamp(1.9rem, 8vw, 3.4rem)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {String(u.value).padStart(2, '0')}
                </span>
                <span className="mt-2 h-px w-8 sm:w-12" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
                <span className="mt-2 text-[11px] sm:text-sm" style={{ fontFamily: FONT.sinhala, color: C.goldDeep }}>
                  {u.label}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.p {...fadeUp(0.35)} className="mt-10 text-center text-sm sm:text-base" style={{ fontFamily: FONT.sinhala, color: C.ink }}>
          {WEDDING.dateLong} · {WEDDING.poruwa}
        </motion.p>
      </div>
    </section>
  );
};
