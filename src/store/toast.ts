import { create } from 'zustand'

interface ToastState {
  /** A new id per call, so repeating a message restarts the timer. */
  current: { id: number; message: string } | null
}

export const useToast = create<ToastState>(() => ({ current: null }))

/** Show a message at the bottom of the app. */
export const toast = (message: string): void =>
  useToast.setState((s) => ({ current: { id: (s.current?.id ?? 0) + 1, message } }))

export const clearToast = (id: number): void =>
  useToast.setState((s) => (s.current?.id === id ? { current: null } : s))
