import { createContext } from 'react'

/** False once the screen has started to animate out. Bottom sheets use it to close along with their screen. */
export const LayerActiveContext = createContext(true)
