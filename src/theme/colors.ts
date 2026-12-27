/** Olivia palette — brief §5, plus the supporting shades used in the storyboard. */
export const colors = {
  background: '#F6F1EB',
  beige: '#E9DFD3',
  headerCard: '#EFE7DD',
  text: '#3D342E',
  textSecondary: '#75685F',
  warmDark: '#4A3A2F',
  taupe: '#8C7461',
  primary: '#7D6553',
  line: '#E0D4C7',
  card: '#FFFFFF',
  onPrimary: '#FFFFFF',
  // storyboard supporting shades
  accentText: '#6B5545',
  inputBorder: '#DDD2C6',
  inputBackground: '#FBF8F4',
  track: '#E4DACE',
  divider: '#EFE7DD',
  chipMuted: '#F3EEE8',
  mutedDark: '#5E5249',
} as const;

export type ColorName = keyof typeof colors;
