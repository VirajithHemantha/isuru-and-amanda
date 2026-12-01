// Single source of truth for the wedding details, the guest-name logic and the WhatsApp message.
// The admin link generator and every section of the site read from here.

export const GROOM_NAME = 'Isuru';
export const BRIDE_NAME = 'Amanda';
export const GROOM_PARENTS = 'Mr. & Mrs. Wathukarage';
export const BRIDE_PARENTS = 'Mr. & Mrs. Wijesiri';

export const WEDDING = {
  /** Poruwa ceremony time, used by the countdown. */
  date: new Date('2027-01-18T10:45:00+05:30'),
  year: '2027',
  month: 'January',
  day: '18',
  weekday: 'Monday',
  dateLong: 'Monday, 18 January 2027',
  dateDots: '18 . 01 . 2027',
  dateSlash: '18/01/2027',
  hours: 'From 8.30 AM to 4.00 PM',
  poruwa: '10.45 AM',
  hall: 'Red Hall',
  hotel: 'Hotel Grand Guardian',
  address: 'Ratnapura Road, Kuruwita',
  mapUrl: 'https://maps.app.goo.gl/iwrGeZ5XyPp8dzVZ8',
};

export const CONTACTS = [
  { name: BRIDE_NAME, phone: '077 3026889', tel: '+94773026889' },
  { name: GROOM_NAME, phone: '076 1190672', tel: '+94761190672' },
];

// ---------------------------------------------------------------------------
// Guest prefixes
// ---------------------------------------------------------------------------

export type PrefixKey = 'mr' | 'mrs' | 'miss' | 'mrmrs' | 'family' | 'dear';

export const PREFIXES: Record<PrefixKey, { label: string; display: (name: string) => string }> = {
  mr:     { label: 'Mr.',        display: n => `Mr. ${n}` },
  mrs:    { label: 'Mrs.',       display: n => `Mrs. ${n}` },
  miss:   { label: 'Miss',       display: n => `Miss ${n}` },
  mrmrs:  { label: 'Mr. & Mrs.', display: n => `Mr. & Mrs. ${n}` },
  family: { label: 'Family',     display: n => `${n} and Family` },
  // "Dear" is a message style, not a title: the greeting already starts with "Dear",
  // so the display name is just the name and "Dear Dear …" can never happen.
  dear:   { label: 'Dear',       display: n => n },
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
  `We cordially invite ${displayName(key, name)} to celebrate our special day with us.`;

/** First line of the WhatsApp message. "Dear" is added here only, never in the display name. */
export const greeting = (key: PrefixKey, name: string) => `Dear ${displayName(key, name)} ❤️`;

export const buildMessage = (key: PrefixKey, name: string, link: string) => `${greeting(key, name)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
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
