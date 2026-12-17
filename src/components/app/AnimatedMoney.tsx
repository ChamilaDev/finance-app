import { useReducedMotionConfig } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { COUNT_UPDATE_MS, easeOutCubic } from '@/lib/motion'
import { money } from '@/lib/utils'

/** An amount that counts from its old value to the new one when it changes. */
export function AnimatedMoney({ value, format = money }: { value: number; format?: (value: number) => string }) {
  const shown = useAnimatedNumber(value)
  return (
    <>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  )
}

function useAnimatedNumber(target: number) {
  const reduced = useReducedMotionConfig()
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (from === target) return
    const duration = reduced ? 0 : COUNT_UPDATE_MS
    const start = performance.now()
    let frame = 0
    const step = (now: number) => {
      const progress = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1
      current.current = progress < 1 ? from + (target - from) * easeOutCubic(progress) : target
      setShown(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, reduced])

  return shown
}
