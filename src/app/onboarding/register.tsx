import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { DatePickerModal } from '@/components/DatePickerModal';
import { Icon } from '@/components/icons/Icon';
import { AppText, BackLink, Button, Card, Screen, TextField, inputStyles } from '@/components/ui';
import { texts } from '@/content/texts';
import { formatDate, formatMonth } from '@/lib/dates';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.register;

export default function Register() {
  const { profile, updateProfile } = useStore();
  const [firstName, setFirstName] = useState(profile.firstName);
  const [username, setUsername] = useState(profile.username);
  const [password, setPassword] = useState('');
  const [date, setDate] = useState<Date | null>(profile.weddingDate);
  const [estimate, setEstimate] = useState(profile.dateIsEstimate);
  const [pickerOpen, setPickerOpen] = useState(false);

  const ready = firstName.trim() && username.trim() && password && date;

  const submit = () => {
    updateProfile({ firstName: firstName.trim(), username: username.trim(), weddingDate: date, dateIsEstimate: estimate });
    router.push('/onboarding/welcome');
  };

  return (
    <Screen footer={<Button title={t.cta} disabled={!ready} onPress={submit} />} style={{ gap: 20 }}>
      <BackLink />
      <View style={{ gap: 10 }}>
        <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 30, lineHeight: 36 }}>
          {t.title}
        </AppText>
        <AppText color="textSecondary" style={{ fontSize: 16, lineHeight: 25 }}>
          {t.body}
        </AppText>
      </View>
      <Card style={{ borderWidth: 0, borderRadius: 22, padding: 18, gap: 14 }}>
        <TextField label={t.firstName} placeholder={t.firstNamePlaceholder} value={firstName} onChangeText={setFirstName} autoComplete="given-name" />
        <TextField label={t.username} value={username} onChangeText={setUsername} autoCapitalize="none" autoComplete="username" />
        <TextField label={t.password} value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" />
        <View style={{ gap: 6 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{t.weddingDate}</AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${t.weddingDate} ${date ? (estimate ? formatMonth(date) : formatDate(date)) : t.datePlaceholder}`}
            onPress={() => setPickerOpen(true)}
            style={[inputStyles.box, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}
          >
            <Icon name="calendar" color={colors.taupe} size={20} strokeWidth={1.8} />
            <AppText color={date ? 'text' : 'textSecondary'} style={{ fontSize: 16 }}>
              {date ? (estimate ? `${formatMonth(date)} (משוער)` : formatDate(date)) : t.datePlaceholder}
            </AppText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setEstimate((e) => !e);
              setDate(null);
              setPickerOpen(true);
            }}
            style={{ minHeight: 44, justifyContent: 'center' }}
          >
            <AppText color="accentText" style={{ fontFamily: fonts.semibold, fontSize: 14 }}>
              {estimate ? t.exactLink : t.estimateLink}
            </AppText>
          </Pressable>
        </View>
      </Card>
      <AppText align="center" color="textSecondary" style={{ fontSize: 14, lineHeight: 21 }}>
        {t.note}
      </AppText>
      <DatePickerModal
        visible={pickerOpen}
        mode={estimate ? 'month' : 'day'}
        initial={date}
        onClose={() => setPickerOpen(false)}
        onPick={(d) => {
          setDate(d);
          setPickerOpen(false);
        }}
      />
    </Screen>
  );
}
