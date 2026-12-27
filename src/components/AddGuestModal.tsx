import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Button, OptionButton, TextField } from '@/components/ui';
import { texts } from '@/content/texts';
import type { Guest, GuestPriority, GuestSide } from '@/store/mockData';
import { colors, fonts } from '@/theme';

const f = texts.guests.form;

type Props = { visible: boolean; onClose: () => void; onSave: (g: Omit<Guest, 'id'>) => void };

export function AddGuestModal({ visible, onClose, onSave }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [party, setParty] = useState<string>(f.partySizes[1]);
  const [kids, setKids] = useState('3');
  const [side, setSide] = useState<GuestSide>(f.sides[0]);
  const [priority, setPriority] = useState<GuestPriority>('must');

  const phoneOk = phone.replace(/\D/g, '').length >= 9;
  const ready = name.trim() && phoneOk;

  const reset = () => {
    setName('');
    setPhone('');
    setParty(f.partySizes[1]);
    setKids('3');
    setPriority('must');
  };

  const save = () => {
    const size = party === f.partySizes[0] ? 1 : party === f.partySizes[1] ? 2 : Math.max(2, parseInt(kids, 10) || 2);
    onSave({
      name: name.trim(),
      phone: phone.trim(),
      partySize: size,
      partyLabel: party === f.partySizes[2] ? `${size} אנשים` : party,
      side,
      priority,
    });
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.backdrop}>
        <View style={styles.sheet}>
          <ScrollView contentContainerStyle={{ gap: 14, padding: 20 }} keyboardShouldPersistTaps="handled">
            <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 22 }}>
              {texts.guests.add.replace('+ ', '')}
            </AppText>
            <TextField label={f.name} value={name} onChangeText={setName} />
            <TextField label={`${f.phone} *`} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="05X-XXXXXXX" />
            <Group label={f.partySize}>
              {f.partySizes.map((p) => (
                <OptionButton key={p} compact label={p} selected={party === p} onPress={() => setParty(p)} />
              ))}
            </Group>
            {party === f.partySizes[2] && (
              <TextField label={f.kidsCount} value={kids} onChangeText={setKids} keyboardType="number-pad" />
            )}
            <Group label={f.side}>
              {f.sides.map((s) => (
                <OptionButton key={s} compact label={s} selected={side === s} onPress={() => setSide(s as GuestSide)} />
              ))}
            </Group>
            <Group label={f.priority}>
              <OptionButton compact label={texts.guests.mustInvite} selected={priority === 'must'} onPress={() => setPriority('must')} />
              <OptionButton compact label={texts.guests.ifRoom} selected={priority === 'ifRoom'} onPress={() => setPriority('ifRoom')} />
            </Group>
            <Button title={f.save} disabled={!ready} onPress={save} />
            <Button title={f.cancel} variant="link" onPress={onClose} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 6 }}>
      <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{label}</AppText>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(61,52,46,0.35)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '92%', width: '100%', maxWidth: 520, alignSelf: 'center' },
});
