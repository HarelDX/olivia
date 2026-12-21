import type { ComponentType } from 'react';
import { StyleSheet, View, type ColorValue } from 'react-native';
import { colors, radius } from '@/theme';

type Props = {
  Icon: ComponentType<{ color: ColorValue }>;
  color: ColorValue;
  focused: boolean;
};

/** Tab icon with a soft beige pill behind it when the tab is active. */
export function TabIcon({ Icon, color, focused }: Props) {
  return (
    <View style={[styles.pill, focused && styles.active]}>
      <Icon color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    width: 56,
    height: 32,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: { backgroundColor: colors.beige },
});
