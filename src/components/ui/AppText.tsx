import { Text, type TextProps } from 'react-native';
import { colors, textVariants, type ColorName, type TextVariant } from '@/theme';

type Props = TextProps & {
  variant?: TextVariant;
  color?: ColorName;
  align?: 'auto' | 'center' | 'left' | 'right';
};

/** All app text goes through here: Assistant font, warm text colors, RTL-aware alignment. */
export function AppText({ variant = 'body', color = 'text', align = 'auto', style, ...rest }: Props) {
  return (
    <Text
      {...rest}
      style={[
        textVariants[variant],
        { color: colors[color], textAlign: align, writingDirection: 'rtl' },
        style,
      ]}
    />
  );
}
