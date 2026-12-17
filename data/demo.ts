// Fathom demo data. Copy to src/data/demo.ts. Every figure here is made up and internally consistent:
// December spending = sum(BUDGETS.spent) = sum(DAILY_SPEND) = sum(WEEKS) = 2146.80 of a 2400 budget.

export const TODAY = { iso: '2026-12-15', label: 'Tuesday, 15 December', day: 15, daysInMonth: 31 } as const;

export const USER = { first: 'Nimali', last: 'Fernando', initials: 'NF', handle: '@nimali' } as const;

export type AccountId = 'all' | 'everyday' | 'savings' | 'joint';
export interface Account { id: AccountId; name: string; chip: string; balance: number; delta: number; sparkShift: number }
export const ACCOUNTS: Account[] = [
  { id: 'all', name: 'All accounts', chip: 'All accounts', balance: 18038.55, delta: 1214.30, sparkShift: 0 },
  { id: 'everyday', name: 'Everyday', chip: 'Everyday', balance: 4182.40, delta: 842.10, sparkShift: 6 },
  { id: 'savings', name: 'Savings', chip: 'Savings', balance: 12650.00, delta: 300.00, sparkShift: -4 },
  { id: 'joint', name: 'Joint · with Asel', chip: 'Joint', balance: 1206.15, delta: 72.20, sparkShift: 10 }
];
/** 30 points, SVG y values in a 350×60 box (lower = higher balance). Add the account's sparkShift, min 4. */
export const SPARKLINE = [52, 50, 54, 49, 47, 51, 45, 44, 46, 40, 42, 38, 41, 36, 33, 37, 32, 30, 34, 29, 26, 30, 24, 22, 25, 18, 20, 15, 17, 12];

export type CategoryId = 'eating' | 'groceries' | 'transport' | 'bills' | 'shopping' | 'fun' | 'income' | 'transfer';
export interface Category { id: CategoryId; name: string; short: string; color: string; soft: string; budgeted: boolean }
export const CATEGORIES: Record<CategoryId, Category> = {
  eating: { id: 'eating', name: 'Eating out', short: 'EO', color: '#ff8a6b', soft: 'rgba(255,138,107,.14)', budgeted: true },
  groceries: { id: 'groceries', name: 'Groceries', short: 'GR', color: '#7fd4a4', soft: 'rgba(127,212,164,.14)', budgeted: true },
  transport: { id: 'transport', name: 'Transport', short: 'TR', color: '#86b7ff', soft: 'rgba(134,183,255,.14)', budgeted: true },
  bills: { id: 'bills', name: 'Bills', short: 'BL', color: '#f2c46b', soft: 'rgba(242,196,107,.14)', budgeted: true },
  shopping: { id: 'shopping', name: 'Shopping', short: 'SH', color: '#c3a6ff', soft: 'rgba(195,166,255,.14)', budgeted: true },
  fun: { id: 'fun', name: 'Fun', short: 'FN', color: '#f29ccf', soft: 'rgba(242,156,207,.14)', budgeted: true },
  income: { id: 'income', name: 'Income', short: 'IN', color: '#7fd4a4', soft: 'rgba(127,212,164,.14)', budgeted: false },
  transfer: { id: 'transfer', name: 'Transfer', short: 'TF', color: '#bdb6a8', soft: 'rgba(189,182,168,.12)', budgeted: false }
};

export interface Transaction { id: string; day: string; date: string; name: string; category: CategoryId; amount: number; time: string; initials: string }
/** Newest first. Negative = money out. The first three ($87.15) are today's spending. */
export const TRANSACTIONS: Transaction[] = [
  { id: 't1', day: 'Today', date: '2026-12-15', name: 'Kopi Corner', category: 'eating', amount: -4.80, time: '8:12 am', initials: 'KC' },
  { id: 't2', day: 'Today', date: '2026-12-15', name: 'FreshMart', category: 'groceries', amount: -62.35, time: '7:40 am', initials: 'FM' },
  { id: 't3', day: 'Today', date: '2026-12-15', name: 'Metro card top-up', category: 'transport', amount: -20.00, time: '7:31 am', initials: 'MT' },
  { id: 't4', day: 'Yesterday', date: '2026-12-14', name: 'Salary · Northwind Labs', category: 'income', amount: 2600.00, time: '9:00 am', initials: 'NL' },
  { id: 't5', day: 'Yesterday', date: '2026-12-14', name: 'Pizza Napoli', category: 'eating', amount: -38.40, time: '8:47 pm', initials: 'PN' },
  { id: 't6', day: 'Yesterday', date: '2026-12-14', name: 'Asel Perera', category: 'transfer', amount: 45.00, time: '6:02 pm', initials: 'AP' },
  { id: 't7', day: 'Sun 13 Dec', date: '2026-12-13', name: 'City Power', category: 'bills', amount: -86.20, time: 'Direct debit', initials: 'CP' },
  { id: 't8', day: 'Sun 13 Dec', date: '2026-12-13', name: 'Streamly', category: 'fun', amount: -12.99, time: 'Subscription', initials: 'ST' },
  { id: 't9', day: 'Sun 13 Dec', date: '2026-12-13', name: 'Sunday Market', category: 'groceries', amount: -23.10, time: '10:15 am', initials: 'SM' },
  { id: 't10', day: 'Sat 12 Dec', date: '2026-12-12', name: 'Threadline', category: 'shopping', amount: -54.00, time: 'Online', initials: 'TL' },
  { id: 't11', day: 'Sat 12 Dec', date: '2026-12-12', name: 'Ride share', category: 'transport', amount: -11.40, time: '11:52 pm', initials: 'RS' }
];

export const MONTH = { label: 'December', spent: 2146.80, moneyIn: 5245.00, budget: 2400, safeToSpendToday: 15.82, daysLeft: 16 } as const;

export const WEEKS = [
  { label: '1–7', amount: 1021.00 },
  { label: '8–14', amount: 1038.65 },
  { label: '15–21', amount: 87.15, current: true },
  { label: '22–31', amount: 0 }
];

/** Spending per day, 1–15 December 2026 (index 0 = Dec 1, a Tuesday). Max is 560. */
export const DAILY_SPEND = [560, 48.2, 36.5, 71.9, 120.4, 88.6, 95.4, 64.3, 410, 57.6, 88.9, 65.4, 122.3, 230.15, 87.15];
/** Column of Dec 1 in a Monday-first week grid (0 = Mon). */
export const DEC_FIRST_COL = 1;

export interface Budget { category: CategoryId; spent: number; limit: number }
export const BUDGETS: Budget[] = [
  { category: 'groceries', spent: 412.00, limit: 500 },
  { category: 'eating', spent: 286.00, limit: 250 },
  { category: 'transport', spent: 148.00, limit: 200 },
  { category: 'bills', spent: 980.00, limit: 1000 },
  { category: 'shopping', spent: 214.00, limit: 300 },
  { category: 'fun', spent: 106.80, limit: 150 }
];
export const LIMIT_STEP = 25;

export interface Person { id: string; first: string; full: string; initials: string; color: string; account: string }
export const PEOPLE: Person[] = [
  { id: 'asel', first: 'Asel', full: 'Asel Perera', initials: 'AP', color: '#86b7ff', account: 'Fathom · @asel' },
  { id: 'maya', first: 'Maya', full: 'Maya Silva', initials: 'MS', color: '#c3a6ff', account: 'Fathom · @maya.s' },
  { id: 'tharindu', first: 'Tharindu', full: 'Tharindu Wijesekara', initials: 'TW', color: '#f2c46b', account: 'Bank account ···· 2290' },
  { id: 'mum', first: 'Mum', full: 'Mum', initials: 'M', color: '#7fd4a4', account: 'Fathom · @kumari' },
  { id: 'ishan', first: 'Ishan', full: 'Ishan Rodrigo', initials: 'IR', color: '#ff8a6b', account: 'Bank account ···· 7714' }
];
export const SEND_DEFAULT = { to: 'asel', amount: '40', note: 'Pizza on Sunday', from: 'everyday' as AccountId, quick: [10, 25, 50] };

export const SPLIT_DEFAULT = { txId: 't5', with: ['asel', 'maya', 'tharindu'], candidates: ['asel', 'maya', 'tharindu', 'ishan'], customStep: 1, paidAfterMs: 1800 };

export interface PaymentCard { id: 'physical' | 'virtual'; label: string; kind: string; last4: string; number: string; cvc: string; expiry: string; bg: string; fg: string }
/** Fake numbers for the demo only. */
export const CARDS: PaymentCard[] = [
  { id: 'physical', label: 'Physical', kind: 'Debit', last4: '4821', number: '4532 9015 6620 4821', cvc: '602', expiry: '09/29', bg: '#2a2724', fg: '#efe6d2' },
  { id: 'virtual', label: 'Virtual', kind: 'Virtual · Online only', last4: '7350', number: '5304 1188 2207 7350', cvc: '318', expiry: '03/28', bg: '#efe6d2', fg: '#1a1814' }
];
export const CARD_LIMIT = { min: 100, max: 2000, step: 50, default: 800, usedToday: 87.15, revealSeconds: 30 };
export const CARD_CONTROLS = [
  { id: 'online', title: 'Online payments', detail: 'Shops and subscriptions on the web', mark: 'WEB', on: true },
  { id: 'contactless', title: 'Contactless', detail: 'Tap to pay up to $100', mark: 'TAP', on: true },
  { id: 'atm', title: 'Cash withdrawals', detail: 'ATMs, worldwide', mark: 'ATM', on: false }
];

export interface Goal { id: string; name: string; saved: number; target: number; monthly: number; by: string; color: string; autoSave: boolean }
export const GOALS: Goal[] = [
  { id: 'japan', name: 'Japan, April', saved: 2480, target: 4000, monthly: 380, by: 'Apr 2027', color: '#f2c46b', autoSave: true },
  { id: 'emergency', name: 'Emergency fund', saved: 6000, target: 9000, monthly: 250, by: 'Dec 2027', color: '#7fd4a4', autoSave: true },
  { id: 'laptop', name: 'New laptop', saved: 780, target: 1800, monthly: 150, by: 'Jul 2027', color: '#86b7ff', autoSave: false }
];
export const GOALS_MONTH = { addedThisMonth: 300, roundUps: 14.37, roundUpsGoal: 'japan', topUps: [25, 50, 100] };

export const money = (n: number, signed = false): string =>
  (signed && n > 0 ? '+' : n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
