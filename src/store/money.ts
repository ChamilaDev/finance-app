import { ACCOUNTS, PEOPLE, TODAY, TRANSACTIONS, type AccountId, type Transaction } from '@/data/demo'
import { createSessionStore } from '@/store/session'

export interface SentTransfer extends Transaction {
  note: string
}

interface MoneyState {
  /** Transfers sent in this session, newest first. */
  sent: SentTransfer[]
  send: (personId: string, amount: number, note: string) => void
}

export const useMoney = createSessionStore<MoneyState>('money', (set) => ({
  sent: [],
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
}))

/** Every transaction, newest first, starting with transfers sent in this session. */
export const useTransactions = (): Transaction[] => {
  const sent = useMoney((s) => s.sent)
  return [...sent, ...TRANSACTIONS]
}

/** An account with its balance after the transfers sent in this session. They all leave from Everyday. */
export const useAccount = (id: AccountId) => {
  const sent = useMoney((s) => s.sent)
  const account = ACCOUNTS.find((a) => a.id === id) ?? ACCOUNTS[0]
  if (id !== 'all' && id !== 'everyday') return account
  return { ...account, balance: sent.reduce((balance, t) => balance + t.amount, account.balance) }
}
