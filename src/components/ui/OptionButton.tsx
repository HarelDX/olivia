import { Pressable, StyleSheet } from 'react-native';
import { colors, fonts } from '@/theme';
import { AppText } from './AppText';

type Props = { label: string; selected: boolean; onPress: () => void; multi?: boolean; compact?: boolean };

/** Answer option as in "בואי נכיר": white card, beige with a brown border when selected. */
export function OptionButton({ label, selected, onPress, multi, compact }: Props) {
  return (
    <Pressable
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={multi ? { checked: selected } : { selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        compact && styles.compact,
        selected && styles.selected,
        pressed && { opacity: 0.85 },
      ]}
    >
      <AppText style={{ fontSize: compact ? 15 : 17, fontFamily: selected ? fonts.bold : fonts.regular }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.card,
  },
  compact: { minHeight: 44, paddingHorizontal: 14, borderRadius: 14 },
  selected: { borderWidth: 1.5, borderColor: colors.primary, backgroundColor: colors.beige },
});
