import { Outlet } from 'react-router-dom'
import { Layer } from '@/components/app/Layer'
import { pushScreen } from '@/lib/motion'

/** Send, Split and Goals: slide in over the tabs from the right, with no tab bar. */
export function PushLayout() {
  return (
    <Layer variants={pushScreen} className="z-10 shadow-pop">
      <Outlet />
    </Layer>
  )
}
