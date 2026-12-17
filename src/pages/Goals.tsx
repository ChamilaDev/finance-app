import { ChevronDown, PiggyBank, Plus } from 'lucide-react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
import { AnimatedMoney } from '@/components/app/AnimatedMoney'
import { NewGoalForm } from '@/components/app/NewGoalForm'
import { ScreenHeader } from '@/components/app/ScreenHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { IconButton } from '@/components/ui/IconButton'
import { Ring } from '@/components/ui/Ring'
import { Sheet } from '@/components/ui/Sheet'
import { Switch } from '@/components/ui/Switch'
import { GOALS, GOALS_MONTH } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { ease, rise, stagger } from '@/lib/motion'
import { cn, dollars, money } from '@/lib/utils'
import { type GoalProgress, useGoals, useGoalsStore } from '@/store/goals'
import { toast } from '@/store/toast'

export function Goals() {
  const { goals, total, addedThisMonth } = useGoals()
  const addGoal = useGoalsStore((s) => s.addGoal)
  const [openId, setOpenId] = useState<string | null>(GOALS[0].id)
  const [creating, setCreating] = useState(false)

  return (
    <>
      <ScreenHeader
        title="Savings goals"
        action={
          <IconButton aria-label="New goal" onClick={() => setCreating(true)}>
            <Plus size={20} strokeWidth={1.7} aria-hidden="true" />
          </IconButton>
        }
      />
      <motion.main layoutScroll className="app-scroll">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4 px-5 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]"
        >
          <motion.div variants={rise} className="flex flex-col gap-1.5">
            <span className="lbl">Saved across goals</span>
            <span className="big text-[42px]" aria-live="polite">
              <AnimatedMoney value={total} format={dollars} />
            </span>
            <span className="text-xs text-tx-3">
              <span className="num">+{dollars(addedThisMonth)}</span> this month
            </span>
          </motion.div>

          <motion.div variants={rise}>
            <RoundUps />
          </motion.div>

          <LayoutGroup>
            {goals.map((goal) => (
              <motion.div key={goal.id} variants={rise}>
                <GoalCard
                  goal={goal}
                  open={goal.id === openId}
                  onToggle={() => setOpenId(goal.id === openId ? null : goal.id)}
                />
              </motion.div>
            ))}
            <motion.div variants={rise}>
              <motion.div layout="position" transition={LAYOUT}>
                <Button variant="outline" className="w-full" onClick={() => setCreating(true)}>
                  <Plus size={18} strokeWidth={1.7} aria-hidden="true" />
                  New goal
                </Button>
              </motion.div>
            </motion.div>
          </LayoutGroup>
        </motion.div>
      </motion.main>

      <Sheet open={creating} onClose={() => setCreating(false)} label="New goal">
        <NewGoalForm
          onAdd={(draft) => {
            setOpenId(addGoal(draft))
            setCreating(false)
            toast(`${draft.name} added`)
          }}
        />
      </Sheet>
    </>
  )
}

const LAYOUT = { duration: 0.35, ease }
const ROUND_UP_GOAL = GOALS.find((goal) => goal.id === GOALS_MONTH.roundUpsGoal)?.name.split(',')[0]

function RoundUps() {
  const on = useGoalsStore((s) => s.roundUps)
  const setOn = useGoalsStore((s) => s.setRoundUps)
  return (
    <Card className="flex items-center gap-3 px-4 py-3.5">
      <span className="grid size-[42px] flex-none place-items-center rounded-lg bg-sun-soft text-sun">
        <PiggyBank size={20} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <b className="text-[13.5px]">Round-ups</b>
        <span className="text-xs text-tx-3">
          {on ? (
            <>
              <span className="num">{money(GOALS_MONTH.roundUps)}</span> rounded up this month, into {ROUND_UP_GOAL}
            </>
          ) : (
            'Round each card payment up to the next dollar'
          )}
        </span>
      </span>
      <Switch label="Round-ups" checked={on} onChange={setOn} />
    </Card>
  )
}

/** The card resizes with a layout animation; its contents only move, so nothing looks stretched. */
function GoalCard({ goal, open, onToggle }: { goal: GoalProgress; open: boolean; onToggle: () => void }) {
  const { name, saved, target, left, by, color } = goal
  const done = left === 0
  // Only says 100% when the goal is really reached
  const percent = done ? 100 : Math.min(99, Math.round((saved / target) * 100))

  return (
    <motion.section
      layout
      transition={LAYOUT}
      aria-label={name}
      className="relative overflow-hidden border bg-card transition-[border-color] duration-200"
      style={{ borderRadius: 22, borderColor: open ? color : 'transparent' }}
    >
      <motion.button
        layout="position"
        transition={LAYOUT}
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center gap-3.5 p-4 text-left active:opacity-80"
      >
        <Ring value={saved / target} size={64} stroke={7} color={color} label={`${percent}% saved`}>
          {percent}%
        </Ring>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <b className="truncate">{name}</b>
          <span className="num text-[13.5px]">
            {dollars(saved)} <span className="text-tx-3">/ {dollars(target)}</span>
          </span>
          <span className="text-xs" style={{ color }}>
            {done ? 'Done! Time to book it' : `On track for ${by}`}
          </span>
        </span>
        <ChevronDown
          size={18}
          strokeWidth={1.7}
          aria-hidden="true"
          className={cn('flex-none transition-transform duration-300 ease-fa', open && 'rotate-180')}
        />
      </motion.button>

      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.div
            key="plan"
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25, delay: 0.08 } }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={LAYOUT}
            className="w-full px-4 pb-4"
          >
            <GoalPlan goal={goal} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}

function GoalPlan({ goal }: { goal: GoalProgress }) {
  const topUp = useGoalsStore((s) => s.topUp)
  const setAutoSave = useGoalsStore((s) => s.setAutoSave)
  const { id, name, left, monthly, by, autoSave } = goal

  if (left === 0) {
    return <p className="border-t border-line pt-3.5 text-[13.5px] text-tx-2">You’ve reached this goal.</p>
  }

  const add = (amount: number) => {
    const added = Math.min(amount, left) // the last top-up only fills what's missing
    tap()
    topUp(id, added)
    toast(added === left ? `${name}: goal reached` : `Added ${dollars(added)} to ${name}`)
  }

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-3.5 text-[13.5px]">
      <p className="text-tx-2">
        <span className="num">{dollars(left)}</span> to go. Saving <span className="num">{dollars(monthly)}</span> a month
        gets you there by {by}.
      </p>
      <div className="flex gap-2">
        {GOALS_MONTH.topUps.map((amount) => (
          <Button
            key={amount}
            variant="dark"
            size="sm"
            className="flex-1"
            aria-label={`Add ${dollars(amount)} to ${name}`}
            onClick={() => add(amount)}
          >
            <span className="num">+{dollars(amount)}</span>
          </Button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <span>
          Auto-save <span className="num">{dollars(monthly)}</span> on payday
        </span>
        <Switch
          label={`Auto-save ${dollars(monthly)} on payday`}
          checked={autoSave}
          onChange={(on) => setAutoSave(id, on)}
        />
      </div>
    </div>
  )
}
