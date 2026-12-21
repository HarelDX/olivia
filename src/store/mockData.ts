/** Sample data for the mockup stage. Replaced by Supabase later. */
export type GuestSide = 'צד הכלה' | 'צד החתן' | 'חברים';
export type GuestPriority = 'must' | 'ifRoom';

export type Guest = {
  id: string;
  name: string;
  phone: string;
  partySize: number;
  partyLabel: string;
  side: GuestSide;
  priority: GuestPriority;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: Date;
  timeLabel: string;
};

export const sampleGuests: Guest[] = [
  { id: 'g1', name: 'משפחת לוי', phone: '052-1234567', partySize: 4, partyLabel: '4 אנשים', side: 'צד הכלה', priority: 'must' },
  { id: 'g2', name: 'נועה ודני כהן', phone: '054-7654321', partySize: 2, partyLabel: 'זוג', side: 'צד החתן', priority: 'must' },
  { id: 'g3', name: 'יעל מזרחי', phone: '050-1112233', partySize: 1, partyLabel: 'יחידה', side: 'חברים', priority: 'ifRoom' },
];

function nextWeekday(weekday: number, hour: number) {
  const d = new Date();
  d.setHours(hour, 0, 0, 0);
  d.setDate(d.getDate() + ((weekday - d.getDay() + 7) % 7 || 7));
  return d;
}

export const sampleEvents: CalendarEvent[] = [
  { id: 'e1', title: 'פגישה באולם', date: nextWeekday(2, 18), timeLabel: '18:00' },
  { id: 'e2', title: 'תשלום מקדמה לצלם', date: nextWeekday(0, 10), timeLabel: '10:00' },
];

// ---- Vendors (mockup sample data, labelled "לדוגמה") ----

export type VendorTaskId = 'venue' | 'photo';
export type VendorType = 'venue' | 'photographer' | 'video' | 'social' | 'attraction';

export type Vendor = {
  id: string;
  taskId: VendorTaskId;
  type: VendorType;
  name: string;
  /** Venue: event date offered. */
  date?: Date;
  guests?: number;
  /** Venue: ₪ per plate as quoted (the checklist answer overrides it). */
  pricePerPlate?: number;
  /** Total estimate / quote in ₪. */
  price?: number;
  includes?: string;
  status: string;
  rating: number;
};

export type Answer = { answer?: string; note?: string; done?: boolean };
export type Answers = Record<string, Record<string, Answer>>;

export type Payment = {
  id: string;
  taskId: VendorTaskId;
  label: string;
  amount: number;
  date: Date | null;
  paid: boolean;
};

export type ContractFinding = { ok: boolean; title: string; detail: string };

export const sampleVendors: Vendor[] = [
  { id: 'va', taskId: 'venue', type: 'venue', name: "אולם לדוגמה א'", date: new Date(2027, 5, 15), guests: 300, pricePerPlate: 350, price: 120000, status: 'לאחר פגישה', rating: 4 },
  { id: 'vb', taskId: 'venue', type: 'venue', name: "גן אירועים לדוגמה ב'", date: new Date(2027, 5, 22), guests: 300, pricePerPlate: 390, price: 129000, status: 'פגישה ביום ג׳', rating: 3 },
  { id: 'pa', taskId: 'photo', type: 'photographer', name: 'צלם לדוגמה', includes: '2 צלמים · אלבום · קבצים מקוריים', price: 12000, status: 'נפגשנו', rating: 4 },
  { id: 'pb', taskId: 'photo', type: 'video', name: 'צלם וידאו לדוגמה', includes: 'סרט מלא + קליפ · רחפן', price: 9000, status: 'בבדיקה', rating: 0 },
  { id: 'pc', taskId: 'photo', type: 'social', name: 'צלמת סושיאל לדוגמה', includes: '10 סרטונים באותו לילה', price: 3500, status: 'בבדיקה', rating: 0 },
];

export const sampleAnswers: Answers = {
  va: {
    'v0-0': { answer: 'כן' },
    minimum: { answer: '250' },
    pricePerPlate: { answer: '350' },
    'v1-1': { answer: '180' },
    'v1-2': { note: 'בלי בר, בר מורחב בתוספת' },
    endTime: { note: '01:00' },
    externalVendors: { answer: 'כן' },
  },
  vb: {
    pricePerPlate: { answer: '390' },
    minimum: { answer: '280' },
    endTime: { note: '00:00' },
    externalVendors: { answer: 'לא' },
  },
  pa: { 'p-full': { answer: 'כן' }, 'p-who': { note: '2 צלמים, 8 שעות' } },
};

/** What "סרקי את החוזה" returns in the mockup (no real scan yet). */
export const sampleContractFindings: Record<VendorTaskId, (vendorName: string) => ContractFinding[]> = {
  venue: () => [
    { ok: true, title: 'מקדמה ומועדי תשלום', detail: '3 תשלומים, נכנסו ליומן ולתקציב' },
    { ok: false, title: 'מחיר למנה לא תואם', detail: 'בחוזה 370 ₪, בהצעה היה 350 ₪' },
    { ok: false, title: 'ביטול ושינוי תאריך', detail: 'לא מופיע בחוזה. בקשי שיוסיפו' },
    { ok: true, title: 'שעת סיום', detail: '01:00, שעה נוספת 2,500 ₪' },
  ],
  photo: () => [
    { ok: true, title: 'מקדמה ומועדי תשלום', detail: '2 תשלומים, נכנסו ליומן ולתקציב' },
    { ok: false, title: 'קבצים מקוריים', detail: 'לא מופיע בחוזה. בקשי שיוסיפו' },
    { ok: true, title: 'ביטול ומקדמה', detail: 'מופיע בחוזה' },
  ],
};

/** Payment plan created by "סגרנו!" in the mockup. */
export function samplePaymentPlan(taskId: VendorTaskId, total: number, wedding: Date | null): Omit<Payment, 'id'>[] {
  const now = new Date();
  const inMonths = (m: number) => new Date(now.getFullYear(), now.getMonth() + m, 15);
  const deposit = Math.round(total * 0.17 / 100) * 100;
  const second = Math.round(total * 0.33 / 100) * 100;
  return [
    { taskId, label: 'מקדמה', amount: deposit, date: now, paid: true },
    { taskId, label: 'תשלום שני', amount: second, date: inMonths(3), paid: false },
    { taskId, label: 'יתרה', amount: total - deposit - second, date: wedding, paid: false },
  ];
}
