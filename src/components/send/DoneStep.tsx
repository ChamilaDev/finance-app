import { motion, useReducedMotionConfig } from 'motion/react'
import { Button } from '@/components/ui/Button'
import type { Person } from '@/data/demo'
import { ease } from '@/lib/motion'
import { money } from '@/lib/utils'

export interface Receipt {
  to: Person
  amount: number
  note: string
}

interface DoneStepProps {
  receipt: Receipt
  onDone: () => void
  onAgain: () => void
}

export function DoneStep({ receipt: { to, amount, note }, onDone, onAgain }: DoneStepProps) {
  const reduced = useReducedMotionConfig()
  return (
    <div className="app-scroll">
      <div className="flex min-h-full flex-col items-center justify-center gap-3.5 px-6 pt-6 pb-[max(24px,env(safe-area-inset-bottom))] text-center">
        <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="var(--mint-soft)" />
          <circle cx="60" cy="60" r="38" fill="var(--mint)" className="origin-center animate-pop" />
          <motion.path
            d="M44 61l11 11 22-24"
            fill="none"
            stroke="var(--bg)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 0.3, ease, opacity: { duration: 0, delay: 0.3 } }}
          />
        </svg>
        <h2 role="status" className="text-[26px] leading-[1.2] font-semibold tracking-[-.025em] text-balance">
          Sent <span className="num">{money(amount)}</span> to {to.full}
        </h2>
        <p className="max-w-full text-[13.5px] break-words text-tx-3">
          {note ? `“${note}” · arrived just now` : 'Arrived just now'}
        </p>
        <div className="mt-[18px] flex w-full flex-col gap-2.5">
          <Button onClick={onDone}>Done</Button>
          <Button variant="dark" onClick={onAgain}>
            Send again
          </Button>
        </div>
      </div>
    </div>
  )
}
