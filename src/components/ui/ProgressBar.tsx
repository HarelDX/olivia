import { View } from 'react-native';
import { colors } from '@/theme';

export function ProgressBar({ value, height = 8, color = colors.taupe }: { value: number; height?: number; color?: string }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      style={{ height, backgroundColor: colors.track, borderRadius: height / 2, flexDirection: 'row' }}
    >
      <View style={{ width: `${pct}%`, height, backgroundColor: color, borderRadius: height / 2 }} />
    </View>
  );
}
