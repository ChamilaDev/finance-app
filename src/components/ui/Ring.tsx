import { motion, useReducedMotionConfig } from 'motion/react'
import type { ReactNode } from 'react'
import { ease, RING_MS } from '@/lib/motion'

interface RingProps {
  /** Progress from 0 to 1. Anything over 1 shows a full ring. */
  value: number
  size?: number
  stroke?: number
  color?: string
  /** Describes the ring to screen readers. Leave out when the text beside it already says the same. */
  label?: string
  /** Shown in the middle, e.g. "89%". */
  children?: ReactNode
}

export function Ring({ value, size = 86, stroke = 10, color = 'var(--cream)', label, children }: RingProps) {
  const reduced = useReducedMotionConfig()
  const centre = size / 2
  const r = (size - stroke) / 2 - 3
  const circumference = 2 * Math.PI * r
  const progress = Math.min(1, Math.max(0, value))

  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="relative grid flex-none place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle cx={centre} cy={centre} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        {progress > 0 && (
          <motion.circle
            cx={centre}
            cy={centre}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * (1 - progress) }}
            transition={{ duration: reduced ? 0 : RING_MS / 1000, ease }}
          />
        )}
      </svg>
      <span className="num relative font-medium" style={{ fontSize: Math.round(size * 0.175) }}>
        {children}
      </span>
    </div>
  )
}
