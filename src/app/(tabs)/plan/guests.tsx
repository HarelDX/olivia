import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { AddGuestModal } from '@/components/AddGuestModal';
import { Icon } from '@/components/icons/Icon';
import { AppText, BackLink, Button, Screen } from '@/components/ui';
import { texts } from '@/content/texts';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.guests;

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View accessible accessibilityLabel={`${value} ${label}`} style={{ flex: 1, backgroundColor: colors.card, borderRadius: 14, paddingVertical: 10, alignItems: 'center' }}>
      <AppText style={{ fontFamily: fonts.bold, fontSize: 22 }}>{value}</AppText>
      <AppText color="textSecondary" style={{ fontSize: 13 }}>{label}</AppText>
    </View>
  );
}

export default function Guests() {
  const { guests, addGuest } = useStore();
  const [adding, setAdding] = useState(false);

  const total = guests.reduce((s, g) => s + g.partySize, 0);
  const bride = guests.filter((g) => g.side === 'צד הכלה').reduce((s, g) => s + g.partySize, 0);
  const groom = guests.filter((g) => g.side === 'צד החתן').reduce((s, g) => s + g.partySize, 0);
  // "בדרך כלל מגיעים כ-75%–85% מהמוזמנים" (approved text).
  const min = Math.round(total * 0.75);
  const max = Math.round(total * 0.85);

  return (
    <Screen edges={['top']}>
      <BackLink label={texts.tasks.backToTasks} onPress={() => router.navigate('/plan')} />
      <View style={{ gap: 6 }}>
        <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26 }}>{t.title}</AppText>
        <AppText color="textSecondary" style={{ fontSize: 15, lineHeight: 22 }}>{t.intro}</AppText>
      </View>

      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Stat value={total} label={t.total} />
          <Stat value={bride} label={t.brideSide} />
          <Stat value={groom} label={t.groomSide} />
        </View>
        <AppText color="textSecondary" align="center" style={{ fontSize: 13 }}>
          {t.estimate}: {min}–{max}
        </AppText>
      </View>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button title={t.add} size="medium" style={{ flex: 1 }} onPress={() => setAdding(true)} />
        {/* Contacts import needs expo-contacts (native build) — later stage. */}
        <Button title={t.fromContacts} variant="secondary" size="medium" disabled />
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 18 }}>
        {guests.map((g, i) => (
          <View
            key={g.id}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderBottomWidth: i === guests.length - 1 ? 0 : 1, borderBottomColor: colors.divider }}
          >
            <View style={{ flex: 1 }}>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{g.name}</AppText>
              <AppText color="textSecondary" style={{ fontSize: 13 }}>
                {g.partyLabel} · {g.side} · {g.phone}
              </AppText>
            </View>
            <View style={{ paddingVertical: 4, paddingHorizontal: 9, borderRadius: 10, backgroundColor: g.priority === 'must' ? colors.beige : colors.chipMuted }}>
              <AppText color={g.priority === 'must' ? 'warmDark' : 'mutedDark'} style={{ fontFamily: fonts.bold, fontSize: 12 }}>
                {g.priority === 'must' ? t.mustInvite : t.ifRoom}
              </AppText>
            </View>
          </View>
        ))}
      </View>

      <View style={{ backgroundColor: colors.beige, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 4 }}>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{t.attention}</AppText>
        <AppText style={{ fontSize: 14, lineHeight: 20 }}>{t.attentionBody}</AppText>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name="phone" color={colors.mutedDark} size={18} />
        <AppText color="mutedDark" style={{ flex: 1, fontSize: 14 }}>{t.rsvpNote}</AppText>
      </View>

      <AddGuestModal visible={adding} onClose={() => setAdding(false)} onSave={addGuest} />
    </Screen>
  );
}
