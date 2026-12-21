import { Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { colors, fonts, minTouchSize, radius } from '@/theme';
import { AppText } from './AppText';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  title: string;
  variant?: 'primary' | 'secondary' | 'link';
  size?: 'large' | 'medium';
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, variant = 'primary', size = 'large', style, disabled, ...rest }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        size === 'medium' && styles.medium,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        pressed && { opacity: 0.85 },
        disabled && { opacity: 0.45 },
        style,
      ]}
      {...rest}
    >
      <AppText
        align="center"
        color={variant === 'primary' ? 'onPrimary' : variant === 'link' ? 'accentText' : 'text'}
        style={{
          fontFamily: variant === 'link' ? fonts.semibold : fonts.bold,
          fontSize: size === 'large' && variant !== 'link' ? 18 : 16,
        }}
      >
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: minTouchSize,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  medium: { minHeight: 48, borderRadius: 14 },
  primary: { minHeight: 56, borderRadius: radius.button, backgroundColor: colors.primary },
  secondary: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.card,
  },
});
