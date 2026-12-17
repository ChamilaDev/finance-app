import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Chip } from '@/components/ui/Chip'
import { onScreenChange } from '@/lib/preview'

const SCREEN = { width: 390, height: 844 }
const BEZEL = 12
const BODY = { width: SCREEN.width + BEZEL * 2, height: SCREEN.height + BEZEL * 2 }
/** Window height left free for the chips and the space around the phone. */
const SPARE_HEIGHT = 80
const SPARE_WIDTH = 48
/** On very short windows the page scrolls instead of the phone becoming unreadable. */
const MIN_SCALE = 0.5

const SCREENS = [
  { label: 'Home', path: '/app/home' },
  { label: 'Activity', path: '/app/activity' },
  { label: 'Budgets', path: '/app/budgets' },
  { label: 'Card', path: '/app/card' },
  { label: 'Send', path: '/app/send' },
  { label: 'Split', path: '/app/split' },
  { label: 'Goals', path: '/app/goals' },
]

const onResize = (listener: () => void) => {
  window.addEventListener('resize', listener)
  return () => window.removeEventListener('resize', listener)
}

const getScale = () =>
  Math.min(
    1,
    (window.innerWidth - SPARE_WIDTH) / BODY.width,
    Math.max(MIN_SCALE, (window.innerHeight - SPARE_HEIGHT) / BODY.height),
  )

/** The app running live in a phone, with chips that jump to each screen. */
export function PhoneFrame() {
  const iframe = useRef<HTMLIFrameElement>(null)
  const scale = useSyncExternalStore(onResize, getScale)
  const [current, setCurrent] = useState('/app')

  useEffect(() => onScreenChange(setCurrent), [])

  // replace() rather than a new src: the browser's Back button isn't filled with chip taps,
  // and a chip still works when the visitor has since moved to another screen inside the phone
  const open = (path: string) => iframe.current?.contentWindow?.location.replace(`${path}?embed=1`)

  return (
    <div className="flex flex-col items-center gap-3.5">
      {/* A transform doesn't change layout size, so this box takes up the scaled size */}
      <div style={{ width: BODY.width * scale, height: BODY.height * scale }}>
        <div
          className="origin-top-left rounded-[56px] bg-[#0b0a09] shadow-[0_0_0_1px_var(--line-2),0_50px_100px_-20px_rgb(0_0_0/.8),0_20px_50px_rgb(0_0_0/.45)]"
          style={{ ...BODY, padding: BEZEL, transform: `scale(${scale})` }}
        >
          {/* color-scheme: light keeps the empty frame see-through until the app has loaded, instead of flashing white */}
          <iframe
            ref={iframe}
            src="/app?embed=1"
            title="Fathom app preview"
            className="block rounded-[44px] border-0 [color-scheme:light]"
            style={SCREEN}
          />
        </div>
      </div>
      <div role="group" aria-label="Show a screen in the phone" className="flex flex-wrap justify-center gap-x-1.5 gap-y-2.5">
        {SCREENS.map(({ label, path }) => (
          <Chip key={path} selected={current === path} onClick={() => open(path)} className="px-3 text-[13px]">
            {label}
          </Chip>
        ))}
      </div>
    </div>
  )
}
