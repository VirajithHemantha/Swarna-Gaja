import React from 'react';
import { PrefixKey, displayName, WEDDING } from '../invitation';

const GOLD_DEEP = '#8C6420';
const GOLD = '#B98A2F';
const INK = '#5A4A33';
const SERIF = "'Cormorant Garamond', 'Abhaya Libre', 'Noto Serif Sinhala', Georgia, serif";
const SCRIPT = "'Allura', 'Abhaya Libre', 'Noto Serif Sinhala', cursive";
const GOLD_TEXT: React.CSSProperties = {
  backgroundImage: 'linear-gradient(170deg, #D8B45F 0%, #B98A2F 45%, #8C6420 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

/** Ornamental corner: a curl with a small diamond, rotated for each corner. */
const Corner: React.FC<{ className: string; rotate: number }> = ({ className, rotate }) => (
  <svg
    className={`absolute w-9 h-9 sm:w-12 sm:h-12 ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 30 V8 Q2 2 8 2 H30" stroke={GOLD} strokeWidth="1.2" />
    <path d="M8 22 V12 Q8 8 12 8 H22" stroke={GOLD} strokeWidth="0.8" strokeOpacity="0.6" />
    <path d="M12 12 q6 0 6 6" stroke={GOLD} strokeWidth="0.8" strokeOpacity="0.7" />
    <polygon points="8,4.5 11.5,8 8,11.5 4.5,8" fill={GOLD} />
  </svg>
);

/** Lotus-style divider: thin rules, petals and a centre jewel. */
const LotusDivider: React.FC = () => (
  <svg className="w-44 sm:w-56 h-5 mx-auto" viewBox="0 0 220 20" fill="none" aria-hidden="true">
    <line x1="0" y1="10" x2="82" y2="10" stroke={GOLD} strokeWidth="0.8" strokeOpacity="0.6" />
    <line x1="138" y1="10" x2="220" y2="10" stroke={GOLD} strokeWidth="0.8" strokeOpacity="0.6" />
    <path d="M110 2 C104 7 104 13 110 18 C116 13 116 7 110 2 Z" fill={GOLD} fillOpacity="0.85" />
    <path d="M110 10 C102 4 94 6 90 10 C94 14 102 16 110 10 Z" fill={GOLD} fillOpacity="0.45" />
    <path d="M110 10 C118 4 126 6 130 10 C126 14 118 16 110 10 Z" fill={GOLD} fillOpacity="0.45" />
    <polygon points="84,10 86.5,7.5 89,10 86.5,12.5" fill={GOLD} />
    <polygon points="131,10 133.5,7.5 136,10 133.5,12.5" fill={GOLD} />
  </svg>
);

interface Props {
  prefix: PrefixKey;
  guest: string;
  compact?: boolean; // smaller type for the admin preview
}

/** Reads as one sentence: "We cordially invite / Mr. Sanjaya / to celebrate our special day with us." */
export const GuestInviteCard: React.FC<Props> = ({ prefix, guest, compact = false }) => (
  <div
    className="relative w-full min-w-0 max-w-md mx-auto rounded-[1.25rem] p-[6px]"
    style={{ background: 'linear-gradient(150deg, #E9D29A, #B98A2F 50%, #E9D29A)', boxShadow: '0 24px 48px -30px rgba(140,100,32,0.55)' }}
  >
    <div
      className="relative rounded-[1rem] px-6 sm:px-10 text-center"
      style={{
        background: 'radial-gradient(120% 90% at 50% 0%, #FFFDF7 0%, #FBF4E4 60%, #F5EBD3 100%)',
        paddingTop: compact ? '1.75rem' : '2.75rem',
        paddingBottom: compact ? '1.75rem' : '2.75rem',
      }}
    >
      {/* inner hairline frame */}
      <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-[0.75rem] border" style={{ borderColor: 'rgba(185,138,47,0.45)' }} aria-hidden="true" />
      <Corner className="top-1 left-1 sm:top-1.5 sm:left-1.5" rotate={0} />
      <Corner className="top-1 right-1 sm:top-1.5 sm:right-1.5" rotate={90} />
      <Corner className="bottom-1 right-1 sm:bottom-1.5 sm:right-1.5" rotate={180} />
      <Corner className="bottom-1 left-1 sm:bottom-1.5 sm:left-1.5" rotate={270} />

      <div className="relative">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 sm:w-12" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
          <span
            className="uppercase"
            style={{ fontFamily: SERIF, color: GOLD, fontWeight: 600, letterSpacing: '0.22em', fontSize: compact ? '0.72rem' : 'clamp(0.72rem,2.8vw,0.85rem)' }}
          >
            ආදරණීය
          </span>
          <span className="h-px w-8 sm:w-12" style={{ background: `linear-gradient(270deg, transparent, ${GOLD})` }} />
        </div>

        {/* Guest name */}
        <h2
          className="mt-3 leading-[1.25] break-words px-1"
          style={{ ...GOLD_TEXT, fontFamily: SCRIPT, fontWeight: 400, fontSize: compact ? '2.3rem' : 'clamp(2.4rem,10vw,3.4rem)' }}
        >
          {displayName(prefix, guest)}
        </h2>

        <div className="mt-2 mb-3">
          <LotusDivider />
        </div>

        <p
          className="mx-auto max-w-[22ch] leading-[1.6]"
          style={{ fontFamily: SERIF, color: INK, fontSize: compact ? '1.05rem' : 'clamp(1.1rem,4.2vw,1.3rem)' }}
        >
          අපගේ විශේෂ දිනය අප සමඟ සැමරීමට ඔබට සාදරයෙන් ආරාධනා කරමු.
        </p>
        <p
          className="mt-3 uppercase"
          style={{ fontFamily: SERIF, color: GOLD_DEEP, fontWeight: 700, letterSpacing: '0.18em', fontSize: compact ? '0.75rem' : 'clamp(0.75rem,2.9vw,0.9rem)' }}
        >
          {WEDDING.dateLong}
        </p>
      </div>
    </div>
  </div>
);
