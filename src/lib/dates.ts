export const hebrewMonths = [
  'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
  'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר',
];
export const hebrewMonthsShort = ['ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני', 'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳'];
export const hebrewWeekdaysShort = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];

export function formatDate(d: Date) {
  return `${d.getDate()} ב${hebrewMonths[d.getMonth()]} ${d.getFullYear()}`;
}
export function formatMonth(d: Date) {
  return `${hebrewMonths[d.getMonth()]} ${d.getFullYear()}`;
}
/** "יום ג׳" */
export function weekdayLabel(d: Date) {
  return `יום ${hebrewWeekdaysShort[d.getDay()]}`;
}

/** 15.06.2027 */
export function formatShortDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}
