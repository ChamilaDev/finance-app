import {
  ACCOUNTS,
  BUDGETS,
  CATEGORIES,
  DAILY_SPEND,
  LIMIT_STEP,
  MONTH,
  PEOPLE,
  TODAY,
  TRANSACTIONS,
  type AccountId,
  type CategoryId,
  type Transaction,
} from '@/data/demo'
import { createSessionStore } from '@/store/session'

export interface SentTransfer extends Transaction {
  note: string
}

interface MoneyState {
  /** Transfers sent in this session, newest first. */
  sent: SentTransfer[]
  /** Categories the user changed, by transaction id. */
  overrides: Record<string, CategoryId>
  /** Ids of transactions switched off in "Count in budgets". */
  excluded: string[]
  /** Monthly limits the user changed. */
  limits: Partial<Record<CategoryId, number>>
  send: (personId: string, amount: number, note: string) => void
  setCategory: (txId: string, category: CategoryId) => void
  setCounted: (txId: string, counted: boolean) => void
  setLimit: (category: CategoryId, limit: number) => void
}

export const useMoney = createSessionStore<MoneyState>('money', (set) => ({
  sent: [],
  overrides: {},
  excluded: [],
  limits: {},
  send: (personId, amount, note) => {
    const person = PEOPLE.find((p) => p.id === personId)
    if (!person) return
    set((s) => ({
      sent: [
        {
          id: `sent-${s.sent.length + 1}`,
          day: 'Today',
          date: TODAY.iso,
          name: person.full,
          category: 'transfer',
          amount: -amount,
          time: 'Just now',
          initials: person.initials,
          note,
        },
        ...s.sent,
      ],
    }))
  },
  setCategory: (txId, category) => set((s) => ({ overrides: { ...s.overrides, [txId]: category } })),
  setCounted: (txId, counted) =>
    set((s) => {
      const others = s.excluded.filter((id) => id !== txId)
      return { excluded: counted ? others : [...others, txId] }
    }),
  setLimit: (category, limit) =>
    set((s) => ({ limits: { ...s.limits, [category]: Math.max(LIMIT_STEP, limit) } })),
}))

/** Sums are done in whole cents, so they stay exact. */
const cents = (n: number) => Math.round(n * 100)

/** Every transaction with the user's categories, newest first, starting with transfers sent in this session. */
export const useTransactions = (): (Transaction & { note?: string })[] => {
  const sent = useMoney((s) => s.sent)
  const overrides = useMoney((s) => s.overrides)
  return [...sent, ...TRANSACTIONS].map((tx) => ({ ...tx, category: overrides[tx.id] ?? tx.category }))
}

/** An account with its balance after the transfers sent in this session. They all leave from Everyday. */
export const useAccount = (id: AccountId) => {
  const sent = useMoney((s) => s.sent)
  const account = ACCOUNTS.find((a) => a.id === id) ?? ACCOUNTS[0]
  if (id !== 'all' && id !== 'everyday') return account
  return { ...account, balance: sent.reduce((total, t) => total + cents(t.amount), cents(account.balance)) / 100 }
}

/**
 * December's budget. Starts from the demo totals, then moves individual transactions between categories (or out of the
 * budget) to match what the user changed, so the total, the categories and the calendar always agree.
 */
export const useBudget = () => {
  const { sent, overrides, excluded, limits } = useMoney()

  const spentCents = new Map(BUDGETS.map((b) => [b.category, cents(b.spent)]))
  const dayCents = DAILY_SPEND.map(cents)
  const move = (category: CategoryId, tx: Transaction, amount: number) => {
    if (!CATEGORIES[category].budgeted) return
    spentCents.set(category, (spentCents.get(category) ?? 0) + amount)
    dayCents[Number(tx.date.slice(-2)) - 1] += amount
  }
  for (const tx of [...sent, ...TRANSACTIONS]) {
    if (tx.amount > 0) continue
    const amount = cents(-tx.amount)
    move(tx.category, tx, -amount)
    if (!excluded.includes(tx.id)) move(overrides[tx.id] ?? tx.category, tx, amount)
  }

  const categories = BUDGETS.map(({ category, limit }) => ({
    category,
    spent: (spentCents.get(category) ?? 0) / 100,
    limit: limits[category] ?? limit,
  }))
  const spent = categories.reduce((sum, c) => sum + cents(c.spent), 0)
  const limit = categories.reduce((sum, c) => sum + cents(c.limit), 0)
  const left = limit - spent

  return {
    categories,
    /** Spending per day; index 0 is the 1st. */
    daily: dayCents.map((c) => c / 100),
    spent: spent / 100,
    limit: limit / 100,
    /** Below zero when over budget. */
    left: left / 100,
    /** Rounded down, so spending it every day never goes over. */
    perDay: Math.floor(Math.max(0, left) / MONTH.daysLeft) / 100,
  }
}
