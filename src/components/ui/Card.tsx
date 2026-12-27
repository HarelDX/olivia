import { StyleSheet, View, type ViewProps } from 'react-native';
import { colors, radius, spacing } from '@/theme';

type Props = ViewProps & { tone?: 'white' | 'header' };

/** Rounded card: white by default, warm "header card" tone for title blocks. */
export function Card({ tone = 'white', style, ...rest }: Props) {
  return (
    <View
      {...rest}
      style={[styles.card, { backgroundColor: tone === 'white' ? colors.card : colors.headerCard }, style]}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    padding: spacing.lg,
  },
});
