// ?demo=football: the demo user shared by all the mockups (Meetings_Summary/football-demo/persona.md),
// a kids football coach. The board's notes are what he wrote in each step; the month is November
// from the finance center and "צייר לי שבוע מושלם". The rest comes from data.js.
export * from './data.js?base=1';
import { STEPS as BASE_STEPS, SCENARIOS as BASE_SCENARIOS } from './data.js?base=1';

export const DEMO = 'football';
export const GENDER = 'm';
export const g = (m) => m;

export const USER = { gender: 'm', firstName: 'יואב', fullName: 'יואב רז', business: 'נאמבר וואן' };
// The logo Amit gave (same file as in the landing pages mockup).
export const LOGO = 'assets/user/logo-football.png';
// The sign: what he does and the slogan, in the logo's red.
export const ABOUT = { does: 'אימוני כדורגל אישיים וקבוצות קטנות לשחקני נוער בני 9-13', slogan: 'הופכים כישרון ליכולת', accent: '#b73833' };

// One note per step, in the journey's order.
const NOTES = [
  'אימוני כדורגל לילדים',
  '8 שנים בליגה הלאומית',
  '12 אימונים · 2,700 ₪',
  'שחקני נוער 9-13',
  'יעד 12,000 ₪',
  'נאמבר וואן',
  'הופכים כישרון ליכולת',
  'האימון הראשון עלינו',
  'הדף "השחקן הבא"',
  '3 פוסטים בשבוע',
  'קבוצות ההורים',
  'שיחה עם הורים בביטחון',
  'בוט ב-WhatsApp',
  'רשימה אחת',
  'פגישת מיקוד',
];
export const STEPS = BASE_STEPS.map((s, i) => ({ ...s, note: NOTES[i] }));

// From "העסק במספרים": 67 leads and 12 new clients a month for 12,000 ₪.
export const TARGET = { revenue: 12000, leads: 67, clients: 12 };
// Field 1,300 + FlowBiz 413 + bookkeeping 350 + Canva 55 (ads start with the first clients).
export const COSTS_MONTH = 2118;
const COSTS = 2918; // with ads, 200 ₪ a week

export const SCENARIOS = {
  ...BASE_SCENARIOS,
  sell: {
    ...BASE_SCENARIOS.sell,
    month: { pct: 0.45, revenue: 4960, costs: COSTS, leads: 15, leadsWas: 21, clients: 4, waiting: 0 },
  },
  run: {
    ...BASE_SCENARIOS.run,
    sub: 'המסע הושלם, 2 משפחות בלי מגע: "שומרים קשר" כתום',
    month: { pct: 0.6, revenue: 7300, costs: COSTS, leads: 42, leadsWas: 49, clients: 7, waiting: 2, waitingDays: 14 },
  },
};
export const DESIRED = { label: 'הלוח המלא', current: 15, month: { pct: 1, revenue: 12000, costs: COSTS, leads: 67, leadsWas: 49, clients: 12, waiting: 0 } };

export const FIX = {
  reach: { title: ['רק 15 ', 'פניות', ' החודש'], meta: 'היעד 67 · פוסט בקבוצות ההורים מביא הכי הרבה', cta: 'לפתוח את הפוסטים', done: 'פורסם היום' },
  clients: { title: ['רק ', '4 משפחות', ' החודש'], meta: 'היעד 12 · 3 הורים עוד לא קיבלו שיחה', cta: 'לקבוע שיחות', done: 'נקבעו שיחות' },
  keep: { title: ['2 משפחות ', 'לא שמעו', ' ממך 14 יום'], meta: 'ההודעות כבר מנוסחות', cta: 'לשלוח הודעה', done: 'נשלח היום' },
};

// The same three tasks as in "צייר לי שבוע מושלם".
export const WEEK = {
  new: ['לסיים את "מציאת רעיון"', 'לספר על הרעיון לחבר', 'לרשום 3 משפחות שאולי יתאימו'],
  mid: ['לבחור שם לעסק', 'לשאול 2 הורים על השם', 'לצלם תמונה על המגרש'],
  sell: ['לשתף ב-2 קבוצות הורים', 'להתקשר ל-5 הורים', 'שיחת תרגול'],
  run: ['לחזור להילה', 'רילס ליום חמישי', 'שיחת תרגול'],
};
