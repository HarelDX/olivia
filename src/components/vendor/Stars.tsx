import { Pressable, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { fill, texts } from '@/content/texts';
import { colors } from '@/theme';

/** Personal 1–5 rating. Tap a star to set it. */
export function Stars({ value, onChange, size = 15 }: { value: number; onChange?: (n: number) => void; size?: number }) {
  return (
    <View
      accessibilityRole={onChange ? 'adjustable' : 'image'}
      accessibilityLabel={`${texts.vendorTask.myRating}: ${fill(texts.vendorTask.stars, { n: value })}`}
      accessibilityValue={{ min: 0, max: 5, now: value }}
      accessibilityActions={onChange ? [{ name: 'increment' }, { name: 'decrement' }] : undefined}
      onAccessibilityAction={(e) => {
        if (!onChange) return;
        if (e.nativeEvent.actionName === 'increment') onChange(Math.min(5, value + 1));
        if (e.nativeEvent.actionName === 'decrement') onChange(Math.max(0, value - 1));
      }}
      style={{ flexDirection: 'row', justifyContent: 'center' }}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const star = <Icon name="star" color={colors.taupe} fill={n <= value ? colors.taupe : 'none'} size={size} strokeWidth={1.6} />;
        return onChange ? (
          <Pressable key={n} onPress={() => onChange(n === value ? 0 : n)} hitSlop={4} style={{ paddingVertical: 12, paddingHorizontal: 1 }} importantForAccessibility="no">
            {star}
          </Pressable>
        ) : (
          <View key={n}>{star}</View>
        );
      })}
    </View>
  );
}
