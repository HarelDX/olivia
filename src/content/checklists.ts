/**
 * Checklists as data (brief §8: "seed, not code"). Moves to the `checklist_items` table later.
 * Venue: 8 categories, from the approved storyboard (docs/storyboard/VenueChecklist.dc.html).
 * Photo: 4 checks per vendor type + 3 shared (brief §3, "צלם וצילום – מבנה מאושר").
 */
export type AnswerType = 'yesNo' | 'number' | 'text';

export type ChecklistItem = {
  id: string;
  label: string;
  /** Olivia's tip ("למה זה חשוב"). */
  tip?: string;
  answerType: AnswerType;
  /** Question or unit shown next to the answer field, e.g. "₪ למנה". */
  answerLabel?: string;
  /** Missing answer triggers a gentle warning. */
  critical?: boolean;
};

export type ChecklistCategory = { name: string; items: ChecklistItem[] };

export const venueChecklist: ChecklistCategory[] = 
[
  {
    name: "פרטי האולם",
    items: [
      {
        id: "v0-0",
        label: "תאריך פנוי וקיבולת",
        tip: "שאלי אם התאריך באמת פנוי, וכמה אורחים נכנסים בנוחות.",
        answerType: "yesNo",
        answerLabel: "התאריך פנוי?",
        critical: true
      },
      {
        id: "minimum",
        label: "מינימום התחייבות",
        tip: "כמה מנות חייבים לשלם גם אם מגיעים פחות.",
        answerType: "number",
        answerLabel: "מנות",
        critical: true
      },
      {
        id: "v0-2",
        label: "רישיון עסק וביטוח",
        tip: "מקום בלי רישיון וביטוח יכול לסגור לך את האירוע.",
        answerType: "yesNo"
      },
      {
        id: "v0-3",
        label: "אירועים במקביל",
        tip: "עוד אירוע באותו ערב משפיע על השירות, החניה והרעש.",
        answerType: "yesNo",
        answerLabel: "יש עוד אירוע?"
      }
    ]
  },
  {
    name: "מחירים ותוספות",
    items: [
      {
        id: "pricePerPlate",
        label: "מחיר מנה כולל מע\"מ",
        tip: "הרבה הצעות כתובות בלי מע\"מ, וזה 18% נוספים.",
        answerType: "number",
        answerLabel: "₪ למנה",
        critical: true
      },
      {
        id: "v1-1",
        label: "מחיר ילדים וספקים",
        tip: "כמה עולה מנת ילד, ומנה לצלם ולדי-ג'יי.",
        answerType: "number",
        answerLabel: "₪ למנת ילד"
      },
      {
        id: "v1-2",
        label: "הגברה, תאורה, עיצוב ובר",
        tip: "מה כלול במחיר ומה עולה בנפרד.",
        answerType: "text"
      },
      {
        id: "v1-3",
        label: "עלויות נוספות וטיפים",
        tip: "שעה נוספת, שירות, טיפים לצוות.",
        answerType: "number",
        answerLabel: "₪"
      }
    ]
  },
  {
    name: "אוכל ואלכוהול",
    items: [
      {
        id: "v2-0",
        label: "תפריט וטעימות",
        tip: "מתי עושים טעימות, וכמה אנשים מוזמנים אליהן.",
        answerType: "text"
      },
      {
        id: "v2-1",
        label: "כשרות ומנות מיוחדות",
        tip: "איזו תעודת כשרות, ומנות טבעוניות או ללא גלוטן.",
        answerType: "text"
      },
      {
        id: "v2-2",
        label: "אלכוהול כלול",
        tip: "מה כלול בבר ועד איזו שעה.",
        answerType: "yesNo"
      },
      {
        id: "v2-3",
        label: "הבאת אלכוהול עצמאית",
        tip: "מותר להביא, ויש דמי פתיחת בקבוק?",
        answerType: "yesNo",
        answerLabel: "מותר?"
      }
    ]
  },
  {
    name: "עיצוב וחופה",
    items: [
      {
        id: "v3-0",
        label: "עיצוב בסיסי",
        tip: "מה מקבלים בלי תוספת: מפות, פרחים, תאורה.",
        answerType: "text"
      },
      {
        id: "v3-1",
        label: "מיקום החופה",
        tip: "איפה עומדת החופה ואיך היא נראית בערב.",
        answerType: "text"
      },
      {
        id: "v3-2",
        label: "חלופה למזג אוויר",
        tip: "מה קורה אם יורד גשם או חם מאוד.",
        answerType: "yesNo",
        answerLabel: "יש חלופה?"
      },
      {
        id: "v3-3",
        label: "מעצב חיצוני",
        tip: "מותר להביא מעצב משלכם?",
        answerType: "yesNo",
        answerLabel: "מותר?"
      }
    ]
  },
  {
    name: "אורחים ורזרבות",
    items: [
      {
        id: "v4-0",
        label: "התחייבות סופית",
        tip: "עד מתי מוסרים מספר מנות סופי.",
        answerType: "text"
      },
      {
        id: "v4-1",
        label: "כמות רזרבות ואופן חיוב",
        tip: "כמה מנות רזרבה יש, ומשלמים עליהן רק אם נפתחו?",
        answerType: "number",
        answerLabel: "מנות רזרבה"
      },
      {
        id: "v4-2",
        label: "אישור פתיחת רזרבות",
        tip: "מי מאשר לפתוח רזרבה ביום עצמו.",
        answerType: "text"
      },
      {
        id: "v4-3",
        label: "סידורי הושבה ואישורי הגעה",
        tip: "האולם עוזר בהושבה, ואיך מעבירים לו את הרשימה.",
        answerType: "yesNo",
        answerLabel: "עוזרים בהושבה?"
      }
    ]
  },
  {
    name: "שירותים ונוחות",
    items: [
      {
        id: "v5-0",
        label: "חניה ונגישות",
        tip: "חניה לאורחים ונגישות לכיסא גלגלים.",
        answerType: "yesNo",
        answerLabel: "יש חניה ונגישות?"
      },
      {
        id: "v5-1",
        label: "חדר חתן וכלה",
        tip: "חדר פרטי להתארגנות ולמנוחה.",
        answerType: "yesNo",
        answerLabel: "יש חדר?"
      },
      {
        id: "v5-2",
        label: "מנהל אירוע ומארחות",
        tip: "מי מלווה אתכם ביום עצמו.",
        answerType: "text"
      },
      {
        id: "endTime",
        label: "שעת סיום",
        tip: "עד מתי האירוע וכמה עולה שעה נוספת.",
        answerType: "text",
        answerLabel: "למשל 01:00"
      },
      {
        id: "externalVendors",
        label: "ספקים חיצוניים",
        tip: "מותר להביא צלם ודי-ג'יי משלכם?",
        answerType: "yesNo",
        answerLabel: "מותר?"
      }
    ]
  },
  {
    name: "ביטחון ומצבי חירום",
    items: [
      {
        id: "v6-0",
        label: "מרחב מוגן וקיבולת",
        tip: "כמה אנשים נכנסים למרחב המוגן.",
        answerType: "number",
        answerLabel: "אנשים"
      },
      {
        id: "v6-1",
        label: "מדיניות מצב ביטחוני",
        tip: "מה קורה לאירוע ולכסף במצב חירום.",
        answerType: "text"
      },
      {
        id: "v6-2",
        label: "אפשרות דחייה",
        tip: "אפשר לדחות בלי קנס, ועד מתי?",
        answerType: "yesNo",
        answerLabel: "אפשר לדחות?"
      }
    ]
  },
  {
    name: "חוזה ותשלומים",
    items: [
      {
        id: "deposit",
        label: "מקדמה ומועדי תשלום",
        tip: "כמה משלמים ומתי. אוליביה תכניס את זה ליומן.",
        answerType: "number",
        answerLabel: "₪ מקדמה",
        critical: true
      },
      {
        id: "v7-1",
        label: "ביטול ושינוי תאריך",
        tip: "כמה מהמקדמה חוזר אם מבטלים או משנים.",
        answerType: "text",
        critical: true
      },
      {
        id: "v7-2",
        label: "התייקרויות",
        tip: "האם המחיר יכול לעלות עד החתונה.",
        answerType: "yesNo",
        answerLabel: "המחיר יכול לעלות?"
      },
      {
        id: "v7-3",
        label: "הבטחות כתובות בחוזה",
        tip: "כל מה שהבטיחו בעל פה צריך להיות כתוב.",
        answerType: "yesNo",
        answerLabel: "הכל כתוב?"
      }
    ]
  }
];

export type PhotoVendorType = 'photographer' | 'video' | 'social' | 'attraction';

export const photoTypeLabels: Record<PhotoVendorType, string> = {
  photographer: 'צלם',
  video: 'וידאו',
  social: 'סושיאל',
  attraction: 'אטרקציות',
};

export const photoChecklist: Record<PhotoVendorType, ChecklistItem[]> = {
  photographer: [
    { id: 'p-full', label: 'לראות חתונה מלאה', answerType: 'yesNo', answerLabel: 'ראיתי חתונה מלאה?' },
    { id: 'p-who', label: 'מי בדיוק מגיע וכמה שעות', answerType: 'text' },
    { id: 'p-album', label: 'אלבום וקבצים מקוריים', answerType: 'yesNo', answerLabel: 'כלול?' },
    { id: 'p-when', label: 'מתי מקבלים את התמונות', answerType: 'text' },
  ],
  video: [
    { id: 'v-film', label: 'סרט מלא או קליפ', answerType: 'text' },
    { id: 'v-drone', label: 'רחפן', answerType: 'yesNo', answerLabel: 'כלול?' },
    { id: 'v-when', label: 'מתי מקבלים את הסרט', answerType: 'text' },
    { id: 'v-team', label: 'עובד יחד עם הצלם?', answerType: 'yesNo' },
  ],
  social: [
    { id: 's-count', label: 'כמה סרטונים ומתי (באותו לילה?)', answerType: 'text' },
    { id: 's-consent', label: 'מעלה לרשת שלו רק באישורך', answerType: 'yesNo' },
    { id: 's-noblock', label: 'לא מפריע לצלם הראשי', answerType: 'yesNo' },
    { id: 's-incl', label: 'מה כלול במחיר', answerType: 'text' },
  ],
  attraction: [
    { id: 'a-which', label: 'איזו (מגנטים / 360 / מראה)', answerType: 'text' },
    { id: 'a-hours', label: 'כמה שעות ותמונות', answerType: 'text' },
    { id: 'a-venue', label: 'האולם מאשר? (מקום וחשמל)', answerType: 'yesNo' },
    { id: 'a-incl', label: 'מה כלול במחיר', answerType: 'text' },
  ],
};

export const photoSharedChecklist: ChecklistItem[] = [
  { id: 'sh-extra', label: 'שעה נוספת ונסיעות', answerType: 'text' },
  { id: 'sh-cancel', label: 'ביטול ומקדמה', answerType: 'text', critical: true },
  { id: 'sh-meal', label: 'ארוחה לצוות', answerType: 'yesNo' },
];

export function photoItemsFor(type: PhotoVendorType) {
  return [...photoChecklist[type], ...photoSharedChecklist];
}
