import { AnimatePresence } from 'motion/react'
import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AppFrame } from '@/components/app/AppFrame'
import { FadeLayout } from '@/components/app/FadeLayout'
import { PushLayout } from '@/components/app/PushLayout'
import { isPushed, isTab } from '@/components/app/screens'
import { TabLayout } from '@/components/app/TabLayout'
import { Toast } from '@/components/ui/Toast'
import { reportScreen } from '@/lib/preview'
import { usePrevious } from '@/lib/use-previous'
import { Activity } from '@/pages/Activity'
import { Budgets } from '@/pages/Budgets'
import { Card } from '@/pages/Card'
import { Goals } from '@/pages/Goals'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { Send } from '@/pages/Send'
import { Split } from '@/pages/Split'
import { Welcome } from '@/pages/Welcome'

/** Everything under /app: the frame, the toast and the animated screens. */
export function AppShell() {
  const location = useLocation()
  const { pathname } = location
  const previous = usePrevious(pathname)
  const over = isPushed(pathname) || (previous !== undefined && isPushed(previous))

  useEffect(() => reportScreen(pathname), [pathname])

  return (
    <AppFrame toast={<Toast aboveTabs={isTab(pathname)} />}>
      <AnimatePresence initial={false} custom={over}>
        {/* Passing location keeps a leaving screen on its own route while it animates out. All tabs share one key,
            so TabLayout stays mounted and animates between them itself. */}
        <Routes key={isTab(pathname) ? 'tabs' : pathname} location={location}>
          <Route element={<TabLayout />}>
            <Route path="home" element={<Home />} />
            <Route path="activity" element={<Activity />} />
            <Route path="budgets" element={<Budgets />} />
            <Route path="card" element={<Card />} />
          </Route>
          <Route element={<PushLayout />}>
            <Route path="send" element={<Send />} />
            <Route path="split" element={<Split />} />
            <Route path="goals" element={<Goals />} />
          </Route>
          <Route element={<FadeLayout />}>
            <Route index element={<Welcome />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </AppFrame>
  )
}
