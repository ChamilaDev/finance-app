import { useSyncExternalStore } from 'react'

/** Phones are detected by capability (small touch screen), never by user agent. */
const phoneQuery = window.matchMedia('(max-width: 600px) and (pointer: coarse)')

export const isPhone = (): boolean => phoneQuery.matches

const subscribe = (onChange: () => void) => {
  phoneQuery.addEventListener('change', onChange)
  return () => phoneQuery.removeEventListener('change', onChange)
}

/** isPhone() that re-renders when the answer changes. */
export const useIsPhone = (): boolean => useSyncExternalStore(subscribe, isPhone)

const hasFlag = (name: string) => new URLSearchParams(window.location.search).get(name) === '1'

// Read once at load: moving from /app?embed=1 to /app/home drops the query, but the app is still in the phone frame.
const embedded = hasFlag('embed')

/** True inside the Showcase iframe (/app?embed=1). */
export const isEmbed = (): boolean => embedded

/** ?desktop=1 on "/" shows the Showcase even on a phone. */
export const forceDesktop = (): boolean => hasFlag('desktop')
