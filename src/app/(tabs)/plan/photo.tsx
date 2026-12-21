import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Icon } from '@/components/icons/Icon';
import { AppText, BackLink, Button, Screen } from '@/components/ui';
import { BudgetPanel } from '@/components/vendor/BudgetPanel';
import { ChecklistItemRow } from '@/components/vendor/ChecklistItemRow';
import { Chips } from '@/components/vendor/Chips';
import { CloseVendorSheet } from '@/components/vendor/CloseVendorSheet';
import { ContractPanel } from '@/components/vendor/ContractPanel';
import { DashedButton } from '@/components/vendor/DashedButton';
import { Stars } from '@/components/vendor/Stars';
import { SubTabs, type SubTab } from '@/components/vendor/SubTabs';
import { VendorFormSheet } from '@/components/vendor/VendorFormSheet';
import { VendorTaskHeader } from '@/components/vendor/VendorTaskHeader';
import { countDone, isItemDone } from '@/components/vendor/checklistLogic';
import { photoChecklist, photoItemsFor, photoSharedChecklist, photoTypeLabels, type PhotoVendorType } from '@/content/checklists';
import { fill, texts } from '@/content/texts';
import { shekel } from '@/lib/money';
import type { Vendor } from '@/store/mockData';
import { useStore } from '@/store/MockStore';
import { colors, fonts } from '@/theme';

const t = texts.vendorTask;
const p = texts.photo;
const types = Object.keys(photoTypeLabels) as PhotoVendorType[];

type Stage = 'quiz' | 'advice' | 'tabs';
type Tab = 'vendors' | 'checklist' | 'compare' | 'budget' | 'contract';
const tabs: SubTab<Tab>[] = [
  { key: 'vendors', label: t.tabs.vendors, icon: 'people' },
  { key: 'checklist', label: t.tabs.checklist, icon: 'checklist' },
  { key: 'compare', label: t.tabs.compare, icon: 'calculator' },
  { key: 'budget', label: t.tabs.budget, icon: 'coin' },
  { key: 'contract', label: t.tabs.contract, icon: 'doc' },
];

export default function PhotoTask() {
  const { photoQuiz } = useStore();
  const [stage, setStage] = useState<Stage>(photoQuiz ? 'tabs' : 'quiz');
  const [tab, setTab] = useState<Tab>('vendors');
  const back = <BackLink label={texts.tasks.backToTasks} onPress={() => router.navigate('/plan')} />;

  if (stage === 'quiz') return <Quiz back={back} onDone={() => setStage('advice')} />;
  if (stage === 'advice') return <Advice back={back} onStart={() => setStage('tabs')} onChange={() => setStage('quiz')} />;

  return (
    <Screen edges={['top']}>
      {back}
      <VendorTaskHeader title={p.title} subtitle={p.subtitle} />
      <SubTabs tabs={tabs} active={tab} onChange={setTab} />
      {tab === 'vendors' && <Vendors />}
      {tab === 'checklist' && <Checklist />}
      {tab === 'compare' && <Compare onClosed={() => setTab('budget')} />}
      {tab === 'budget' && <BudgetPanel taskId="photo" what={p.what} />}
      {tab === 'contract' && <ContractPanel taskId="photo" />}
    </Screen>
  );
}

// ---- "אוליביה עוזרת לבחור" ----

function Quiz({ back, onDone }: { back: React.ReactNode; onDone: () => void }) {
  const { photoQuiz, setPhotoQuiz } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(photoQuiz ?? []);
  const q = p.questions[step];
  const chosen = answers[step];

  const next = () => {
    if (step < p.questions.length - 1) setStep(step + 1);
    else {
      setPhotoQuiz(answers);
      onDone();
    }
  };

  return (
    <Screen
      edges={['top']}
      footer={
        <>
          <Button title={p.next} disabled={!chosen} onPress={next} />
          {step > 0 && <Button title="חזרה" variant="link" onPress={() => setStep(step - 1)} />}
        </>
      }
    >
      {back}
      <VendorTaskHeader title={p.title} subtitle={p.subtitle} />
      <View style={{ gap: 8 }}>
        <AppText color="textSecondary" style={{ fontSize: 14 }}>{fill(p.quizStep, { n: step + 1 })}</AppText>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {p.questions.map((_, i) => (
            <View key={i} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i <= step ? colors.primary : colors.track }} />
          ))}
        </View>
      </View>
      <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 22, lineHeight: 30 }}>{q.q}</AppText>
      <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
        {q.options.map((o) => {
          const on = chosen === o;
          return (
            <Pressable
              key={o}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => setAnswers((prev) => Object.assign([...prev], { [step]: o }))}
              style={{ minHeight: 56, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 18, backgroundColor: colors.card, borderWidth: on ? 2 : 1, borderColor: on ? colors.primary : colors.line }}
            >
              <AppText style={{ fontFamily: fonts.semibold, fontSize: 17 }}>{o}</AppText>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

type Rec = { type: PhotoVendorType; badge: string; because: string };

/** Recommendation from the 4 answers. Badges are the storyboard's; the reasoning is a first draft. */
function recommend(a: string[]): Rec[] {
  const [want = '', , fun = '', save = ''] = a;
  const [album, film, insta, all] = p.questions[0].options;
  const noFun = p.questions[2].options[3];
  const saving = save === p.questions[3].options[2];
  const b = p.recBadges;
  const photo = want === album || want === all || !saving;
  const video = want === film || want === all;
  return [
    { type: 'photographer', badge: photo ? b.recommended : b.ifBudget, because: want },
    { type: 'video', badge: video ? (photo ? b.sameTeam : b.recommended) : b.ifBudget, because: want },
    { type: 'social', badge: want === insta ? b.recommended : want === all && !saving ? b.bonus : b.ifBudget, because: want },
    { type: 'attraction', badge: fun === noFun ? b.notNeeded : saving ? b.ifBudget : b.bonus, because: fun },
  ];
}

function Advice({ back, onStart, onChange }: { back: React.ReactNode; onStart: () => void; onChange: () => void }) {
  const { photoQuiz } = useStore();
  const [why, setWhy] = useState<PhotoVendorType | null>(null);
  const recs = recommend(photoQuiz ?? []);
  return (
    <Screen
      edges={['top']}
      footer={
        <>
          <Button title={p.startSearch} onPress={onStart} />
          <Button title={p.changeAnswers} variant="link" onPress={onChange} />
        </>
      }
    >
      {back}
      <View style={{ gap: 2 }}>
        <AppText color="textSecondary" style={{ fontSize: 14 }}>{p.quizHeader}</AppText>
        <AppText accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26 }}>{p.adviceTitle}</AppText>
      </View>
      <View style={{ backgroundColor: colors.headerCard, borderRadius: 22, padding: 16 }}>
        <AppText color="warmDark" style={{ fontSize: 16, lineHeight: 24 }}>{p.adviceQuote}</AppText>
      </View>
      <View style={{ gap: 8 }}>
        {recs.map((r) => (
          <View key={r.type} style={{ backgroundColor: colors.card, borderRadius: 18, paddingVertical: 10, paddingHorizontal: 14, gap: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{p.recTypes[r.type]}</AppText>
                <AppText color="accentText" style={{ fontSize: 13, fontFamily: fonts.semibold }}>{r.badge}</AppText>
              </View>
              <Button title={p.why} variant="secondary" size="medium" accessibilityState={{ expanded: why === r.type }} onPress={() => setWhy(why === r.type ? null : r.type)} />
            </View>
            {why === r.type && r.because ? (
              <AppText color="textSecondary" style={{ fontSize: 14 }}>{fill(p.whyBecause, { answer: r.because })}</AppText>
            ) : null}
          </View>
        ))}
      </View>
    </Screen>
  );
}

// ---- Tabs ----

function TypeFilter({ value, onChange, withAll }: { value: string; onChange: (k: string) => void; withAll?: boolean }) {
  const options = [...(withAll ? [{ key: 'all', label: p.all }] : []), ...types.map((k) => ({ key: k, label: photoTypeLabels[k] }))];
  return <Chips options={options} value={value} onChange={onChange} filled />;
}

function Vendors() {
  const { vendors } = useStore();
  const [filter, setFilter] = useState('all');
  const [adding, setAdding] = useState(false);
  const mine = vendors.filter((x) => x.taskId === 'photo' && (filter === 'all' || x.type === filter));
  return (
    <View style={{ gap: 10 }}>
      <TypeFilter value={filter} onChange={setFilter} withAll />
      {mine.map((x) => (
        <View key={x.id} style={{ backgroundColor: colors.card, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 14, gap: 4 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{x.name}</AppText>
            <View style={{ paddingVertical: 3, paddingHorizontal: 10, borderRadius: 10, backgroundColor: colors.beige }}>
              <AppText color="warmDark" style={{ fontFamily: fonts.bold, fontSize: 12 }}>{photoTypeLabels[x.type as PhotoVendorType]}</AppText>
            </View>
          </View>
          {x.includes ? <AppText color="textSecondary" style={{ fontSize: 14 }}>{x.includes}</AppText> : null}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <AppText style={{ fontFamily: fonts.bold, fontSize: 18 }}>{x.price ? shekel(x.price) : p.priceTbd}</AppText>
            <AppText color="textSecondary" style={{ fontSize: 13 }}>{fill(t.status, { status: x.status })}</AppText>
          </View>
        </View>
      ))}
      <DashedButton label={t.addVendor} onPress={() => setAdding(true)} />
      <VendorFormSheet taskId="photo" visible={adding} onClose={() => setAdding(false)} defaultType={filter === 'all' ? 'photographer' : (filter as PhotoVendorType)} />
    </View>
  );
}

function Checklist() {
  const { vendors, answers, setAnswer } = useStore();
  const [type, setType] = useState<PhotoVendorType>('photographer');
  const [openItem, setOpenItem] = useState<string | null>(null);
  const ofType = vendors.filter((x) => x.taskId === 'photo' && x.type === type);
  const [vendorId, setVendorId] = useState<string | undefined>(ofType[0]?.id);
  const vendor = ofType.find((x) => x.id === vendorId) ?? ofType[0];

  const section = (title: string, items: typeof photoSharedChecklist, showCount: boolean) => (
    <View style={{ backgroundColor: colors.card, borderRadius: 18, paddingHorizontal: 14, paddingTop: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <AppText style={{ fontFamily: fonts.bold, fontSize: 16 }}>{title}</AppText>
        {showCount && vendor ? (
          <AppText color="accentText" style={{ fontSize: 13 }}>{fill(texts.tasks.progressOf, { done: countDone(items, answers[vendor.id]), total: items.length })}</AppText>
        ) : null}
      </View>
      {items.map((it, i) => (
        <ChecklistItemRow
          key={it.id}
          item={it}
          answer={vendor ? answers[vendor.id]?.[it.id] : undefined}
          open={openItem === it.id}
          onToggleOpen={() => setOpenItem(openItem === it.id ? null : it.id)}
          onChange={(patch) => vendor && setAnswer(vendor.id, it.id, patch)}
          last={i === items.length - 1}
        />
      ))}
    </View>
  );

  return (
    <View style={{ gap: 10 }}>
      <TypeFilter value={type} onChange={(k) => { setType(k as PhotoVendorType); setVendorId(undefined); setOpenItem(null); }} />
      {!vendor ? (
        <AppText color="textSecondary" align="center" style={{ paddingVertical: 12 }}>{p.noVendorsOfType}</AppText>
      ) : (
        <>
          {ofType.length > 1 && <Chips options={ofType.map((x) => ({ key: x.id, label: x.name }))} value={vendor.id} onChange={setVendorId} />}
          {section(vendor.name, photoChecklist[type], true)}
          {section(p.shared, photoSharedChecklist, false)}
        </>
      )}
    </View>
  );
}

function Compare({ onClosed }: { onClosed: () => void }) {
  const { vendors, answers, updateVendor, closeVendor } = useStore();
  const [type, setType] = useState<PhotoVendorType>('photographer');
  const [closing, setClosing] = useState(false);
  const ofType = vendors.filter((x) => x.taskId === 'photo' && x.type === type);
  const items = photoItemsFor(type);
  const missing = ofType.find((x) => items.some((it) => it.critical && !isItemDone(it, answers[x.id]?.[it.id])));
  const note = missing ? fill(t.compareNote, { name: missing.name, category: items.find((it) => it.critical)?.label ?? '' }) : t.compareAllGood;
  const rows: { label: string; values: (v: Vendor) => React.ReactNode }[] = [
    { label: p.compareRows.price, values: (v) => (v.price ? shekel(v.price) : '–') },
    { label: p.compareRows.includes, values: (v) => v.includes ?? '–' },
    { label: texts.venue.compareRows.checklist, values: (v) => `${countDone(items, answers[v.id])}/${items.length}` },
    { label: t.myRating, values: (v) => <Stars value={v.rating} onChange={(n) => updateVendor(v.id, { rating: n })} /> },
  ];

  return (
    <View style={{ gap: 12 }}>
      <TypeFilter value={type} onChange={(k) => setType(k as PhotoVendorType)} />
      {ofType.length === 0 ? (
        <AppText color="textSecondary" align="center" style={{ paddingVertical: 12 }}>{p.noVendorsOfType}</AppText>
      ) : (
        <>
          <View style={{ backgroundColor: colors.card, borderRadius: 18, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', gap: 6, paddingVertical: 8, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: colors.divider }}>
              <View style={{ flex: 1.2 }} />
              {ofType.map((x) => (
                <AppText key={x.id} align="center" numberOfLines={2} style={{ flex: 1, fontFamily: fonts.bold, fontSize: 14 }}>{x.name}</AppText>
              ))}
            </View>
            {rows.map((r, i) => (
              <View key={r.label} style={{ flexDirection: 'row', gap: 6, paddingVertical: 4, minHeight: 36, paddingHorizontal: 12, alignItems: 'center', backgroundColor: i % 2 ? colors.inputBackground : colors.card }}>
                <AppText color="mutedDark" style={{ flex: 1.2, fontSize: 14 }}>{r.label}</AppText>
                {ofType.map((x) => {
                  const val = r.values(x);
                  return (
                    <View key={x.id} style={{ flex: 1, alignItems: 'center' }}>
                      {typeof val === 'string' ? <AppText align="center" style={{ fontFamily: fonts.bold, fontSize: 13 }}>{val}</AppText> : val}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 10, backgroundColor: colors.beige, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 14 }}>
            <Icon name="heart" color={colors.taupe} size={18} />
            <AppText style={{ flex: 1, fontSize: 14, lineHeight: 20 }}>{note}</AppText>
          </View>
          <Button title={p.closeCta} onPress={() => setClosing(true)} />
        </>
      )}
      <CloseVendorSheet
        visible={closing}
        title={p.whichVendor}
        cta={p.closeCta}
        vendors={ofType}
        initial={[...ofType].sort((a, b) => b.rating - a.rating)[0]?.id}
        onClose={() => setClosing(false)}
        onPick={(id) => {
          closeVendor('photo', id);
          setClosing(false);
          onClosed();
        }}
      />
    </View>
  );
}
