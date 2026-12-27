import { router } from 'expo-router';
import { View } from 'react-native';
import { AppText, Button, Screen } from '@/components/ui';
import { fill, texts } from '@/content/texts';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.welcome;

export default function Welcome() {
  const { profile, daysToWedding } = useStore();
  const days = daysToWedding ?? 0;
  return (
    <Screen footer={<Button title={t.cta} onPress={() => router.push('/onboarding/know')} />} style={{ justifyContent: 'center', gap: 20 }}>
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: 220, height: 220, borderRadius: 110, backgroundColor: colors.beige, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 64, lineHeight: 70 }}>{days}</AppText>
          <AppText color="accentText" style={{ fontFamily: fonts.semibold, fontSize: 17 }}>
            {t.daysLabel}
          </AppText>
        </View>
      </View>
      <View style={{ gap: 12, paddingTop: 12, paddingHorizontal: 8 }}>
        <AppText accessibilityRole="header" align="center" style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 36 }}>
          {fill(t.title, { name: profile.firstName, days })}
        </AppText>
        <AppText align="center" color="textSecondary" style={{ fontSize: 18, lineHeight: 28 }}>
          {t.body}
        </AppText>
      </View>
    </Screen>
  );
}
