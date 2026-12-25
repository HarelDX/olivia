import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button, OptionButton, ProgressBar, Screen, TextField } from '@/components/ui';
import { fill, texts } from '@/content/texts';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.know;
const NOTHING_YET = t.q4Options[3];
/** "כבר סגרתן משהו?" answers that mark a stage-1 task as done. */
const closedToTask: Record<string, string> = { [t.q4Options[0]]: 'venue', [t.q4Options[1]]: 'photo' };

function Question({ title }: { title: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.beige, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="heart" color={colors.primary} size={22} strokeWidth={1.8} />
      </View>
      <AppText accessibilityRole="header" style={{ flex: 1, fontFamily: fonts.bold, fontSize: 26, lineHeight: 34, paddingTop: 4 }}>
        {title}
      </AppText>
    </View>
  );
}

export default function Know() {
  const { profile, updateProfile, toggleTask } = useStore();
  const [step, setStep] = useState(0);
  const [partner, setPartner] = useState(profile.partnerName);
  const [guests, setGuests] = useState<string | null>(profile.guestEstimate);
  const [style, setStyle] = useState<string | null>(profile.style);
  const [closed, setClosed] = useState<string[]>(profile.alreadyClosed);

  const toggleClosed = (o: string) =>
    setClosed((prev) => {
      if (o === NOTHING_YET) return prev.includes(o) ? [] : [o];
      const without = prev.filter((x) => x !== NOTHING_YET);
      return without.includes(o) ? without.filter((x) => x !== o) : [...without, o];
    });

  const finish = () => {
    updateProfile({ partnerName: partner.trim(), guestEstimate: guests, style, alreadyClosed: closed });
    Object.entries(closedToTask).forEach(([answer, taskId]) => toggleTask(taskId, closed.includes(answer)));
    router.push('/onboarding/know-done');
  };

  const next = () => (step < 3 ? setStep(step + 1) : finish());

  return (
    <Screen
      footer={
        <>
          <Button title={texts.continue} onPress={next} />
          {step > 0 && <Button title="חזרה" variant="link" onPress={() => setStep(step - 1)} />}
        </>
      }
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 15 }}>
          {t.header}
        </AppText>
        <AppText color="textSecondary" style={{ fontSize: 14 }}>
          {fill(t.step, { n: step + 1 })}
        </AppText>
      </View>
      <ProgressBar value={(step + 1) * 25} height={6} color={colors.primary} />

      <View style={{ gap: 22, paddingTop: 28 }}>
        {step === 0 && (
          <>
            <Question title={t.q1} />
            <TextField label={t.q1Label} hideLabel large placeholder={t.q1Placeholder} value={partner} onChangeText={setPartner} />
          </>
        )}
        {step === 1 && (
          <>
            <Question title={t.q2} />
            <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
              {t.q2Options.map((o) => (
                <OptionButton key={o} label={o} selected={guests === o} onPress={() => setGuests(o)} />
              ))}
            </View>
          </>
        )}
        {step === 2 && (
          <>
            <Question title={t.q3} />
            <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
              {t.q3Options.map((o) => (
                <OptionButton key={o} label={o} selected={style === o} onPress={() => setStyle(o)} />
              ))}
            </View>
          </>
        )}
        {step === 3 && (
          <>
            <Question title={t.q4} />
            <View style={{ gap: 10 }}>
              {t.q4Options.map((o) => (
                <OptionButton key={o} label={o} multi selected={closed.includes(o)} onPress={() => toggleClosed(o)} />
              ))}
            </View>
          </>
        )}
      </View>
    </Screen>
  );
}
