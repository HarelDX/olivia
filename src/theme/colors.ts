/** Olivia palette — source of truth: the approved brief (section 5). */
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
} as const;

export type ColorName = keyof typeof colors;
