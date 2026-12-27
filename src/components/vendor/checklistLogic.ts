import type { ChecklistItem } from '@/content/checklists';
import type { Answer } from '@/store/mockData';

/** Answering marks a check ✓ automatically; "לבדוק" keeps it open. A manual toggle wins. */
export function isItemDone(item: ChecklistItem, a: Answer | undefined) {
  if (a?.done !== undefined) return a.done;
  if (!a) return false;
  if (item.answerType === 'text') return !!(a.note?.trim() || a.answer?.trim());
  return !!a.answer && a.answer !== 'לבדוק';
}

export function countDone(items: ChecklistItem[], answers: Record<string, Answer> | undefined) {
  return items.filter((it) => isItemDone(it, answers?.[it.id])).length;
}
