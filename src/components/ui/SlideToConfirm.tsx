import { ArrowRight, LoaderCircle } from 'lucide-react'
import { animate, motion, useDragControls, useMotionValue, useReducedMotionConfig, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { SLIDE_CONFIRM_AT, spring } from '@/lib/motion'
import { cn } from '@/lib/utils'

const KNOB = 52

interface SlideToConfirmProps {
  /** Shown on the track, e.g. "Slide to send". */
  label: string
  /** Shown once confirmed, e.g. "Sending…". */
  busyLabel: string
  /** Full description of what will happen, for screen readers. */
  description: string
  onConfirm: () => void
}

/** Drag the knob along the track to confirm, or press Enter or Space on it. Confirms once; remount it to use it again. */
export function SlideToConfirm({ label, busyLabel, description, onConfirm }: SlideToConfirmProps) {
  const reduced = useReducedMotionConfig()
  const controls = useDragControls()
  const track = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const [confirmed, setConfirmed] = useState(false)
  const x = useMotionValue(0)
  const fill = useTransform(x, (value) => value + KNOB + 12) // 6px either side of the knob
  const fillOpacity = useTransform(x, [0, 24], [0, 1])
  const labelOpacity = useTransform(x, [0, 140], [1, 0])

  const slideTo = (target: number) => animate(x, target, reduced ? { duration: 0 } : spring)
  const end = () => (rail.current?.offsetWidth ?? KNOB) - KNOB

  const confirm = () => {
    if (confirmed) return
    setConfirmed(true)
    controls.cancel()
    slideTo(end())
    onConfirm()
  }

  // The bottom sheet around this can be dragged down. Keep it from moving while the knob is dragged sideways.
  useEffect(() => {
    const element = track.current
    const stop = (event: PointerEvent) => event.stopPropagation()
    element?.addEventListener('pointerdown', stop)
    return () => element?.removeEventListener('pointerdown', stop)
  }, [])

  return (
    <div ref={track} className="relative h-16 touch-none overflow-hidden rounded-2xl bg-card select-none">
      <motion.div aria-hidden="true" style={{ width: fill, opacity: fillOpacity }} className="absolute inset-y-0 left-0 rounded-2xl bg-mint/18" />
      <motion.span
        aria-hidden="true"
        style={{ opacity: confirmed ? 1 : labelOpacity }}
        className="absolute inset-0 grid place-items-center text-[13.5px] font-semibold text-tx-2"
      >
        {confirmed ? busyLabel : label}
      </motion.span>
      <span role="status" className="sr-only">
        {confirmed && busyLabel}
      </span>
      <div ref={rail} className="absolute inset-1.5">
        <motion.button
          type="button"
          aria-label={description}
          aria-disabled={confirmed}
          drag={confirmed ? false : 'x'}
          dragControls={controls}
          dragConstraints={rail}
          dragElastic={0}
          dragMomentum={false}
          onDrag={() => {
            if (x.get() >= end() * SLIDE_CONFIRM_AT) confirm()
          }}
          onDragEnd={() => {
            if (!confirmed) slideTo(0)
          }}
          // detail is 0 for the keyboard and screen readers. A plain tap doesn't count: it has to be a slide.
          onClick={(event) => {
            if (event.detail === 0) confirm()
          }}
          style={{ x, width: KNOB, height: KNOB }}
          className={cn(
            'grid cursor-grab place-items-center rounded-[17px] bg-mint text-bg active:cursor-grabbing',
            !confirmed && 'animate-pulse-mint',
          )}
        >
          {confirmed ? (
            <LoaderCircle size={22} strokeWidth={1.7} aria-hidden="true" className="animate-spin" />
          ) : (
            <ArrowRight size={22} strokeWidth={1.7} aria-hidden="true" />
          )}
        </motion.button>
      </div>
    </div>
  )
}
