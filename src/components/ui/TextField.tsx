import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { colors, fonts } from '@/theme';
import { AppText } from './AppText';

type Props = TextInputProps & { label: string; hideLabel?: boolean; large?: boolean };

export function TextField({ label, hideLabel, large, style, ...rest }: Props) {
  return (
    <View style={{ gap: 6 }}>
      {!hideLabel && (
        <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }} nativeID={`lbl-${label}`}>
          {label}
        </AppText>
      )}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, large && styles.large, style]}
        {...rest}
      />
    </View>
  );
}

export const inputStyles = StyleSheet.create({
  box: {
    minHeight: 46,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 14,
    backgroundColor: colors.inputBackground,
  },
});

const styles = StyleSheet.create({
  input: {
    ...inputStyles.box,
    paddingVertical: 11,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
    textAlign: 'right',
    writingDirection: 'rtl',
    outlineColor: colors.primary,
  },
  large: { fontSize: 18, paddingVertical: 16, paddingHorizontal: 18, borderRadius: 16, backgroundColor: colors.card },
});
