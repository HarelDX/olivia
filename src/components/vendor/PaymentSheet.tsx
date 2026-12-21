import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { DatePickerModal } from '@/components/DatePickerModal';
import { Icon } from '@/components/icons/Icon';
import { AppText, TextField, inputStyles } from '@/components/ui';
import { texts } from '@/content/texts';
import { formatDate } from '@/lib/dates';
import type { Payment, VendorTaskId } from '@/store/mockData';
import { colors, fonts } from '@/theme';
import { FormSheet } from './FormSheet';

const f = texts.vendorTask.paymentForm;

type Props = { taskId: VendorTaskId; visible: boolean; onClose: () => void; onSave: (p: Omit<Payment, 'id'>) => void };

export function PaymentSheet({ taskId, visible, onClose, onSave }: Props) {
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState<Date | null>(null);
  const [picker, setPicker] = useState(false);

  const save = () => {
    onSave({ taskId, label: label.trim(), amount: Number(amount), date, paid: false });
    setLabel('');
    setAmount('');
    setDate(null);
    onClose();
  };

  return (
    <FormSheet visible={visible} title={f.title} onClose={onClose} onSave={save} saveLabel={f.save} cancelLabel={f.cancel} canSave={!!label.trim() && Number(amount) > 0}>
      <TextField label={f.label} value={label} onChangeText={setLabel} />
      <TextField label={f.amount} value={amount} onChangeText={(v) => setAmount(v.replace(/[^\d]/g, ''))} keyboardType="number-pad" />
      <View style={{ gap: 6 }}>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{f.date}</AppText>
        <Pressable accessibilityRole="button" onPress={() => setPicker(true)} style={[inputStyles.box, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
          <Icon name="calendar" color={colors.taupe} size={20} />
          <AppText color={date ? 'text' : 'textSecondary'}>{date ? formatDate(date) : f.pickDate}</AppText>
        </Pressable>
      </View>
      <DatePickerModal visible={picker} mode="day" initial={date} onClose={() => setPicker(false)} onPick={(d) => { setDate(d); setPicker(false); }} />
    </FormSheet>
  );
}
