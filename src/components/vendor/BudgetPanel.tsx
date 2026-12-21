import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText } from '@/components/ui';
import { fill, texts } from '@/content/texts';
import { formatShortDate } from '@/lib/dates';
import { shekel } from '@/lib/money';
import type { VendorTaskId } from '@/store/mockData';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';
import { PaymentSheet } from './PaymentSheet';

const t = texts.vendorTask;

function Box({ label, value }: { label: string; value: string }) {
  return (
    <View accessible accessibilityLabel={`${label} ${value}`} style={{ flex: 1, backgroundColor: colors.background, borderRadius: 14, paddingVertical: 8, paddingHorizontal: 4, alignItems: 'center' }}>
      <AppText color="accentText" style={{ fontSize: 12 }}>{label}</AppText>
      <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{value}</AppText>
    </View>
  );
}

/** Task budget tab: planned vs contract, payments with "שולם", and the link to the main budget. */
export function BudgetPanel({ taskId, what }: { taskId: VendorTaskId; what: string }) {
  const { vendors, closed, planned, setPlanned, payments, togglePaid, addPayment } = useStore();
  const [adding, setAdding] = useState(false);
  const closedVendors = vendors.filter((v) => closed[taskId].includes(v.id));
  const mine = payments.filter((p) => p.taskId === taskId);
  const contract = mine.reduce((s, p) => s + p.amount, 0);
  const paid = mine.filter((p) => p.paid).reduce((s, p) => s + p.amount, 0);
  const diff = planned[taskId] - contract;
  const next = mine.filter((p) => !p.paid).sort((a, b) => (a.date?.getTime() ?? Infinity) - (b.date?.getTime() ?? Infinity))[0];

  let olivia = '';
  if (contract > 0) {
    olivia = diff === 0 ? t.onBudget : diff > 0 ? fill(t.under, { amount: shekel(diff) }) : fill(t.over, { amount: shekel(-diff) });
    olivia += next ? fill(t.nextPayment, { amount: shekel(next.amount) }) : t.allPaid;
  }

  // Main wedding budget = sum of every task's budget.
  const allContract = payments.reduce((s, p) => s + p.amount, 0);
  const allPlanned = Object.values(planned).reduce((s, n) => s + n, 0);

  return (
    <View style={{ gap: 12 }}>
      {closedVendors.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <AppText color="accentText" style={{ fontFamily: fonts.semibold, fontSize: 14 }}>
            {taskId === 'venue' ? t.closedVendor : t.closedVendors}
          </AppText>
          {closedVendors.map((v) => (
            <View key={v.id} style={{ paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.beige, borderWidth: 1.5, borderColor: colors.primary }}>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 14 }}>{v.name}</AppText>
            </View>
          ))}
        </View>
      )}

      <View accessibilityLabel="תקציב המשימה" style={{ backgroundColor: colors.card, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 16, gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{fill(t.budgetOf, { what })}</AppText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <AppText color="accentText" style={{ fontSize: 14 }}>{t.iPlanned}</AppText>
            <TextInput
              accessibilityLabel={`${t.iPlanned} ${what}`}
              value={String(planned[taskId] || '')}
              onChangeText={(v) => setPlanned(taskId, Number(v.replace(/[^\d]/g, '')) || 0)}
              keyboardType="number-pad"
              style={{ width: 96, minHeight: 40, paddingHorizontal: 8, borderWidth: 1, borderColor: colors.inputBorder, borderRadius: 10, backgroundColor: colors.background, fontFamily: fonts.bold, fontSize: 15, color: colors.text, textAlign: 'right', outlineColor: colors.primary }}
            />
            <AppText color="accentText" style={{ fontSize: 14 }}>₪</AppText>
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <Box label={t.inContract} value={shekel(contract)} />
          <Box label={t.paid} value={shekel(paid)} />
          <Box label={t.leftToPay} value={shekel(contract - paid)} />
        </View>
        {olivia ? (
          <View style={{ flexDirection: 'row', gap: 8, backgroundColor: colors.headerCard, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 10 }}>
            <Icon name="heart" color={colors.taupe} size={16} />
            <AppText color="warmDark" style={{ flex: 1, fontSize: 13, lineHeight: 19 }}>{olivia}</AppText>
          </View>
        ) : null}
      </View>

      <View accessibilityLabel={t.payments} style={{ backgroundColor: colors.card, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 16, gap: 10 }}>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{t.payments}</AppText>
        {mine.map((p) => (
          <View key={p.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 8 }}>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: p.paid }}
              accessibilityLabel={fill(t.markPaid, { name: p.label })}
              onPress={() => togglePaid(p.id)}
              style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginStart: -6 }}
            >
              <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: p.paid ? colors.primary : colors.card, borderWidth: p.paid ? 0 : 1.8, borderColor: colors.taupe }}>
                {p.paid && <Icon name="check" color={colors.onPrimary} size={16} strokeWidth={2.6} />}
              </View>
            </Pressable>
            <View style={{ flex: 1 }}>
              <AppText style={{ fontFamily: fonts.semibold, fontSize: 15 }}>{p.label}</AppText>
              <AppText color="textSecondary" style={{ fontSize: 13 }}>
                {p.paid ? t.paidOn : fill(t.inCalendar, { date: p.date ? formatShortDate(p.date) : t.weddingDay })}
              </AppText>
            </View>
            <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{shekel(p.amount)}</AppText>
          </View>
        ))}
        <Pressable
          accessibilityRole="button"
          onPress={() => setAdding(true)}
          style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#C9B9A8', borderRadius: 14 }}
        >
          <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 15 }}>{t.addPayment}</AppText>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="link"
        onPress={() => router.push({ pathname: '/soon', params: { title: texts.home.tiles.budget } })}
        style={{ backgroundColor: colors.beige, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <View>
          <AppText color="accentText" style={{ fontSize: 13 }}>{t.mainBudget}</AppText>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>
            {fill(t.mainBudgetLine, { closed: shekel(allContract), planned: shekel(allPlanned) })}
          </AppText>
        </View>
        <Icon name="chevronLeft" color={colors.text} size={18} />
      </Pressable>

      <PaymentSheet taskId={taskId} visible={adding} onClose={() => setAdding(false)} onSave={addPayment} />
    </View>
  );
}
