import React from 'react';
import { motion } from 'motion/react';
import { GROOM_NAME, BRIDE_NAME, GROOM_PARENTS, BRIDE_PARENTS } from '../invitation';
import { C, FONT, GOLD_TEXT, Lotus, SectionHeading } from './Ornaments';

const INK = C.ink;

interface PersonProps {
  role: string;
  name: string;
  relation: string;
  parents: string;
  image: string;
  from: number;
}

/** Arch-framed illustrated portrait with the person's details underneath. */
const Person: React.FC<PersonProps> = ({ role, name, relation, parents, image, from }) => (
  <motion.div
    initial={{ opacity: 0, x: from }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
    className="flex flex-col items-center text-center min-w-0"
  >
    {/* Gold arch with the illustrated portrait */}
    <div
      className="w-full max-w-[14rem] rounded-t-full p-[2px]"
      style={{ background: `linear-gradient(160deg, #EBD39A, ${C.gold} 55%, #EBD39A)`, boxShadow: '0 22px 40px -26px rgba(140,100,32,0.7)' }}
    >
      <div className="rounded-t-full p-1 sm:p-1.5" style={{ background: C.ivory }}>
        <div className="relative rounded-t-full aspect-[3/4] overflow-hidden" style={{ background: C.cream }}>
          <img src={image} alt={name} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: '50% 12%' }} />
          <div className="pointer-events-none absolute inset-0 rounded-t-full" style={{ boxShadow: 'inset 0 0 0 1px rgba(184,137,58,0.35)' }} aria-hidden="true" />
        </div>
      </div>
    </div>
    <Lotus className="-mt-3 relative w-10 h-6 sm:w-12 sm:h-8" />

    <span className="mt-2 text-[11px] sm:text-xs tracking-[0.25em]" style={{ fontFamily: FONT.sinhala, color: C.gold }}>
      {role}
    </span>
    <h3 className="mt-1 font-semibold leading-tight" style={{ fontFamily: FONT.sinhala, fontSize: 'clamp(1.6rem,7vw,2.4rem)', ...GOLD_TEXT }}>
      {name}
    </h3>
    <span className="my-2 h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} aria-hidden="true" />
    <p className="font-semibold text-[12px] sm:text-base leading-snug" style={{ fontFamily: FONT.sinhala, color: INK }}>
      {parents}ගේ
    </p>
    <p className="mt-0.5 text-[12px] sm:text-sm" style={{ fontFamily: FONT.sinhala, color: C.muted }}>
      {relation}
    </p>
  </motion.div>
);

export const CoupleDetails: React.FC = () => {
  return (
    <section
      aria-label="නවයුවළ"
      className="w-full px-4 py-16 sm:py-24"
      style={{ background: C.ivory }}
    >
      <SectionHeading eyebrow="මනාලයා සහ මනාලිය" title="නවයුවළ" className="mb-10 sm:mb-14" />

      <div className="mx-auto max-w-3xl grid grid-cols-2 gap-4 sm:gap-12 items-start">
        <Person role="මනාලයා" name={GROOM_NAME} relation="ආදරණීය පුත්‍රයා" parents={GROOM_PARENTS} image="/new/groom-cartoon.webp" from={-30} />
        <Person role="මනාලිය" name={BRIDE_NAME} relation="ආදරණීය දියණිය" parents={BRIDE_PARENTS} image="/new/bride-cartoon.webp" from={30} />
      </div>
    </section>
  );
};
