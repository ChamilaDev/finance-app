import { AnimatePresence } from 'motion/react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Layer } from '@/components/app/Layer'
import { tabIndex } from '@/components/app/screens'
import { TabBar } from '@/components/app/TabBar'
import { baseScreen, tabScreen } from '@/lib/motion'
import { usePrevious } from '@/lib/use-previous'

/** Home, Activity, Budgets and Card: the screen changes, the tab bar stays put. */
export function TabLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const index = tabIndex(pathname)
  const direction = index >= (usePrevious(index) ?? index) ? 1 : -1

  return (
    <Layer variants={baseScreen}>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <Layer key={index} variants={tabScreen}>
            {outlet}
          </Layer>
        </AnimatePresence>
      </div>
      <TabBar />
    </Layer>
  )
}
