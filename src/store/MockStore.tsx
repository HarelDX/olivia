import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { allTasks } from '@/content/tasks';
import {
  sampleAnswers,
  sampleEvents,
  sampleGuests,
  samplePaymentPlan,
  sampleVendors,
  type Answer,
  type Answers,
  type CalendarEvent,
  type Guest,
  type Payment,
  type Vendor,
  type VendorTaskId,
} from './mockData';

export type Profile = {
  firstName: string;
  username: string;
  weddingDate: Date | null;
  dateIsEstimate: boolean;
  partnerName: string;
  guestEstimate: string | null;
  style: string | null;
  alreadyClosed: string[];
  calendarConnected: boolean;
};

type Store = {
  profile: Profile;
  updateProfile: (patch: Partial<Profile>) => void;
  doneTaskIds: Set<string>;
  toggleTask: (id: string, done?: boolean) => void;
  guests: Guest[];
  addGuest: (g: Omit<Guest, 'id'>) => void;
  events: CalendarEvent[];
  progress: number;
  daysToWedding: number | null;

  vendors: Vendor[];
  addVendor: (v: Omit<Vendor, 'id' | 'rating' | 'status'> & { status?: string }) => void;
  updateVendor: (id: string, patch: Partial<Vendor>) => void;
  answers: Answers;
  setAnswer: (vendorId: string, itemId: string, patch: Answer) => void;
  closed: Record<VendorTaskId, string[]>;
  closeVendor: (taskId: VendorTaskId, vendorId: string) => void;
  planned: Record<VendorTaskId, number>;
  setPlanned: (taskId: VendorTaskId, amount: number) => void;
  payments: Payment[];
  addPayment: (p: Omit<Payment, 'id'>) => void;
  togglePaid: (id: string) => void;
  scannedVendorIds: Set<string>;
  scanContract: (vendorId: string) => void;
  photoQuiz: string[] | null;
  setPhotoQuiz: (answers: string[] | null) => void;
};

const emptyProfile: Profile = {
  firstName: '',
  username: '',
  weddingDate: null,
  dateIsEstimate: false,
  partnerName: '',
  guestEstimate: null,
  style: null,
  alreadyClosed: [],
  calendarConnected: false,
};

const Ctx = createContext<Store | null>(null);

export function daysUntil(date: Date) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 86_400_000));
}

let seq = 0;
const newId = (p: string) => `${p}${Date.now()}${seq++}`;

export function MockStoreProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [doneTaskIds, setDone] = useState<Set<string>>(new Set());
  const [guests, setGuests] = useState<Guest[]>(sampleGuests);
  const [events, setEvents] = useState<CalendarEvent[]>(sampleEvents);
  const [vendors, setVendors] = useState<Vendor[]>(sampleVendors);
  const [answers, setAnswers] = useState<Answers>(sampleAnswers);
  const [closed, setClosed] = useState<Record<VendorTaskId, string[]>>({ venue: [], photo: [] });
  const [planned, setPlannedState] = useState<Record<VendorTaskId, number>>({ venue: 120000, photo: 25000 });
  const [payments, setPayments] = useState<Payment[]>([]);
  const [scannedVendorIds, setScanned] = useState<Set<string>>(new Set());
  const [photoQuiz, setPhotoQuiz] = useState<string[] | null>(null);

  const value = useMemo<Store>(() => {
    const progress = allTasks.length ? Math.round((doneTaskIds.size / allTasks.length) * 100) : 0;

    const toggleTask: Store['toggleTask'] = (id, done) =>
      setDone((prev) => {
        const next = new Set(prev);
        const shouldBeDone = done ?? !next.has(id);
        if (shouldBeDone) next.add(id);
        else next.delete(id);
        return next;
      });

    const addPayment: Store['addPayment'] = (p) => {
      const payment = { ...p, id: newId('pay') };
      setPayments((prev) => [...prev, payment]);
      if (!p.paid && p.date) {
        setEvents((prev) => [...prev, { id: newId('ev'), title: `תשלום ${p.label}`, date: p.date as Date, timeLabel: '10:00' }]);
      }
    };

    return {
      profile,
      updateProfile: (patch) => setProfile((p) => ({ ...p, ...patch })),
      doneTaskIds,
      toggleTask,
      guests,
      addGuest: (g) => setGuests((prev) => [...prev, { ...g, id: newId('g') }]),
      events,
      progress,
      daysToWedding: profile.weddingDate ? daysUntil(profile.weddingDate) : null,

      vendors,
      addVendor: (v) => setVendors((prev) => [...prev, { status: 'בבדיקה', ...v, id: newId('v'), rating: 0 }]),
      updateVendor: (id, patch) => setVendors((prev) => prev.map((v) => (v.id === id ? { ...v, ...patch } : v))),
      answers,
      setAnswer: (vendorId, itemId, patch) =>
        setAnswers((prev) => ({
          ...prev,
          [vendorId]: { ...prev[vendorId], [itemId]: { ...prev[vendorId]?.[itemId], ...patch } },
        })),
      closed,
      closeVendor: (taskId, vendorId) => {
        const vendor = vendors.find((v) => v.id === vendorId);
        if (!vendor || closed[taskId].includes(vendorId)) return;
        setClosed((prev) => ({ ...prev, [taskId]: taskId === 'venue' ? [vendorId] : [...prev[taskId], vendorId] }));
        setVendors((prev) => prev.map((v) => (v.id === vendorId ? { ...v, status: 'סגרנו' } : v)));
        toggleTask(taskId, true);
        let wedding = profile.weddingDate;
        if (taskId === 'venue' && vendor.date) {
          wedding = vendor.date;
          setProfile((p) => ({ ...p, weddingDate: vendor.date as Date, dateIsEstimate: false }));
        }
        const total = vendor.price ?? 0;
        if (total > 0) {
          setPayments((prev) => prev.filter((p) => p.taskId !== taskId || taskId === 'photo'));
          samplePaymentPlan(taskId, total, wedding).forEach((p) => addPayment({ ...p, label: `${p.label} – ${vendor.name}` }));
        }
      },
      planned,
      setPlanned: (taskId, amount) => setPlannedState((prev) => ({ ...prev, [taskId]: amount })),
      payments,
      addPayment,
      togglePaid: (id) => setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, paid: !p.paid } : p))),
      scannedVendorIds,
      scanContract: (vendorId) => setScanned((prev) => new Set(prev).add(vendorId)),
      photoQuiz,
      setPhotoQuiz,
    };
  }, [profile, doneTaskIds, guests, events, vendors, answers, closed, planned, payments, scannedVendorIds, photoQuiz]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside MockStoreProvider');
  return s;
}
