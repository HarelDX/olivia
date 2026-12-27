import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { DatePickerModal } from '@/components/DatePickerModal';
import { Icon } from '@/components/icons/Icon';
import { AppText, TextField, inputStyles } from '@/components/ui';
import { photoTypeLabels, type PhotoVendorType } from '@/content/checklists';
import { texts } from '@/content/texts';
import { formatDate } from '@/lib/dates';
import type { VendorTaskId } from '@/store/mockData';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';
import { Chips } from './Chips';
import { FormSheet } from './FormSheet';

const f = texts.vendorTask.vendorForm;

type Props = { taskId: VendorTaskId; visible: boolean; onClose: () => void; defaultType?: PhotoVendorType };

export function VendorFormSheet({ taskId, visible, onClose, defaultType = 'photographer' }: Props) {
  const { addVendor, guests: guestList, profile } = useStore();
  // The guest list feeds the venue comparison; while it is still short, use the onboarding estimate.
  const listTotal = guestList.reduce((s, g) => s + g.partySize, 0);
  const estimateByAnswer: Record<string, number> = { 'עד 150': 150, '150–300': 300, '300–500': 500, 'יותר': 500 };
  const guestTotal = listTotal >= 50 ? listTotal : estimateByAnswer[profile.guestEstimate ?? ''] ?? listTotal;
  const [name, setName] = useState('');
  const [date, setDate] = useState<Date | null>(null);
  const [guests, setGuests] = useState(String(guestTotal));
  const [perPlate, setPerPlate] = useState('');
  const [price, setPrice] = useState('');
  const [includes, setIncludes] = useState('');
  const [type, setType] = useState<PhotoVendorType>(defaultType);
  const [picker, setPicker] = useState(false);

  useEffect(() => {
    if (visible) {
      setType(defaultType);
      setGuests(String(guestTotal));
    }
  }, [visible, defaultType, guestTotal]);

  const isVenue = taskId === 'venue';
  const digits = (v: string) => v.replace(/[^\d]/g, '');

  const save = () => {
    if (isVenue) {
      const g = Number(guests) || 0;
      const ppp = Number(perPlate) || 0;
      addVendor({ taskId, type: 'venue', name: name.trim(), date: date ?? undefined, guests: g, pricePerPlate: ppp, price: ppp * g || undefined });
    } else {
      addVendor({ taskId, type, name: name.trim(), price: Number(price) || undefined, includes: includes.trim() || undefined });
    }
    setName('');
    setDate(null);
    setPerPlate('');
    setPrice('');
    setIncludes('');
    onClose();
  };

  return (
    <FormSheet
      visible={visible}
      title={(isVenue ? texts.vendorTask.addVenue : texts.vendorTask.addVendor).replace('+ ', '')}
      onClose={onClose}
      onSave={save}
      saveLabel={f.save}
      cancelLabel={f.cancel}
      canSave={!!name.trim()}
    >
      <TextField label={f.name} value={name} onChangeText={setName} />
      {isVenue ? (
        <>
          <View style={{ gap: 6 }}>
            <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{f.date}</AppText>
            <Pressable accessibilityRole="button" onPress={() => setPicker(true)} style={[inputStyles.box, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
              <Icon name="calendar" color={colors.taupe} size={20} />
              <AppText color={date ? 'text' : 'textSecondary'}>{date ? formatDate(date) : texts.register.datePlaceholder}</AppText>
            </Pressable>
          </View>
          <TextField label={f.guests} value={guests} onChangeText={(v) => setGuests(digits(v))} keyboardType="number-pad" />
          <TextField label={f.perPlate} value={perPlate} onChangeText={(v) => setPerPlate(digits(v))} keyboardType="number-pad" />
          <DatePickerModal visible={picker} mode="day" initial={date} onClose={() => setPicker(false)} onPick={(d) => { setDate(d); setPicker(false); }} />
        </>
      ) : (
        <>
          <View style={{ gap: 6 }}>
            <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{f.type}</AppText>
            <Chips
              options={(Object.keys(photoTypeLabels) as PhotoVendorType[]).map((k) => ({ key: k, label: photoTypeLabels[k] }))}
              value={type}
              onChange={(k) => setType(k as PhotoVendorType)}
            />
          </View>
          <TextField label={f.price} value={price} onChangeText={(v) => setPrice(digits(v))} keyboardType="number-pad" />
          <TextField label={f.includes} value={includes} onChangeText={setIncludes} />
        </>
      )}
    </FormSheet>
  );
}
