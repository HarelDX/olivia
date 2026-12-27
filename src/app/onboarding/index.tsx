import { router } from 'expo-router';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button, Screen } from '@/components/ui';
import { texts } from '@/content/texts';
import { colors, fonts } from '@/theme';

const t = texts.opening;

export default function Opening() {
  return (
    <Screen footer={<Button title={t.cta} onPress={() => router.push('/onboarding/register')} />} style={{ gap: 20 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <Icon name="heart" color={colors.taupe} size={20} strokeWidth={1.8} />
        <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 22, letterSpacing: 0.5 }}>
          {texts.brand}
        </AppText>
      </View>
      <View style={{ backgroundColor: colors.beige, borderRadius: 28, height: 260, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={190} height={150} viewBox="0 0 190 150" aria-hidden>
          <Circle cx="76" cy="90" r="42" stroke={colors.taupe} strokeWidth={2.2} fill="none" />
          <Circle cx="114" cy="90" r="42" stroke={colors.taupe} strokeWidth={2.2} fill="none" />
          <Path d="M104 40 l10 -13 l10 13 l-10 9 z" stroke={colors.taupe} strokeWidth={2.2} strokeLinejoin="round" fill={colors.background} />
          <Path d="M30 30 c4 0 6 -4 6 -8 c0 4 2 8 6 8 c-4 0 -6 4 -6 8 c0 -4 -2 -8 -6 -8z" stroke={colors.taupe} strokeWidth={1.6} fill="none" />
          <Path d="M156 118 c3 0 4 -3 4 -6 c0 3 1 6 4 6 c-3 0 -4 3 -4 6 c0 -3 -1 -6 -4 -6z" stroke={colors.taupe} strokeWidth={1.6} fill="none" />
        </Svg>
      </View>
      <View style={{ gap: 14, alignItems: 'center', paddingTop: 8, paddingHorizontal: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AppText accessibilityRole="header" align="center" style={{ fontFamily: fonts.bold, fontSize: 32, lineHeight: 38 }}>
            {t.title}
          </AppText>
          <Icon name="heart" color={colors.text} size={24} strokeWidth={2} />
        </View>
        <AppText align="center" style={{ fontFamily: fonts.semibold, fontSize: 20, lineHeight: 29 }}>
          {t.lead}
        </AppText>
        <AppText align="center" color="textSecondary" style={{ fontSize: 17, lineHeight: 27 }}>
          {t.body}
        </AppText>
      </View>
    </Screen>
  );
}
