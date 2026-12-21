import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

/** Thin-line icons (stroke 1.6) to match the storyboard's light outline style. */
type IconProps = { color: ColorValue; size?: number };

const stroke = (color: ColorValue) => ({
  stroke: color,
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  fill: 'none',
});

export function HomeIcon({ color, size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M3.5 10.5 12 3.5l8.5 7" {...stroke(color)} />
      <Path d="M5.5 9v11h13V9" {...stroke(color)} />
      <Path d="M10 20v-5.5h4V20" {...stroke(color)} />
    </Svg>
  );
}

export function PlanIcon({ color, size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x="3.5" y="5" width="17" height="15.5" rx="3" {...stroke(color)} />
      <Path d="M8 3v4M16 3v4M3.5 10h17" {...stroke(color)} />
      <Path d="m9 15 2 2 4-4" {...stroke(color)} />
    </Svg>
  );
}

export function StoreIcon({ color, size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 8h14l-1 12.5H6L5 8Z" {...stroke(color)} />
      <Path d="M9 10.5V6.5a3 3 0 0 1 6 0v4" {...stroke(color)} />
    </Svg>
  );
}

export function PersonalIcon({ color, size = 26 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="8.5" r="4" {...stroke(color)} />
      <Path d="M4.5 20.5c1.2-3.6 4.1-5.5 7.5-5.5s6.3 1.9 7.5 5.5" {...stroke(color)} />
    </Svg>
  );
}
