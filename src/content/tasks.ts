/**
 * Task catalog (docs/brief.md). Stage 1 is final (Daniel, 20.12); later stages are still a draft.
 * Kept as data so it can move to the database seed as-is.
 */
export type TaskKind = 'guests' | 'venue' | 'photo' | 'dj' | 'generic';

export type Task = {
  id: string;
  title: string;
  /** Short line under the title in the task list. */
  subtitle?: string;
  kind: TaskKind;
  /** "למה עכשיו" — approved text. */
  why?: string;
  /** "שימי לב" — approved checklist of things to watch. */
  attention?: string[];
};

export type Stage = {
  id: string;
  title: string;
  range?: string;
  draft: boolean;
  tasks: Task[];
};

export const stages: Stage[] = [
  {
    id: 's1',
    title: 'רגע אחרי האירוסין',
    range: '12–9 חודשים לפני',
    draft: false,
    tasks: [
      { id: 'guests', title: '1. רשימת מוזמנים ראשונית', subtitle: 'קודם כל, כדי לדעת כמה מוזמנים יש', kind: 'guests' },
      {
        id: 'venue',
        title: '2. סגירת אולם',
        subtitle: 'האולם קובע את התאריך',
        kind: 'venue',
        why: 'צריך את מספר המוזמנים כדי לקבל מחיר אמיתי. האולם קובע את התאריך, ואת כל שאר הספקים סוגרים לפי התאריך והמקום.',
        attention: ['מחיר למנה כולל מע"מ ומה כלול', 'מינימום מנות', 'שעת סיום ושעה נוספת', 'ביטול/דחייה', 'ספקים חיצוניים מותרים?', 'כשרות, חניה, נגישות', 'גשם בגן', 'כמה אירועים באותו ערב', 'מי מלווה ביום', 'מתי טעימות'],
      },
      {
        id: 'photo',
        title: '3. צלם וצלם וידאו',
        subtitle: 'צלמים טובים נסגרים 9–12 חודשים מראש',
        kind: 'photo',
        why: 'צלמים טובים נסגרים 9–12 חודשים מראש, וסוגרים אחרי שיש תאריך ומקום.',
        attention: ['לראות חתונה מלאה ולא רק קטעים נבחרים', 'כמה צלמים ושעות', 'מה כלול (וידאו, מגנטים, אלבום, רחפן, טרום)', 'מי בדיוק יגיע לצלם', 'זמן קבלת תמונות וסרט', 'קבצים מקוריים', 'שעה נוספת ונסיעות', 'צלם מחליף אם קורה משהו', 'ביטול ומקדמה', 'ארוחה לצוות'],
      },
      {
        id: 'dj',
        title: '4. די-ג׳יי',
        subtitle: 'סוגרים אחרי האולם',
        kind: 'dj',
        why: 'סוגרים אחרי האולם, כי לכל אולם יש כללים משלו (ציוד, הגבלת רעש, לפעמים די-ג׳יי של המקום).',
        attention: ['מי בדיוק ינגן ביום', 'מה כלול (הגברה, תאורה, מסכים, עשן)', 'שעות ושעה נוספת', 'כללי האולם', 'מוזיקה לחופה ולכניסה', 'רשימת שירים ורשימת "לא לנגן"', 'ציוד גיבוי', 'ביטול ומקדמה'],
      },
    ],
  },
  {
    id: 's2',
    title: '9–6 חודשים לפני',
    draft: true,
    tasks: [
      { id: 's2-dress', title: 'לסגור שמלת כלה (מדידות לוקחות זמן)', kind: 'generic' },
      { id: 's2-makeup', title: 'לסגור איפור ושיער ולקבוע ניסיון', kind: 'generic' },
      { id: 's2-design', title: 'עיצוב ופרחים', kind: 'generic' },
      { id: 's2-suit', title: 'חליפה לחתן', kind: 'generic' },
      { id: 's2-rings', title: 'לבחור טבעות', kind: 'generic' },
      { id: 's2-pre', title: 'צילומי טרום (אם רוצים)', kind: 'generic' },
    ],
  },
  {
    id: 's3',
    title: '6–3 חודשים לפני',
    draft: true,
    tasks: [
      { id: 's3-invites', title: 'הזמנות: עיצוב והדפסה / הזמנה דיגיטלית', kind: 'generic' },
      { id: 's3-kallah', title: 'הדרכת כלות', kind: 'generic' },
      { id: 's3-rabbinate', title: 'לפתוח תיק נישואין ברבנות (חובה לפחות 45 יום לפני)', kind: 'generic' },
      { id: 's3-bachelorette', title: 'מסיבת רווקות', kind: 'generic' },
      { id: 's3-honeymoon', title: 'ירח דבש: לתכנן ולהזמין', kind: 'generic' },
    ],
  },
  {
    id: 's4',
    title: '3–1 חודשים לפני',
    draft: true,
    tasks: [
      { id: 's4-send', title: 'לשלוח הזמנות', kind: 'generic' },
      { id: 's4-rsvp', title: 'אישורי הגעה', kind: 'generic' },
      { id: 's4-fittings', title: 'מדידות שמלה אחרונות', kind: 'generic' },
      { id: 's4-songs', title: 'לבחור שירים לחופה ולכניסה', kind: 'generic' },
      { id: 's4-transport', title: 'לסגור הסעות ולינה למי שצריך', kind: 'generic' },
    ],
  },
  {
    id: 's5',
    title: 'החודש האחרון',
    draft: true,
    tasks: [
      { id: 's5-seating', title: 'סידורי הושבה', kind: 'generic' },
      { id: 's5-final', title: 'מספר מנות סופי לאולם', kind: 'generic' },
      { id: 's5-brief', title: 'תדריך ולו"ז לכל הספקים', kind: 'generic' },
      { id: 's5-mikveh', title: 'טבילה במקווה', kind: 'generic' },
      { id: 's5-envelopes', title: 'להכין מעטפות תשלום לספקים', kind: 'generic' },
      { id: 's5-kit', title: 'תיק חירום ליום החתונה', kind: 'generic' },
    ],
  },
  {
    id: 's6',
    title: 'יום החתונה',
    draft: true,
    tasks: [{ id: 's6-day', title: 'לו"ז היום, אנשי קשר, תיק חירום', kind: 'generic' }],
  },
  {
    id: 's7',
    title: 'אחרי החתונה (30 הימים)',
    draft: true,
    tasks: [
      { id: 's7-payments', title: 'לסגור תשלומים אחרונים', kind: 'generic' },
      { id: 's7-photos', title: 'לאסוף תמונות וסרט', kind: 'generic' },
      { id: 's7-thanks', title: 'לשלוח תודות', kind: 'generic' },
      { id: 's7-export', title: 'לשמור את כל מה שבאוליביה לפני שהחשבון נסגר', kind: 'generic' },
    ],
  },
];

export const allTasks = stages.flatMap((s) => s.tasks);
export const findTask = (id: string) => allTasks.find((t) => t.id === id);
