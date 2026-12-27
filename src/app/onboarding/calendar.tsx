import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button, Screen } from '@/components/ui';
import { texts } from '@/content/texts';
import { weekdayLabel } from '@/lib/dates';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.calendar;

export default function CalendarConnect() {
  const { events, updateProfile } = useStore();
  // Mockup: no real calendar access yet (expo-calendar comes with the backend stage).
  const go = (connected: boolean) => {
    updateProfile({ calendarConnected: connected });
    router.replace('/(tabs)');
  };
  return (
    <Screen
      style={{ justifyContent: 'center' }}
      footer={
        <>
          <Button title={t.cta} onPress={() => go(true)} />
          <Button title={t.later} variant="link" onPress={() => go(false)} />
        </>
      }
    >
      <View style={{ backgroundColor: colors.beige, borderRadius: 28, paddingVertical: 28, paddingHorizontal: 20, gap: 10, alignItems: 'center' }}>
        <Icon name="calendarHeart" color={colors.primary} size={64} strokeWidth={1.3} />
        <View style={{ gap: 8, alignSelf: 'stretch' }}>
          {events.map((e) => (
            <View key={e.id} style={{ backgroundColor: colors.card, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14, flexDirection: 'row', justifyContent: 'space-between' }}>
              <AppText style={{ fontFamily: fonts.semibold, fontSize: 15 }}>{e.title}</AppText>
              <AppText color="textSecondary" style={{ fontSize: 15 }}>
                {weekdayLabel(e.date)} · {e.timeLabel}
              </AppText>
            </View>
          ))}
        </View>
      </View>
      <View style={{ gap: 12, paddingTop: 12, paddingHorizontal: 4 }}>
        <AppText accessibilityRole="header" align="center" style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 36 }}>
          {t.title}
        </AppText>
        <AppText align="center" color="textSecondary" style={{ fontSize: 17, lineHeight: 27 }}>
          {t.body}
        </AppText>
      </View>
    </Screen>
  );
}
