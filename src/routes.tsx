import { Navigate, Route, Routes } from 'react-router-dom'
import { AppFrame } from '@/components/app/AppFrame'
import { AppShell } from '@/components/app/AppShell'
import { forceDesktop, useIsPhone } from '@/lib/device'
import { NotFound } from '@/pages/NotFound'
import { Showcase } from '@/pages/Showcase'

/** "/": phones go straight into the app, everyone else sees the Showcase. */
function Entry() {
  const phone = useIsPhone()
  return phone && !forceDesktop() ? <Navigate to="/app" replace /> : <Showcase />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/app/*" element={<AppShell />} />
      <Route
        path="*"
        element={
          <AppFrame>
            <NotFound />
          </AppFrame>
        }
      />
    </Routes>
  )
}
