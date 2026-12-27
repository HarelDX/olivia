import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, BackLink, Button, Screen } from '@/components/ui';
import { BudgetPanel } from '@/components/vendor/BudgetPanel';
import { ChecklistItemRow } from '@/components/vendor/ChecklistItemRow';
import { Chips } from '@/components/vendor/Chips';
import { DashedButton } from '@/components/vendor/DashedButton';
import { CloseVendorSheet } from '@/components/vendor/CloseVendorSheet';
import { ContractPanel } from '@/components/vendor/ContractPanel';
import { Stars } from '@/components/vendor/Stars';
import { SubTabs, type SubTab } from '@/components/vendor/SubTabs';
import { VendorFormSheet } from '@/components/vendor/VendorFormSheet';
import { VendorTaskHeader } from '@/components/vendor/VendorTaskHeader';
import { countDone, isItemDone } from '@/components/vendor/checklistLogic';
import { venueChecklist } from '@/content/checklists';
import { fill, texts } from '@/content/texts';
import { formatShortDate } from '@/lib/dates';
import { num, shekel } from '@/lib/money';
import type { Answers, Vendor } from '@/store/mockData';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.vendorTask;
const v = texts.venue;
const allItems = venueChecklist.flatMap((c) => c.items);

type Tab = 'list' | 'checklist' | 'compare' | 'budget' | 'contract';
const tabs: SubTab<Tab>[] = [
  { key: 'list', label: t.tabs.venues, icon: 'building' },
  { key: 'checklist', label: t.tabs.checklist, icon: 'checklist' },
  { key: 'compare', label: t.tabs.compare, icon: 'calculator' },
  { key: 'budget', label: t.tabs.budget, icon: 'coin' },
  { key: 'contract', label: t.tabs.contract, icon: 'doc' },
];

/** Numbers for the venue card and comparison table: checklist answers win over the first quote. */
function venueFacts(venue: Vendor, answers: Answers) {
  const a = answers[venue.id] ?? {};
  const ppp = Number(a.pricePerPlate?.answer) || venue.pricePerPlate || 0;
  const minimum = Number(a.minimum?.answer) || 0;
  const plates = Math.max(venue.guests ?? 0, minimum);
  const estimate = venue.price ?? ppp * plates;
  const ext = a.externalVendors?.answer;
  return {
    ppp,
    minimum,
    estimate,
    endTime: a.endTime?.note || a.endTime?.answer || '–',
    external: ext === 'כן' ? v.externalYes : ext === 'לא' ? v.externalNo : ext || '–',
    done: countDone(allItems, a),
  };
}

export default function VenueTask() {
  const params = useLocalSearchParams<{ tab?: Tab }>();
  const [tab, setTab] = useState<Tab>(params.tab ?? 'list');
  const store = useStore();
  const venues = store.vendors.filter((x) => x.taskId === 'venue');
  const totalChecks = allItems.length * venues.length;
  const doneChecks = venues.reduce((s, x) => s + countDone(allItems, store.answers[x.id]), 0);

  return (
    <Screen edges={['top']}>
      <BackLink label={texts.tasks.backToTasks} onPress={() => router.navigate('/plan')} />
      <VendorTaskHeader
        title={v.title}
        subtitle={v.subtitle}
        progressLabel={fill(t.checkedAll, { done: doneChecks, total: totalChecks, kind: v.kindPlural })}
        progress={totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0}
      />
      <SubTabs tabs={tabs} active={tab} onChange={setTab} />
      {tab === 'list' && <VenueList venues={venues} />}
      {tab === 'checklist' && <VenueChecklist venues={venues} />}
      {tab === 'compare' && <VenueCompare venues={venues} onClosed={() => setTab('budget')} />}
      {tab === 'budget' && <BudgetPanel taskId="venue" what={v.what} />}
      {tab === 'contract' && <ContractPanel taskId="venue" />}
    </Screen>
  );
}

function VenueList({ venues }: { venues: Vendor[] }) {
  const { answers, updateVendor } = useStore();
  const [adding, setAdding] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  return (
    <View style={{ gap: 10 }}>
      {venues.map((venue) => {
        const f = venueFacts(venue, answers);
        return (
          <View key={venue.id} style={{ backgroundColor: colors.card, borderRadius: 20, padding: 12, gap: 10 }}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ width: 92, height: 92, borderRadius: 14, backgroundColor: colors.beige, alignItems: 'center', justifyContent: 'center' }}>
                <AppText align="center" color="accentText" style={{ fontSize: 12 }}>{t.picture}</AppText>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <AppText style={{ flex: 1, fontFamily: fonts.bold, fontSize: 17 }}>{venue.name}</AppText>
                  <Pressable accessibilityRole="button" accessibilityLabel={t.options} onPress={() => setMenu(menu === venue.id ? null : venue.id)} style={{ minWidth: 44, minHeight: 32, alignItems: 'center' }}>
                    <AppText color="accentText" style={{ fontSize: 18 }}>⋯</AppText>
                  </Pressable>
                </View>
                <AppText color="textSecondary" style={{ fontSize: 13 }}>
                  {[venue.date ? formatShortDate(venue.date) : null, venue.guests ? fill(v.guests, { n: venue.guests }) : null].filter(Boolean).join(' · ')}
                </AppText>
                <AppText style={{ fontFamily: fonts.bold, fontSize: 19 }}>{fill(t.perPlate, { price: num(f.ppp) })}</AppText>
                <AppText color="textSecondary" style={{ fontSize: 13 }}>
                  {fill(t.status, { status: venue.status })} · {fill(t.checklistProgress, { done: f.done, total: allItems.length })}
                </AppText>
              </View>
            </View>
            {menu === venue.id && (
              <Chips
                options={t.vendorStatuses.slice(0, 2).map((s) => ({ key: s, label: s }))}
                value={venue.status}
                onChange={(s) => {
                  updateVendor(venue.id, { status: s });
                  setMenu(null);
                }}
              />
            )}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <AppText color="textSecondary" style={{ fontSize: 14 }}>{t.estimatedTotal}</AppText>
              <AppText style={{ fontFamily: fonts.bold, fontSize: 18 }}>{shekel(f.estimate)}</AppText>
            </View>
          </View>
        );
      })}
      <DashedButton label={t.addVenue} onPress={() => setAdding(true)} />
      <VendorFormSheet taskId="venue" visible={adding} onClose={() => setAdding(false)} />
    </View>
  );
}

function VenueChecklist({ venues }: { venues: Vendor[] }) {
  const { answers, setAnswer } = useStore();
  const [venueId, setVenueId] = useState(venues[0]?.id);
  const [openCat, setOpenCat] = useState(0);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const venue = venues.find((x) => x.id === venueId) ?? venues[0];
  if (!venue) return null;
  const a = answers[venue.id];
  const missingCritical = allItems.filter((it) => it.critical && !isItemDone(it, a?.[it.id]));

  return (
    <View style={{ gap: 10 }}>
      <Chips label={t.perVendorChecklist} options={venues.map((x) => ({ key: x.id, label: x.name }))} value={venue.id} onChange={(id) => { setVenueId(id); setOpenItem(null); }} />
      {missingCritical.length > 0 && (
        <View style={{ flexDirection: 'row', gap: 8, backgroundColor: colors.beige, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12 }}>
          <Icon name="heart" color={colors.taupe} size={16} />
          <AppText color="warmDark" style={{ flex: 1, fontSize: 13, lineHeight: 19 }}>
            {fill(t.criticalMissing, { items: missingCritical.map((x) => x.label).join(', ') })}
          </AppText>
        </View>
      )}
      {venueChecklist.map((cat, ci) => {
        const isOpen = openCat === ci;
        const done = countDone(cat.items, a);
        return (
          <View key={cat.name} style={{ backgroundColor: colors.card, borderRadius: 18, overflow: 'hidden' }}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              onPress={() => { setOpenCat(isOpen ? -1 : ci); setOpenItem(null); }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingHorizontal: 14 }}
            >
              <View style={{ flex: 1 }}>
                <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{cat.name}</AppText>
                <AppText color="textSecondary" style={{ fontSize: 13 }}>{fill(t.checkedOf, { done, total: cat.items.length })}</AppText>
              </View>
              <View style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}>
                <Icon name="chevronDown" color={colors.taupe} size={18} />
              </View>
            </Pressable>
            {isOpen && (
              <View style={{ paddingHorizontal: 14, borderTopWidth: 1, borderTopColor: colors.divider }}>
                {cat.items.map((it, ii) => (
                  <ChecklistItemRow
                    key={it.id}
                    item={it}
                    answer={a?.[it.id]}
                    open={openItem === it.id}
                    onToggleOpen={() => setOpenItem(openItem === it.id ? null : it.id)}
                    onChange={(patch) => setAnswer(venue.id, it.id, patch)}
                    last={ii === cat.items.length - 1}
                  />
                ))}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

function VenueCompare({ venues, onClosed }: { venues: Vendor[]; onClosed: () => void }) {
  const { answers, updateVendor, closeVendor, closed } = useStore();
  const [closing, setClosing] = useState(false);
  const facts = venues.map((x) => venueFacts(x, answers));
  const rows: { label: string; values: React.ReactNode[] }[] = [
    { label: v.compareRows.pricePerPlate, values: facts.map((f) => shekel(f.ppp)) },
    { label: v.compareRows.minimum, values: facts.map((f) => (f.minimum ? num(f.minimum) : '–')) },
    { label: v.compareRows.estimate, values: facts.map((f) => shekel(f.estimate)) },
    { label: v.compareRows.endTime, values: facts.map((f) => f.endTime) },
    { label: v.compareRows.externalVendors, values: facts.map((f) => f.external) },
    { label: v.compareRows.checklist, values: facts.map((f) => `${f.done}/${allItems.length}`) },
    { label: t.myRating, values: venues.map((x) => <Stars key={x.id} value={x.rating} onChange={(n) => updateVendor(x.id, { rating: n })} />) },
  ];

  // Olivia's note: first venue with an unchecked critical category.
  let note: string = t.compareAllGood;
  outer: for (const venue of venues) {
    for (const cat of venueChecklist) {
      if (cat.items.some((it) => it.critical && !isItemDone(it, answers[venue.id]?.[it.id]))) {
        note = fill(t.compareNote, { name: venue.name, category: cat.name });
        break outer;
      }
    }
  }
  const best = [...venues].sort((a, b) => b.rating - a.rating)[0];
  const cols = venues.length;

  return (
    <View style={{ gap: 12 }}>
      <View style={{ backgroundColor: colors.card, borderRadius: 18, overflow: 'hidden' }}>
        <View style={{ flexDirection: 'row', gap: 6, paddingVertical: 8, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: colors.divider }}>
          <View style={{ flex: 1.5 }} />
          {venues.map((x) => (
            <AppText key={x.id} align="center" numberOfLines={2} style={{ flex: 1, fontFamily: fonts.bold, fontSize: 14 }}>{x.name}</AppText>
          ))}
        </View>
        {rows.map((r, i) => (
          <View key={r.label} style={{ flexDirection: 'row', gap: 6, paddingVertical: 4, minHeight: 36, paddingHorizontal: 12, alignItems: 'center', backgroundColor: i % 2 ? colors.inputBackground : colors.card }}>
            <AppText color="mutedDark" style={{ flex: 1.5, fontSize: 14 }}>{r.label}</AppText>
            {r.values.map((val, j) => (
              <View key={j} style={{ flex: 1, alignItems: 'center' }}>
                {typeof val === 'string' ? <AppText align="center" style={{ fontFamily: fonts.bold, fontSize: cols > 2 ? 13 : 14 }}>{val}</AppText> : val}
              </View>
            ))}
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 10, backgroundColor: colors.beige, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 14 }}>
        <Icon name="heart" color={colors.taupe} size={18} />
        <AppText style={{ flex: 1, fontSize: 14, lineHeight: 20 }}>{note}</AppText>
      </View>
      <Button title={v.closeCta} onPress={() => setClosing(true)} disabled={venues.length === 0} />
      <CloseVendorSheet
        visible={closing}
        title={v.whichVenue}
        cta={v.closeCta}
        vendors={venues}
        initial={closed.venue[0] ?? best?.id}
        onClose={() => setClosing(false)}
        onPick={(id) => {
          closeVendor('venue', id);
          setClosing(false);
          onClosed();
        }}
      />
    </View>
  );
}
