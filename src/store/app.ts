import type { AccountId } from '@/data/demo'
import { createSessionStore, resetAll } from '@/store/session'

interface AppState {
  signedIn: boolean
  hideBalances: boolean
  accountId: AccountId
  tipDismissed: boolean
  signIn: () => void
  toggleHideBalances: () => void
  setAccount: (accountId: AccountId) => void
  dismissTip: () => void
  /** Clears every store, not just this one. */
  reset: () => void
}

export const useApp = createSessionStore<AppState>('app', (set) => ({
  signedIn: false,
  hideBalances: false,
  accountId: 'all',
  tipDismissed: false,
  signIn: () => set({ signedIn: true }),
  toggleHideBalances: () => set((s) => ({ hideBalances: !s.hideBalances })),
  setAccount: (accountId) => set({ accountId }),
  dismissTip: () => set({ tipDismissed: true }),
  reset: resetAll,
}))
