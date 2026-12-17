import { ArrowUp, ScanFace } from 'lucide-react'
import { motion } from 'motion/react'
import { type ReactNode, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { FaceIdScan } from '@/components/app/FaceIdScan'
import { Logo } from '@/components/app/Logo'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Ring } from '@/components/ui/Ring'
import { ACCOUNTS, GOALS, MONTH } from '@/data/demo'
import { rise, stagger } from '@/lib/motion'
import { cn, dollars, money } from '@/lib/utils'
import { useApp } from '@/store/app'
import { toast } from '@/store/toast'

export function Welcome() {
  const navigate = useNavigate()
  const signIn = useApp((s) => s.signIn)
  // Only checked on arrival: signing in here navigates by itself, so this screen can fade out normally
  const [alreadySignedIn] = useState(() => useApp.getState().signedIn)
  const [scanning, setScanning] = useState(false)

  if (alreadySignedIn) return <Navigate to="/app/home" replace />

  const enter = () => {
    signIn()
    void navigate('/app/home', { replace: true })
  }

  return (
    <>
      <main className="app-scroll" inert={scanning}>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex min-h-full flex-col px-[22px] pt-[max(28px,env(safe-area-inset-top))] pb-[max(30px,env(safe-area-inset-bottom))] [@media(max-height:740px)]:pt-[max(18px,env(safe-area-inset-top))] [@media(max-height:740px)]:pb-[max(14px,env(safe-area-inset-bottom))]"
        >
          <motion.div variants={rise} className="flex items-center justify-between">
            <span className="flex items-center gap-[9px] text-[19px] font-bold tracking-[-.03em]">
              <Logo />
              Fathom
            </span>
            <span className="lbl">Demo</span>
          </motion.div>

          <FloatingCards />

          <motion.h1 variants={rise} className="mt-[22px] text-4xl leading-[1.05] font-bold tracking-[-.04em]">
            Know where every dollar goes, <span className="font-normal text-cream italic">before it goes.</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-2.5 text-tx-2">
            Budgets that update as you spend, bills split in two taps, and savings that grow on their own.
          </motion.p>

          <motion.div variants={rise} className="mt-auto flex flex-col gap-2.5 pt-5">
            <Button onClick={() => setScanning(true)}>
              <ScanFace size={20} strokeWidth={1.7} aria-hidden="true" />
              Sign in with Face ID
            </Button>
            <Button variant="dark" onClick={enter}>
              Try the demo account
            </Button>
            <Button
              variant="dark"
              size="sm"
              className="self-center bg-transparent text-tx-3"
              onClick={() => toast('Demo only. Use Face ID or the demo account.')}
            >
              Use passcode instead
            </Button>
          </motion.div>
        </motion.div>
      </main>
      {scanning && <FaceIdScan onDone={enter} />}
    </>
  )
}

/** Decoration only. Shrinks on short screens so the sign-in buttons stay in view. */
function FloatingCards() {
  const [whole, cents] = money(ACCOUNTS[0].balance).split('.')
  const used = MONTH.spent / MONTH.budget
  const goal = GOALS[0]
  const saved = goal.saved / goal.target

  return (
    <div
      aria-hidden="true"
      className="mt-3.5 h-[330px] flex-none [@media(max-height:740px)]:h-[182px] [@media(min-height:741px)_and_(max-height:810px)]:h-[264px]"
    >
      <div className="relative h-[330px] origin-top [@media(max-height:740px)]:scale-55 [@media(min-height:741px)_and_(max-height:810px)]:scale-80">
        <FloatingCard place="top-2.5 left-1.5 w-[236px] -rotate-4" seconds={6} delay={1} className="p-4">
          <span className="lbl">Total balance</span>
          <div className="big mt-2 text-[30px]">
            {whole}
            <span className="text-xl text-tx-3">.{cents}</span>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-mint">
            <ArrowUp size={12} strokeWidth={1.7} />
            <span>
              <span className="num">$2,600</span> in this week
            </span>
          </div>
        </FloatingCard>

        <FloatingCard place="top-[100px] right-1 w-[170px] rotate-5" seconds={7} delay={1.4} className="bg-card-2 p-3.5">
          <Ring value={used} size={72} stroke={9} color="var(--mint)" />
          <b className="mt-2 block text-[13.5px]">
            <span className="num">{Math.round(used * 100)}%</span> of budget
          </b>
          <span className="text-xs text-tx-3">
            <span className="num">{MONTH.daysLeft}</span> days left
          </span>
        </FloatingCard>

        <FloatingCard place="bottom-1 left-[34px] w-[250px] -rotate-1" seconds={6.5} delay={1.8} className="px-4 py-3.5">
          <div className="flex items-center justify-between">
            <b className="text-[13.5px]">{goal.name}</b>
            <span className="num text-xs text-tx-2">{Math.round(saved * 100)}%</span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-card-2">
            <div className="h-full rounded-full bg-sun" style={{ width: `${saved * 100}%` }} />
          </div>
          <span className="mt-2 block text-xs text-tx-3">
            <span className="num">{dollars(goal.saved)}</span> of <span className="num">{dollars(goal.target)}</span> saved
          </span>
        </FloatingCard>
      </div>
    </div>
  )
}

interface FloatingCardProps {
  place: string
  seconds: number
  delay: number
  className: string
  children: ReactNode
}

/** Three layers, one transform each: the outer div is placed and tilted, the middle rises in, the card bobs. */
function FloatingCard({ place, seconds, delay, className, children }: FloatingCardProps) {
  return (
    <div className={cn('absolute', place)}>
      <motion.div variants={rise}>
        <Card
          className={cn('animate-float', className)}
          style={{ animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
        >
          {children}
        </Card>
      </motion.div>
    </div>
  )
}
