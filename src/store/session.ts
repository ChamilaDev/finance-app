import { create, type StateCreator } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

const PREFIX = 'fathom-'
const resets = new Set<() => void>()

/** A zustand store kept in sessionStorage, so it survives a refresh but each visit starts fresh. resetAll() clears it. */
export function createSessionStore<T>(name: string, init: StateCreator<T, [['zustand/persist', unknown]]>) {
  const store = create<T>()(
    persist(init, { name: PREFIX + name, storage: createJSONStorage(() => sessionStorage) }),
  )
  resets.add(() => store.setState(store.getInitialState(), true))
  return store
}

/** Put every store back to the demo defaults, including stores whose screen hasn't been loaded yet. */
export function resetAll() {
  resets.forEach((reset) => reset())
  Object.keys(sessionStorage)
    .filter((key) => key.startsWith(PREFIX))
    .forEach((key) => sessionStorage.removeItem(key))
}
