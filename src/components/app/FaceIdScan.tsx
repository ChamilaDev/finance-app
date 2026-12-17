import { motion, useReducedMotionConfig } from 'motion/react'
import { useEffect, useEffectEvent, useState } from 'react'
import { USER } from '@/data/demo'
import { backdrop, ease, FACE_SCAN_MS } from '@/lib/motion'

/** How long "Welcome back" stays up, including the check drawing itself. */
const WELCOME_MS = 1100

/** Full-screen pretend Face ID: scans, shows a check, then calls onDone. Starts as soon as it is rendered. */
export function FaceIdScan({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionConfig()
  const [done, setDone] = useState(false)
  const finish = useEffectEvent(onDone)

  useEffect(() => {
    const timer = done
      ? setTimeout(() => finish(), WELCOME_MS)
      : setTimeout(() => setDone(true), reduced ? 0 : FACE_SCAN_MS)
    return () => clearTimeout(timer)
  }, [done, reduced])

  return (
    <motion.div
      variants={backdrop}
      initial="hidden"
      animate="show"
      className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-[22px] bg-bg/97"
    >
      <svg width="150" height="150" viewBox="0 0 150 150" fill="none" strokeLinecap="round" aria-hidden="true" className="animate-pop">
        <path
          d="M10 45V22a12 12 0 0 1 12-12h23M105 10h23a12 12 0 0 1 12 12v23M140 105v23a12 12 0 0 1-12 12h-23M45 140H22a12 12 0 0 1-12-12v-23"
          strokeWidth="5"
          className="transition-[stroke] duration-300"
          stroke={done ? 'var(--mint)' : 'var(--cream)'}
        />
        {done ? (
          <motion.path
            d="M48 77l18 18 36-40"
            stroke="var(--mint)"
            strokeWidth="7"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduced ? 0 : 0.5, ease }}
          />
        ) : (
          <>
            <path d="M58 58v6M92 58v6M75 58v20h-5M60 96c9 7 21 7 30 0" stroke="var(--cream)" strokeWidth="3" opacity=".8" />
            <rect x="24" y="30" width="102" height="3" rx="1.5" fill="var(--mint)" opacity=".8" className="animate-scan" />
          </>
        )}
      </svg>
      <p role="status" className="text-lg font-semibold tracking-[-.015em]">
        {done ? `Welcome back, ${USER.first}` : 'Looking for your face…'}
      </p>
    </motion.div>
  )
}
