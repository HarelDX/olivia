import { useState } from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, Button } from '@/components/ui';
import { fill, texts } from '@/content/texts';
import { sampleContractFindings, type VendorTaskId } from '@/store/mockData';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';
import { Chips } from './Chips';

const t = texts.vendorTask;

/**
 * "אוליביה בודקת": mockup of the contract scan. The real flow (camera / PDF →
 * Edge Function → Claude) comes in the backend stage; here a tap shows sample findings.
 */
export function ContractPanel({ taskId }: { taskId: VendorTaskId }) {
  const { vendors, closed, scannedVendorIds, scanContract } = useStore();
  const mine = vendors.filter((v) => v.taskId === taskId);
  const preferred = mine.find((v) => closed[taskId].includes(v.id)) ?? mine[0];
  const [vendorId, setVendorId] = useState(preferred?.id);
  const vendor = mine.find((v) => v.id === vendorId) ?? preferred;
  if (!vendor) return null;
  const scanned = scannedVendorIds.has(vendor.id);
  const findings = sampleContractFindings[taskId](vendor.name);

  return (
    <View style={{ gap: 12 }}>
      {mine.length > 1 && (
        <Chips label={t.pickVendor} options={mine.map((v) => ({ key: v.id, label: v.name }))} value={vendor.id} onChange={setVendorId} />
      )}

      {!scanned ? (
        <View style={{ backgroundColor: colors.card, borderRadius: 18, padding: 16, gap: 12, alignItems: 'center' }}>
          <View style={{ width: 64, height: 64, borderRadius: 18, backgroundColor: colors.headerCard, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="doc" color={colors.primary} size={32} strokeWidth={1.5} />
          </View>
          <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{fill(t.contractOf, { name: vendor.name })}</AppText>
          <AppText align="center" color="textSecondary" style={{ fontSize: 14, lineHeight: 21 }}>{t.scanIntro}</AppText>
          <Button title={t.scanCta} onPress={() => scanContract(vendor.id)} style={{ alignSelf: 'stretch' }} />
        </View>
      ) : (
        <>
          <View style={{ backgroundColor: colors.card, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: colors.headerCard, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="doc" color={colors.primary} size={22} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{fill(t.contractOf, { name: vendor.name })}</AppText>
              <AppText color="textSecondary" style={{ fontSize: 13 }}>{t.scannedToday}</AppText>
            </View>
            <Button title={t.scanAgain} variant="secondary" size="medium" onPress={() => scanContract(vendor.id)} />
          </View>
          <View style={{ backgroundColor: colors.card, borderRadius: 18, paddingVertical: 8, paddingHorizontal: 14 }}>
            <AppText color="accentText" style={{ fontFamily: fonts.bold, fontSize: 15, paddingTop: 4 }}>{t.oliviaChecked}</AppText>
            {findings.map((f, i) => (
              <View key={f.title} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start', paddingVertical: 9, borderBottomWidth: i === findings.length - 1 ? 0 : 1, borderBottomColor: colors.divider }}>
                <View
                  accessible
                  accessibilityLabel={f.ok ? t.ok : t.toCheck}
                  style={{ width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: f.ok ? colors.primary : '#F3D9B8' }}
                >
                  {f.ok ? (
                    <Icon name="check" color={colors.onPrimary} size={15} strokeWidth={2.6} />
                  ) : (
                    <AppText style={{ color: '#7A4A12', fontFamily: fonts.bold, fontSize: 15, lineHeight: 18 }}>!</AppText>
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <AppText style={{ fontFamily: fonts.bold, fontSize: 15 }}>{f.title}</AppText>
                  <AppText color="mutedDark" style={{ fontSize: 13 }}>{f.detail}</AppText>
                </View>
              </View>
            ))}
          </View>
        </>
      )}
      <AppText align="center" style={{ fontSize: 12, color: '#6E6259' }}>{t.legal}</AppText>
    </View>
  );
}
