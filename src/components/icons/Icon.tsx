import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

/** Thin-line icons, drawn from the storyboard's SVGs. */
export type IconName =
  | 'heart'
  | 'home'
  | 'calendar'
  | 'calendarHeart'
  | 'bag'
  | 'person'
  | 'wallet'
  | 'checklist'
  | 'people'
  | 'guestCard'
  | 'chevronLeft'
  | 'chevronDown'
  | 'chevronRight'
  | 'check'
  | 'phone'
  | 'building'
  | 'calculator'
  | 'coin'
  | 'doc'
  | 'star'
  | 'camera';

type Props = { name: IconName; color: ColorValue; size?: number; strokeWidth?: number; fill?: ColorValue };

export function Icon({ name, color, size = 24, strokeWidth = 1.7, fill = 'none' }: Props) {
  const p = { stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  let body: React.ReactNode;
  switch (name) {
    case 'heart':
      body = <Path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" {...p} fill={fill} />;
      break;
    case 'home':
      body = <Path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" {...p} />;
      break;
    case 'calendar':
      body = (
        <>
          <Rect x="4" y="5" width="16" height="16" rx="2" {...p} />
          <Path d="M4 10h16M9 3v4M15 3v4" {...p} />
        </>
      );
      break;
    case 'calendarHeart':
      body = (
        <>
          <Rect x="3" y="5" width="18" height="16" rx="2" {...p} />
          <Path d="M3 10h18M8 3v4M16 3v4" {...p} />
          <Path d="M12 18.5s-3-1.9-3-4.2a1.7 1.7 0 0 1 3-1.1 1.7 1.7 0 0 1 3 1.1c0 2.3-3 4.2-3 4.2z" {...p} />
        </>
      );
      break;
    case 'bag':
      body = (
        <>
          <Path d="M6 8h12l-1 12H7z" {...p} />
          <Path d="M9 8V6a3 3 0 0 1 6 0v2" {...p} />
        </>
      );
      break;
    case 'person':
      body = (
        <>
          <Circle cx="12" cy="8" r="4" {...p} />
          <Path d="M4 21c1-4 4-6 8-6s7 2 8 6" {...p} />
        </>
      );
      break;
    case 'wallet':
      body = (
        <>
          <Rect x="3" y="6" width="18" height="14" rx="2" {...p} />
          <Path d="M3 10h18M16 15h2" {...p} />
        </>
      );
      break;
    case 'checklist':
      body = <Path d="M10 6h10M10 12h10M10 18h10M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17" {...p} />;
      break;
    case 'people':
      body = (
        <>
          <Circle cx="9" cy="8" r="3" {...p} />
          <Circle cx="17" cy="9" r="2.5" {...p} />
          <Path d="M3 20c.5-3.5 3-5 6-5s5.5 1.5 6 5M15 15c3 0 5.5 1.5 6 5" {...p} />
        </>
      );
      break;
    case 'guestCard':
      body = (
        <>
          <Rect x="5" y="4" width="14" height="17" rx="2" {...p} />
          <Circle cx="12" cy="10" r="2.5" {...p} />
          <Path d="M8 17c.6-2 2-3 4-3s3.4 1 4 3" {...p} />
        </>
      );
      break;
    case 'chevronLeft':
      body = <Path d="M15 6l-6 6 6 6" {...p} />;
      break;
    case 'chevronRight':
      body = <Path d="M9 6l6 6-6 6" {...p} />;
      break;
    case 'chevronDown':
      body = <Path d="M6 9l6 6 6-6" {...p} />;
      break;
    case 'check':
      body = <Path d="M5 12.5l4.5 4.5L19 7.5" {...p} />;
      break;
    case 'building':
      body = <Path d="M5 21V8l7-4 7 4v13M9 21v-6h6v6" {...p} />;
      break;
    case 'calculator':
      body = (
        <>
          <Rect x="4" y="3" width="16" height="18" rx="2" {...p} />
          <Path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M16 11v4" {...p} />
        </>
      );
      break;
    case 'coin':
      body = (
        <>
          <Circle cx="12" cy="12" r="8.5" {...p} />
          <Path d="M14.5 9.2c-.5-.8-1.5-1.2-2.5-1.2-1.4 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4.1 0 1.1-1.1 1.9-2.5 1.9-1 0-2-.4-2.5-1.2M12 6.5v1.5M12 16v1.5" {...p} />
        </>
      );
      break;
    case 'doc':
      body = <Path d="M6 3h9l4 4v14H6zM9 12h7M9 16h5" {...p} />;
      break;
    case 'star':
      body = <Path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" {...p} fill={fill} />;
      break;
    case 'camera':
      body = (
        <>
          <Path d="M4 8h3l2-3h6l2 3h3v11H4z" {...p} />
          <Circle cx="12" cy="13" r="3.5" {...p} />
        </>
      );
      break;
    case 'phone':
      body = (
        <Path
          d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
          {...p}
        />
      );
      break;
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {body}
    </Svg>
  );
}
