// Single source of truth for the wedding details, the guest-name logic and the WhatsApp message.
// The admin link generator and every section of the site read from here.

export const GROOM_NAME = 'කසුන්';
export const BRIDE_NAME = 'නිසංසලා';
export const GROOM_PARENTS = 'ජයසිංහ මහතා සහ මහත්මිය';
export const BRIDE_PARENTS = 'ගුණවර්ධන මහතා සහ මහත්මිය';

export const WEDDING = {
  /** Poruwa ceremony time, used by the countdown. */
  date: new Date('2027-01-18T10:45:00+05:30'),
  year: '2027',
  month: 'ජනවාරි',
  day: '18',
  weekday: 'සඳුදා',
  dateLong: '2027 ජනවාරි 18 සඳුදා',
  dateDots: '18 . 01 . 2027',
  dateSlash: '18/01/2027',
  hours: 'පෙ.ව. 8.30 සිට ප.ව. 4.00 දක්වා',
  poruwa: 'පෙ.ව. 10.45',
  hall: 'ගජරාජ ශාලාව',
  hotel: 'හස්ති උයන හෝටලය',
  address: 'මහනුවර පාර, පින්නවල',
  town: 'පින්නවල',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pinnawala',
};

// ---------------------------------------------------------------------------
// Guest prefixes
// ---------------------------------------------------------------------------

export type PrefixKey = 'mr' | 'mrs' | 'miss' | 'mrmrs' | 'family' | 'dear';

export const PREFIXES: Record<PrefixKey, { label: string; display: (name: string) => string }> = {
  mr:     { label: 'මහතා (Mr.)',        display: n => `${n} මහතා` },
  mrs:    { label: 'මහත්මිය (Mrs.)',    display: n => `${n} මහත්මිය` },
  miss:   { label: 'මෙනවිය (Miss)',     display: n => `${n} මෙනවිය` },
  mrmrs:  { label: 'මහතා සහ මහත්මිය (Mr. & Mrs.)', display: n => `${n} මහතා සහ මහත්මිය` },
  family: { label: 'පවුලේ සැම (Family)', display: n => `${n} සහ පවුලේ සැම` },
  // "Dear" is a message style, not a title: the greeting already starts with "Dear",
  // so the display name is just the name and "Dear Dear …" can never happen.
  dear:   { label: 'ආදරණීය (Dear)',     display: n => n },
};

export const PREFIX_ORDER: PrefixKey[] = ['mr', 'mrs', 'miss', 'mrmrs', 'family', 'dear'];

// Older links carried the English prefix text; keep them working.
const LEGACY: Record<string, PrefixKey> = {
  'Mr.': 'mr', 'Mrs.': 'mrs', 'Miss': 'miss', 'Mr. & Mrs.': 'mrmrs', 'Family': 'family', 'Dear': 'dear',
};

export const toPrefixKey = (value: string | null | undefined): PrefixKey | null => {
  if (!value) return null;
  if (value in PREFIXES) return value as PrefixKey;
  return LEGACY[value] ?? null;
};

/** "Mr. Sanjaya", "Sanjaya and Family", "Mr. & Mrs. Perera", "Sanjaya" (Dear) */
export const displayName = (key: PrefixKey, name: string) => PREFIXES[key].display(name.trim());

/** Sentence shown on the website. */
export const inviteSentence = (key: PrefixKey, name: string) =>
  `අපගේ විශේෂ දිනය අප සමඟ සැමරීමට ${displayName(key, name)} හට සාදරයෙන් ආරාධනා කරමු.`;

/** First line of the WhatsApp message. "Dear" is added here only, never in the display name. */
export const greeting = (key: PrefixKey, name: string) => `ආදරණීය ${displayName(key, name)} ❤️`;

export const buildMessage = (key: PrefixKey, name: string, link: string) => `${greeting(key, name)}

අප දෙදෙනා එක්ව නව ජීවන ගමනක් ආරම්භ කරන, අපගේ ජීවිතයේ විශේෂිතම දිනය සැමරීමට ප්‍රීතිමත් හදවත්වලින් යුතුව ඔබට සාදරයෙන් ආරාධනා කරමු.

අපගේ විවාහ ආරාධනා පත්‍රය සහ සියලු විස්තර පහත සබැඳිය හරහා නරඹන්න 🌐:

${link}

ඔබගේ පැමිණීම අපට ඉමහත් සතුටක් වන අතර, මෙම සුන්දර මොහොත ඔබ සමඟ සැමරීමට ලැබීම අපට මහත් ගෞරවයකි.

ආදරයෙන්,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

// ---------------------------------------------------------------------------
// Reserved seats + links
// ---------------------------------------------------------------------------

export const MAX_SEATS = 20;

/** Reserved seat count from the URL; null when absent or invalid. */
export const parseSeats = (value: string | null): number | null => {
  const n = parseInt(value ?? '', 10);
  return Number.isFinite(n) && n >= 1 && n <= MAX_SEATS ? n : null;
};

/**
 * {baseURL}/{guestName}?prefix=mr&seats=2
 * The name is URL-encoded so spaces, "&", "/", "?" and non-Latin letters are safe.
 * "Dear" is the default, so it is left out of the URL.
 */
export const buildLink = (origin: string, key: PrefixKey, name: string, seats?: number | null) => {
  const url = new URL(`/${encodeURIComponent(name.trim())}`, origin);
  if (key !== 'dear') url.searchParams.set('prefix', key);
  if (seats) url.searchParams.set('seats', String(seats));
  return url.toString();
};
