import { useState } from 'react'

/** The last value that was different from the current one. */
export function usePrevious<T>(value: T): T | undefined {
  const [state, setState] = useState<{ current: T; previous?: T }>({ current: value })
  if (state.current !== value) setState({ current: value, previous: state.current })
  return state.previous
}
