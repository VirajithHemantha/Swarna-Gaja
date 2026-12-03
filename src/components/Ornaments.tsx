import React from 'react';
import { motion } from 'motion/react';

/** One palette and set of ornaments for every section, so the page reads as one design. */
export const C = {
  gold: '#B8893A',
  goldDeep: '#8A6424',
  goldLight: '#E6CF9A',
  ink: '#3B2E22',
  muted: '#7D6B55',
  ivory: '#FCF8F1',
  cream: '#F5ECDB',
};

export const FONT = {
  script: "'Allura', 'Abhaya Libre', 'Noto Serif Sinhala', cursive",
  serif: "'Cormorant Garamond', 'Abhaya Libre', 'Noto Serif Sinhala', Georgia, serif",
  sinhala: "'Abhaya Libre', 'Noto Serif Sinhala', serif",
};

export const GOLD_TEXT: React.CSSProperties = {
  backgroundImage: `linear-gradient(170deg, #D9B866 0%, ${C.gold} 45%, ${C.goldDeep} 100%)`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

/** Faint dotted lattice, like embossed paper. */
export const lattice = (color: string, opacity = 0.08): React.CSSProperties => ({
  backgroundImage: `radial-gradient(circle at 1px 1px, ${color} 1px, transparent 0)`,
  backgroundSize: '22px 22px',
  opacity,
});

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.9, delay },
});

/** Open lotus, the central motif. */
export const Lotus: React.FC<{ color?: string; className?: string }> = ({ color = C.gold, className = 'w-12 h-8' }) => (
  <svg className={className} viewBox="0 0 64 40" fill="none" aria-hidden="true">
    <path d="M32 35 C22 35 10 30 4 22 C14 22 26 28 32 35Z" fill={color} fillOpacity="0.35" />
    <path d="M32 35 C42 35 54 30 60 22 C50 22 38 28 32 35Z" fill={color} fillOpacity="0.35" />
    <path d="M32 34 C24 30 16 22 14 12 C22 14 29 22 32 34Z" fill={color} fillOpacity="0.6" />
    <path d="M32 34 C40 30 48 22 50 12 C42 14 35 22 32 34Z" fill={color} fillOpacity="0.6" />
    <path d="M32 4 C26 14 26 26 32 34 C38 26 38 14 32 4Z" fill={color} />
    <path d="M18 38 H46" stroke={color} strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/** Hairlines with a lotus in the middle. */
export const Divider: React.FC<{ color?: string; className?: string }> = ({ color = C.gold, className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-20" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
    <svg width="7" height="7" viewBox="0 0 8 8"><polygon points="4,0 8,4 4,8 0,4" fill={color} /></svg>
    <Lotus color={color} className="w-9 h-6" />
    <svg width="7" height="7" viewBox="0 0 8 8"><polygon points="4,0 8,4 4,8 0,4" fill={color} /></svg>
    <span className="h-px w-14 sm:w-20" style={{ background: `linear-gradient(270deg, transparent, ${color})` }} />
  </div>
);

/** Small label above, large title, lotus divider below. */
export const SectionHeading: React.FC<{ eyebrow?: string; title: string; light?: boolean; className?: string }> = ({
  eyebrow,
  title,
  light = false,
  className = '',
}) => (
  <motion.div {...fadeUp()} className={`text-center ${className}`}>
    {eyebrow && (
      <p className="text-[11px] sm:text-xs tracking-[0.3em] mb-3" style={{ fontFamily: FONT.sinhala, color: light ? C.goldLight : C.gold }}>
        {eyebrow}
      </p>
    )}
    <h2
      className="font-semibold leading-snug"
      style={{
        fontFamily: FONT.sinhala,
        fontSize: 'clamp(1.7rem, 6.5vw, 2.6rem)',
        ...(light ? { color: '#F6E7C1' } : GOLD_TEXT),
      }}
    >
      {title}
    </h2>
    <Divider color={light ? C.goldLight : C.gold} className="mt-4" />
  </motion.div>
);

/** Ornamental corner: a curl with a small diamond, rotated for each corner. */
export const Corner: React.FC<{ className: string; rotate: number; color?: string }> = ({ className, rotate, color = C.gold }) => (
  <svg
    className={`pointer-events-none absolute w-8 h-8 sm:w-11 sm:h-11 ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 30 V8 Q2 2 8 2 H30" stroke={color} strokeWidth="1.2" />
    <path d="M8 22 V12 Q8 8 12 8 H22" stroke={color} strokeWidth="0.8" strokeOpacity="0.6" />
    <path d="M12 12 q6 0 6 6" stroke={color} strokeWidth="0.8" strokeOpacity="0.7" />
    <polygon points="8,4.5 11.5,8 8,11.5 4.5,8" fill={color} />
  </svg>
);

/** Four corners placed just inside a relative parent. */
export const Corners: React.FC<{ color?: string }> = ({ color }) => (
  <>
    <Corner className="top-2 left-2" rotate={0} color={color} />
    <Corner className="top-2 right-2" rotate={90} color={color} />
    <Corner className="bottom-2 right-2" rotate={180} color={color} />
    <Corner className="bottom-2 left-2" rotate={270} color={color} />
  </>
);
