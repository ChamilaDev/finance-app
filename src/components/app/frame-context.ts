import { createContext } from 'react'

/** What bottom sheets need from AppFrame. */
export interface Frame {
  /** Sheets render in here, above the screen and the tab bar. */
  overlay: HTMLElement
  /** Switch off taps, focus and scrolling on the screen behind an open sheet. */
  setContentInert: (inert: boolean) => void
}

export const FrameContext = createContext<Frame | null>(null)
