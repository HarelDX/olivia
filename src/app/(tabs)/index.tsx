import { router, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText, ProgressBar, Screen } from '@/components/ui';
import { texts } from '@/content/texts';
import { hebrewMonthsShort, weekdayLabel } from '@/lib/dates';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.home;

function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return t.greetings.morning;
  if (hour >= 12 && hour < 17) return t.greetings.noon;
  if (hour >= 17 && hour < 22) return t.greetings.evening;
  return t.greetings.night;
}

function dailyLine() {
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  return t.dailyLines[dayIndex % t.dailyLines.length];
}

const tiles: { key: keyof typeof t.tiles; icon: IconName; href: Href }[] = [
  { key: 'budget', icon: 'wallet', href: { pathname: '/soon', params: { title: t.tiles.budget } } },
  { key: 'schedule', icon: 'calendar', href: { pathname: '/soon', params: { title: t.tiles.schedule } } },
  { key: 'tasks', icon: 'checklist', href: '/plan' },
  { key: 'vendors', icon: 'people', href: { pathname: '/soon', params: { title: t.tiles.vendors } } },
  { key: 'inspiration', icon: 'heart', href: { pathname: '/soon', params: { title: t.tiles.inspiration } } },
  { key: 'guests', icon: 'guestCard', href: '/plan/guests' },
];

export default function Home() {
  const { profile, daysToWedding, progress, events } = useStore();
  const next = [...events].sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  return (
    <Screen edges={['top']}>
      <View style={{ gap: 2 }}>
        <AppText color="textSecondary" style={{ fontSize: 14 }}>
          {t.journey}
        </AppText>
        <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 36 }}>
          {greeting(new Date().getHours())}, {profile.firstName} ♡
        </AppText>
      </View>

      <View
        accessible
        accessibilityLabel={`${t.untilBigDay} ${daysToWedding ?? ''} ${t.daysToWedding}`}
        style={{ backgroundColor: colors.beige, borderRadius: 22, padding: 12, alignItems: 'center', gap: 2 }}
      >
        <AppText color="accentText" style={{ fontSize: 15 }}>{t.untilBigDay}</AppText>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 46, lineHeight: 52 }}>{daysToWedding ?? '–'}</AppText>
        <AppText color="accentText" style={{ fontSize: 17 }}>{t.daysToWedding}</AppText>
      </View>

      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 18 }}>{t.progress}</AppText>
          <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 18 }}>{progress}%</AppText>
        </View>
        <ProgressBar value={progress} />
        <AppText color="textSecondary" style={{ fontSize: 13 }}>{t.progressHint}</AppText>
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 18, paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.beige, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="heart" color={colors.primary} size={18} strokeWidth={2} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 14 }}>{t.oliviaSays}</AppText>
          <AppText style={{ fontSize: 15, lineHeight: 22 }}>{dailyLine()}</AppText>
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {tiles.map((tile) => (
          <Pressable
            key={tile.key}
            accessibilityRole="button"
            accessibilityLabel={t.tiles[tile.key]}
            onPress={() => router.push(tile.href)}
            style={({ pressed }) => ({
              flexBasis: '30%',
              flexGrow: 1,
              minHeight: 76,
              backgroundColor: colors.card,
              borderRadius: 16,
              paddingVertical: 10,
              paddingHorizontal: 4,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Icon name={tile.icon} color={colors.taupe} size={26} strokeWidth={1.6} />
            <AppText align="center" style={{ fontFamily: fonts.semibold, fontSize: 15 }}>{t.tiles[tile.key]}</AppText>
          </Pressable>
        ))}
      </View>

      {next && (
        <View style={{ gap: 8 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 18 }}>{t.nextEvent}</AppText>
          <View style={{ backgroundColor: colors.card, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: colors.beige, alignItems: 'center', justifyContent: 'center' }}>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 17, lineHeight: 19 }}>{next.date.getDate()}</AppText>
              <AppText color="accentText" style={{ fontSize: 11, lineHeight: 13 }}>{hebrewMonthsShort[next.date.getMonth()]}</AppText>
            </View>
            <View>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{next.title}</AppText>
              <AppText color="textSecondary" style={{ fontSize: 14 }}>
                {weekdayLabel(next.date)} · {next.timeLabel}
                {profile.calendarConnected ? ` · ${t.inCalendar}` : ''}
              </AppText>
            </View>
          </View>
        </View>
      )}
    </Screen>
  );
}
