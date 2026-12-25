export function shekel(n: number) {
  return `${Math.round(n).toLocaleString('he-IL')} ₪`;
}
export function num(n: number) {
  return Math.round(n).toLocaleString('he-IL');
}
