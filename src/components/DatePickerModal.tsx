import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button } from '@/components/ui';
import { Icon } from '@/components/icons/Icon';
import { hebrewMonths, hebrewWeekdaysShort } from '@/lib/dates';
import { colors, fonts } from '@/theme';

type Props = {
  visible: boolean;
  mode: 'day' | 'month';
  initial: Date | null;
  onClose: () => void;
  onPick: (d: Date) => void;
};

const MONTHS_AHEAD = 24;

/** Simple in-app calendar so the flow behaves the same on iOS, Android and web. */
export function DatePickerModal({ visible, mode, initial, onClose, onPick }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [cursor, setCursor] = useState(() => {
    const d = initial ?? today;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const minMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const maxMonth = new Date(today.getFullYear(), today.getMonth() + MONTHS_AHEAD, 1);
  const canPrev = cursor > minMonth;
  const canNext = cursor < maxMonth;
  const shift = (n: number) => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + n, 1));

  const firstWeekday = cursor.getDay();
  const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  const months = Array.from({ length: MONTHS_AHEAD + 1 }, (_, i) => new Date(today.getFullYear(), today.getMonth() + i, 1));

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="סגירה">
        <Pressable style={styles.sheet} onPress={() => {}}>
          {mode === 'day' ? (
            <>
              <View style={styles.header}>
                <Pressable accessibilityRole="button" accessibilityLabel="החודש הקודם" disabled={!canPrev} onPress={() => shift(-1)} style={[styles.navBtn, !canPrev && { opacity: 0.3 }]}>
                  <Icon name="chevronRight" color={colors.text} />
                </Pressable>
                <AppText style={{ fontFamily: fonts.bold, fontSize: 18 }}>
                  {hebrewMonths[cursor.getMonth()]} {cursor.getFullYear()}
                </AppText>
                <Pressable accessibilityRole="button" accessibilityLabel="החודש הבא" disabled={!canNext} onPress={() => shift(1)} style={[styles.navBtn, !canNext && { opacity: 0.3 }]}>
                  <Icon name="chevronLeft" color={colors.text} />
                </Pressable>
              </View>
              <View style={styles.row}>
                {hebrewWeekdaysShort.map((w) => (
                  <AppText key={w} align="center" color="textSecondary" style={styles.cellText}>
                    {w}
                  </AppText>
                ))}
              </View>
              {Array.from({ length: cells.length / 7 }, (_, r) => (
                <View key={r} style={styles.row}>
                  {cells.slice(r * 7, r * 7 + 7).map((day, i) => {
                    if (!day) return <View key={i} style={styles.cell} />;
                    const date = new Date(cursor.getFullYear(), cursor.getMonth(), day);
                    const past = date < today;
                    const selected = !!initial && date.toDateString() === initial.toDateString();
                    return (
                      <Pressable
                        key={i}
                        accessibilityRole="button"
                        accessibilityLabel={`${day} ב${hebrewMonths[cursor.getMonth()]}`}
                        disabled={past}
                        onPress={() => onPick(date)}
                        style={[styles.cell, selected && styles.selected, past && { opacity: 0.3 }]}
                      >
                        <AppText align="center" color={selected ? 'onPrimary' : 'text'} style={{ fontSize: 16 }}>
                          {day}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </>
          ) : (
            <View style={styles.monthGrid}>
              {months.map((m) => {
                const selected = !!initial && initial.getMonth() === m.getMonth() && initial.getFullYear() === m.getFullYear();
                return (
                  <Pressable
                    key={m.toISOString()}
                    accessibilityRole="button"
                    accessibilityLabel={`${hebrewMonths[m.getMonth()]} ${m.getFullYear()}`}
                    onPress={() => onPick(new Date(m.getFullYear(), m.getMonth(), 15))}
                    style={[styles.monthChip, selected && styles.selected]}
                  >
                    <AppText align="center" color={selected ? 'onPrimary' : 'text'} style={{ fontSize: 15, fontFamily: fonts.semibold }}>
                      {hebrewMonths[m.getMonth()]}
                    </AppText>
                    <AppText align="center" color={selected ? 'onPrimary' : 'textSecondary'} style={{ fontSize: 13 }}>
                      {m.getFullYear()}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          )}
          <Button title="ביטול" variant="link" onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(61,52,46,0.35)', justifyContent: 'center', padding: 20 },
  sheet: { backgroundColor: colors.background, borderRadius: 22, padding: 16, gap: 6, maxWidth: 420, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  navBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row' },
  cell: { flex: 1, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  cellText: { flex: 1, fontSize: 13 },
  selected: { backgroundColor: colors.primary },
  monthGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  monthChip: { width: '30%', minHeight: 56, borderRadius: 14, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
});
