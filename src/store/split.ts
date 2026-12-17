import { SPLIT_DEFAULT } from '@/data/demo'
import { createSessionStore } from '@/store/session'

export type SplitMode = 'equal' | 'custom'

export interface Split {
  /** Ids of the people sharing the bill. You are always included. */
  people: string[]
  mode: SplitMode
  /** Custom shares in cents, by person id or "you". Null until the first change. */
  custom: Record<string, number> | null
  sent: boolean
  /** Ids of people who have paid back. */
  paid: string[]
  reminded: boolean
}

interface SplitState {
  /** One split per transaction, so a second bill starts fresh. */
  splits: Record<string, Split>
  update: (txId: string, change: Partial<Split>) => void
}

const NEW_SPLIT: Split = {
  people: SPLIT_DEFAULT.with,
  mode: 'equal',
  custom: null,
  sent: false,
  paid: [],
  reminded: false,
}

export const useSplitStore = createSessionStore<SplitState>('split', (set) => ({
  splits: {},
  update: (txId, change) =>
    set((s) => ({ splits: { ...s.splits, [txId]: { ...NEW_SPLIT, ...s.splits[txId], ...change } } })),
}))

export const useSplit = (txId: string): Split => useSplitStore((s) => s.splits[txId] ?? NEW_SPLIT)

/** Everyone's share in cents. Equal shares are rounded to the cent and you take whatever is left over. */
export function splitShares(total: number, { people, mode, custom }: Split): Record<string, number> {
  if (mode === 'custom' && custom) return custom
  const each = Math.round(total / (people.length + 1))
  return { you: total - each * people.length, ...Object.fromEntries(people.map((id) => [id, each])) }
}
