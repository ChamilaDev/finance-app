import { useReducedMotionConfig } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { COUNT_SWITCH_MS, COUNT_UP_MS, easeOutCubic } from '@/lib/motion'
import { money } from '@/lib/utils'

interface BalanceCounterProps {
  /** Counting starts again when this changes. */
  accountId: string
  name: string
  balance: number
  hidden: boolean
}

export function BalanceCounter({ accountId, name, balance, hidden }: BalanceCounterProps) {
  const shown = useCountUp(balance, accountId)
  const [whole, cents] = money(shown).split('.')

  return (
    <div>
      <div aria-hidden="true" className="big text-[44px]">
        {hidden ? '$•,•••' : whole}
        {!hidden && <span className="text-[28px] text-tx-3">.{cents}</span>}
      </div>
      {/* Only the final figure is announced, not every step of the count */}
      <span className="sr-only" aria-live="polite">
        {name}: {hidden ? 'balance hidden' : money(balance)}
      </span>
    </div>
  )
}

/** Counts from 0 to the target: slower on first load, quicker each time the key changes. */
function useCountUp(target: number, key: string) {
  const reduced = useReducedMotionConfig()
  const [shown, setShown] = useState(reduced ? target : 0)
  const lastKey = useRef(key)

  useEffect(() => {
    const duration = reduced ? 0 : lastKey.current === key ? COUNT_UP_MS : COUNT_SWITCH_MS
    lastKey.current = key
    const start = performance.now()
    let frame = 0
    const step = (now: number) => {
      const progress = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1
      setShown(target * easeOutCubic(progress))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, key, reduced])

  return shown
}
