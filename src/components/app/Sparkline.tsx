import { motion, useReducedMotionConfig } from 'motion/react'
import { useId } from 'react'
import { SPARKLINE } from '@/data/demo'
import { ease } from '@/lib/motion'

const WIDTH = 350
const HEIGHT = 70

/** 30-day balance line. Give it a key per account so it draws in again on a switch. */
export function Sparkline({ shift }: { shift: number }) {
  const fill = useId()
  const reduced = useReducedMotionConfig()
  const points = SPARKLINE.map((y, i) => [(i * WIDTH) / (SPARKLINE.length - 1), Math.max(4, y + shift)] as const)
  const line = 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y}`).join(' L')
  const endY = points[points.length - 1][1]
  const after = (duration: number, delay: number) => (reduced ? { duration: 0 } : { duration, delay, ease })

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label="Balance over the last 30 days, rising"
      className="mt-0.5 block w-full overflow-visible"
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--mint)" stopOpacity=".25" />
          <stop offset="1" stopColor="var(--mint)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L${WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`}
        fill={`url(#${fill})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={after(1, 0.6)}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--mint)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={after(1.6, 0.2)}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={after(0.3, 1.2)} fill="var(--mint)">
        <circle cx={WIDTH} cy={endY} r="4" className="origin-center animate-ping [animation-duration:2s] [transform-box:fill-box]" />
        <circle cx={WIDTH} cy={endY} r="4" />
      </motion.g>
    </svg>
  )
}
