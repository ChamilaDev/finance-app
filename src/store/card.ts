import { CARD_CONTROLS, CARD_LIMIT, type PaymentCard } from '@/data/demo'
import { createSessionStore } from '@/store/session'

export type CardId = PaymentCard['id']

interface CardState {
  cardId: CardId
  frozen: Record<CardId, boolean>
  /** Daily spending limit in dollars, shared by both cards. */
  dailyLimit: number
  /** On or off, by CARD_CONTROLS id. */
  controls: Record<string, boolean>
  selectCard: (cardId: CardId) => void
  setFrozen: (cardId: CardId, frozen: boolean) => void
  setDailyLimit: (dailyLimit: number) => void
  setControl: (id: string, on: boolean) => void
}

export const useCard = createSessionStore<CardState>('card', (set) => ({
  cardId: 'physical',
  frozen: { physical: false, virtual: false },
  dailyLimit: CARD_LIMIT.default,
  controls: Object.fromEntries(CARD_CONTROLS.map(({ id, on }) => [id, on])),
  selectCard: (cardId) => set({ cardId }),
  setFrozen: (cardId, frozen) => set((s) => ({ frozen: { ...s.frozen, [cardId]: frozen } })),
  setDailyLimit: (dailyLimit) => set({ dailyLimit }),
  setControl: (id, on) => set((s) => ({ controls: { ...s.controls, [id]: on } })),
}))
