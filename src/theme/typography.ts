import {
  Assistant_400Regular,
  Assistant_600SemiBold,
  Assistant_700Bold,
} from '@expo-google-fonts/assistant';

/** Font assets to load at startup (Assistant 400 / 600 / 700). */
export const fontAssets = {
  Assistant_400Regular,
  Assistant_600SemiBold,
  Assistant_700Bold,
};

export const fonts = {
  regular: 'Assistant_400Regular',
  semibold: 'Assistant_600SemiBold',
  bold: 'Assistant_700Bold',
} as const;

export type FontWeightName = keyof typeof fonts;

/** Type scale. Line heights are generous for Hebrew readability. */
export const textVariants = {
  display: { fontFamily: fonts.bold, fontSize: 30, lineHeight: 38 },
  title: { fontFamily: fonts.bold, fontSize: 24, lineHeight: 32 },
  heading: { fontFamily: fonts.semibold, fontSize: 19, lineHeight: 26 },
  body: { fontFamily: fonts.regular, fontSize: 17, lineHeight: 25 },
  bodyStrong: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 25 },
  caption: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: fonts.semibold, fontSize: 13, lineHeight: 18 },
} as const;

export type TextVariant = keyof typeof textVariants;
