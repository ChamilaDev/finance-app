import { Navigate, Route, Routes } from 'react-router-dom'
import { forceDesktop, useIsPhone } from '@/lib/device'
import { Activity } from '@/pages/Activity'
import { Budgets } from '@/pages/Budgets'
import { Card } from '@/pages/Card'
import { Goals } from '@/pages/Goals'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { Send } from '@/pages/Send'
import { Showcase } from '@/pages/Showcase'
import { Split } from '@/pages/Split'
import { Welcome } from '@/pages/Welcome'

/** "/": phones go straight into the app, everyone else sees the Showcase. */
function Entry() {
  const phone = useIsPhone()
  return phone && !forceDesktop() ? <Navigate to="/app" replace /> : <Showcase />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/app">
        <Route index element={<Welcome />} />
        <Route path="home" element={<Home />} />
        <Route path="activity" element={<Activity />} />
        <Route path="budgets" element={<Budgets />} />
        <Route path="card" element={<Card />} />
        <Route path="send" element={<Send />} />
        <Route path="split" element={<Split />} />
        <Route path="goals" element={<Goals />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
