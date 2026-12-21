import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import type { ChecklistItem } from '@/content/checklists';
import { texts } from '@/content/texts';
import { num } from '@/lib/money';
import type { Answer } from '@/store/mockData';
import { colors, fonts } from '@/theme';
import { isItemDone } from './checklistLogic';

const t = texts.vendorTask;

type Props = {
  item: ChecklistItem;
  answer: Answer | undefined;
  open: boolean;
  onToggleOpen: () => void;
  onChange: (patch: Answer) => void;
  last?: boolean;
};

function summary(item: ChecklistItem, a: Answer | undefined) {
  if (!a) return '';
  const ans = a.answer ?? '';
  const main = ans === '' ? '' : item.answerType === 'number' ? `${num(Number(ans))} ${item.answerLabel ?? ''}`.trim() : ans;
  return [main, a.note].filter(Boolean).join(' · ');
}

/** One check: ✓ circle · label + answer · "i". Tapping opens Olivia's tip and the answer field. */
export function ChecklistItemRow({ item, answer, open, onToggleOpen, onChange, last }: Props) {
  const done = isItemDone(item, answer);
  const sum = summary(item, answer);
  const ans = answer?.answer ?? '';

  return (
    <View style={{ borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.divider, paddingVertical: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: done }}
          accessibilityLabel={item.label}
          onPress={() => onChange({ done: !done })}
          style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginStart: -7 }}
        >
          <View style={[styles.circle, done ? styles.circleOn : styles.circleOff]}>
            {done && <Icon name="check" color={colors.onPrimary} size={16} strokeWidth={2.6} />}
          </View>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={onToggleOpen} style={{ flex: 1, minHeight: 44, justifyContent: 'center' }}>
          <AppText style={{ fontFamily: fonts.semibold, fontSize: 15 }}>
            {item.label}
            {item.critical ? <AppText color="accentText" style={{ fontSize: 13 }}> *</AppText> : null}
          </AppText>
          <AppText color={sum ? 'accentText' : 'textSecondary'} style={{ fontSize: 13 }}>
            {sum || t.tapToAnswer}
          </AppText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.whyImportant}
          onPress={onToggleOpen}
          style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
        >
          <View style={styles.info}>
            <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 13, lineHeight: 15 }}>i</AppText>
          </View>
        </Pressable>
      </View>

      {open && (
        <View style={{ backgroundColor: colors.inputBackground, borderRadius: 14, padding: 12, gap: 10, marginBottom: 6 }}>
          {item.tip ? <AppText style={{ fontSize: 14, lineHeight: 20 }}>💡 {item.tip}</AppText> : null}
          {item.answerType === 'yesNo' && (
            <View style={{ gap: 6 }}>
              {item.answerLabel ? <AppText color="accentText" style={{ fontSize: 14, fontFamily: fonts.semibold }}>{item.answerLabel}</AppText> : null}
              <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 6 }}>
                {[t.yes, t.no, t.check].map((o) => {
                  const on = ans === o;
                  return (
                    <Pressable
                      key={o}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: on }}
                      onPress={() => onChange({ answer: on ? '' : o, done: undefined })}
                      style={[styles.pill, on ? styles.pillOn : styles.pillOff]}
                    >
                      <AppText align="center" color={on ? 'onPrimary' : 'text'} style={{ fontFamily: fonts.bold, fontSize: 15 }}>{o}</AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}
          {item.answerType === 'number' && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <TextInput
                accessibilityLabel={item.label}
                value={ans}
                onChangeText={(v) => onChange({ answer: v.replace(/[^\d]/g, ''), done: undefined })}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
                style={[styles.input, { width: 120, fontFamily: fonts.bold }]}
              />
              {item.answerLabel ? <AppText color="accentText" style={{ fontSize: 15 }}>{item.answerLabel}</AppText> : null}
            </View>
          )}
          <TextInput
            accessibilityLabel={item.answerType === 'text' ? item.label : 'הערה'}
            value={answer?.note ?? ''}
            onChangeText={(v) => onChange({ note: v, done: undefined })}
            placeholder={item.answerType === 'text' ? item.answerLabel ?? t.textPlaceholder : t.notePlaceholder}
            placeholderTextColor={colors.textSecondary}
            style={styles.input}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  circleOn: { backgroundColor: colors.primary },
  circleOff: { borderWidth: 1.8, borderColor: colors.taupe, backgroundColor: colors.card },
  info: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: colors.taupe, alignItems: 'center', justifyContent: 'center' },
  pill: { flex: 1, minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: colors.primary },
  pillOff: { borderWidth: 1, borderColor: colors.inputBorder, backgroundColor: colors.card },
  input: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 12,
    backgroundColor: colors.card,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.text,
    textAlign: 'right',
    outlineColor: colors.primary,
  },
});
