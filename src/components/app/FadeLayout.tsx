import { Outlet } from 'react-router-dom'
import { Layer } from '@/components/app/Layer'
import { baseScreen } from '@/lib/motion'

/** Screens outside the tabs (Welcome, not found): fade in and out. */
export function FadeLayout() {
  return (
    <Layer variants={baseScreen}>
      <Outlet />
    </Layer>
  )
}
