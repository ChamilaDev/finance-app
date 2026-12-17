import { Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotionConfig } from 'motion/react'
import { useState } from 'react'
import { AnimatedMoney } from '@/components/app/AnimatedMoney'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import { IconButton } from '@/components/ui/IconButton'
import { Segmented } from '@/components/ui/Segmented'
import { CATEGORIES, type CategoryId, DAILY_SPEND, DEC_FIRST_COL, LIMIT_STEP, MONTH, TODAY } from '@/data/demo'
import { BAR_MS, ease, rise, stagger } from '@/lib/motion'
import { cn, dollars, money, shortMoney } from '@/lib/utils'
import { useBudget, useMoney } from '@/store/money'

type Budget = ReturnType<typeof useBudget>

const MONTHS = [
  { value: 'nov', label: 'Nov' },
  { value: 'dec', label: 'Dec' },
  { value: 'jan', label: 'Jan' },
] as const

export function Budgets() {
  const [month, setMonth] = useState<(typeof MONTHS)[number]['value']>('dec')
  const budget = useBudget()

  return (
    <main className="app-scroll">
      <motion.div variants={stagger} initial="hidden" animate="show" className="safe-top flex flex-col gap-[18px] px-5 pb-6">
        <motion.div variants={rise} className="flex items-center justify-between">
          <h1 className="text-[26px] leading-[1.15] font-semibold tracking-[-.025em]">Budgets</h1>
          <Segmented label="Month" options={MONTHS} value={month} onChange={setMonth} className="w-[190px]" />
        </motion.div>

        {month === 'dec' ? (
          <>
            <motion.div variants={rise}>
              <Summary budget={budget} />
            </motion.div>
            <motion.div variants={rise}>
              <Calendar daily={budget.daily} />
            </motion.div>
            <motion.div variants={rise}>
              <CategoryList categories={budget.categories} />
            </motion.div>
          </>
        ) : (
          <Card className="flex flex-col items-center gap-1.5 px-6 py-10 text-center">
            <b>{month === 'nov' ? 'November isn’t in the demo' : 'January hasn’t started yet'}</b>
            <span className="text-[13.5px] text-tx-3">Switch to Dec to see a full budget.</span>
          </Card>
        )}
      </motion.div>
    </main>
  )
}

function Summary({ budget }: { budget: Budget }) {
  const over = budget.left < 0
  return (
    <Card className="px-[18px] pt-[18px] pb-4">
      <div className="flex items-end justify-between" aria-live="polite">
        <div className="flex flex-col">
          <span className="lbl">{over ? 'Over budget' : 'Left to spend'}</span>
          <span className={cn('big mt-1.5 text-[38px]', over && 'text-coral')}>
            <AnimatedMoney value={Math.abs(budget.left)} />
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="lbl">For {MONTH.daysLeft} days</span>
          <b className={cn('text-[15px]', over ? 'text-coral' : 'text-mint')}>
            <span className="num">
              <AnimatedMoney value={budget.perDay} />
            </span>{' '}
            a day
          </b>
        </div>
      </div>
      <div aria-hidden="true" className="mt-3.5 flex h-3 gap-0.5 overflow-hidden rounded-full bg-card-2">
        {budget.categories.map(({ category, spent }, i) => (
          <motion.span
            key={category}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.2 + i * 0.06, ease }}
            className="h-full origin-left transition-[width] duration-400 ease-fa"
            style={{
              width: `${(spent / Math.max(budget.limit, budget.spent)) * 100}%`,
              background: CATEGORIES[category].color,
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-tx-3">
        <span>
          <span className="num">{money(budget.spent)}</span> spent
        </span>
        <span>
          <span className="num">
            <AnimatedMoney value={budget.limit} />
          </span>{' '}
          budget
        </span>
      </div>
    </Card>
  )
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const BUSIEST_DAY = Math.max(...DAILY_SPEND)
const dayName = (day: number) => `${WEEKDAYS[(DEC_FIRST_COL + day - 1) % 7]} ${day} Dec`

function Calendar({ daily }: { daily: number[] }) {
  const [selected, setSelected] = useState<number>(TODAY.day)
  const future = selected > TODAY.day

  return (
    <Card className="px-[18px] py-4">
      <div className="flex items-center justify-between">
        <h2 className="lbl">{MONTH.label}, day by day</h2>
        <span className="text-xs text-tx-3">Tap a day</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-[5px]">
        {WEEKDAYS.map((name) => (
          <span key={name} aria-hidden="true" className="text-center text-xs text-tx-3">
            {name[0]}
          </span>
        ))}
        {Array.from({ length: TODAY.daysInMonth }, (_, i) => {
          const day = i + 1
          const upcoming = day > TODAY.day
          const spent = daily[i] ?? 0
          const tint = spent > 0 ? Math.min(1, 0.15 + (spent / BUSIEST_DAY) * 0.85) : 0.05
          return (
            <button
              key={day}
              type="button"
              aria-pressed={day === selected}
              aria-label={`${dayName(day)}, ${upcoming ? 'not yet' : money(spent)}`}
              onClick={() => setSelected(day)}
              className={cn(
                'num press hit aspect-square cursor-pointer rounded-[9px] text-[11px] font-semibold',
                upcoming ? 'border border-dashed border-line-2 text-tx-4' : tint > 0.42 ? 'text-on-cream' : 'text-tx',
                day === selected && 'border-2 border-solid border-mint',
              )}
              style={{
                gridColumnStart: day === 1 ? DEC_FIRST_COL + 1 : undefined,
                backgroundColor: upcoming ? undefined : `rgb(239 230 210 / ${tint.toFixed(2)})`,
              }}
            >
              {day}
            </button>
          )
        })}
      </div>
      <div aria-live="polite" className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[13.5px]">
        <span className="text-tx-2">
          {selected === TODAY.day && 'Today, '}
          {dayName(selected)}
        </span>
        <b className={cn(!future && 'num')}>{future ? 'Not yet' : money(daily[selected - 1])}</b>
      </div>
    </Card>
  )
}

function CategoryList({ categories }: { categories: Budget['categories'] }) {
  const [editing, setEditing] = useState<CategoryId | null>(null)
  return (
    <section aria-labelledby="by-category" className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 id="by-category" className="text-lg font-semibold tracking-[-.015em]">
          By category
        </h2>
        <span className="text-xs text-tx-3">Tap to change a limit</span>
      </div>
      {categories.map((item) => (
        <CategoryCard
          key={item.category}
          {...item}
          editing={editing === item.category}
          onToggle={() => setEditing(editing === item.category ? null : item.category)}
        />
      ))}
    </section>
  )
}

interface CategoryCardProps {
  category: CategoryId
  spent: number
  limit: number
  editing: boolean
  onToggle: () => void
}

function CategoryCard({ category, spent, limit, editing, onToggle }: CategoryCardProps) {
  const setLimit = useMoney((s) => s.setLimit)
  const reduced = useReducedMotionConfig()
  const { name, short, color } = CATEGORIES[category]
  const over = spent > limit

  return (
    <Card className={cn('border px-4', over ? 'border-coral/35' : 'border-transparent')}>
      <button
        type="button"
        aria-expanded={editing}
        onClick={onToggle}
        className="press flex w-full cursor-pointer items-center gap-3 py-3.5 text-left active:opacity-80"
      >
        <Avatar initials={short} color={color} size={36} />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-center justify-between">
            <b className="text-[13.5px]">{name}</b>
            <span className="num text-xs">
              <b className={cn(over && 'text-coral')}>{money(spent)}</b>
              <span className="text-tx-3"> / {dollars(limit)}</span>
            </span>
          </span>
          <span aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-card-2">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: BAR_MS / 1000, ease }}
              className="block h-full origin-left rounded-full transition-[width] duration-400 ease-fa"
              style={{ width: `${Math.min(1, spent / limit) * 100}%`, background: color }}
            />
          </span>
          <span className={cn('mt-1.5 text-xs', over ? 'text-coral' : spent / limit > 0.9 ? 'text-sun' : 'text-tx-3')}>
            <LimitNote spent={spent} limit={limit} />
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {editing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25, ease }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between border-t border-line py-3">
              <span className="text-[13.5px] text-tx-2">Monthly limit</span>
              <div className="flex items-center gap-2">
                <IconButton
                  aria-label={`Lower ${name} limit by $${LIMIT_STEP}`}
                  disabled={limit <= LIMIT_STEP}
                  onClick={() => setLimit(category, limit - LIMIT_STEP)}
                  className="size-9 bg-card-2 hover:bg-line active:bg-line disabled:opacity-40"
                >
                  <Minus size={16} strokeWidth={1.7} aria-hidden="true" />
                </IconButton>
                <b aria-live="polite" className="num min-w-[70px] text-center">
                  {dollars(limit)}
                </b>
                <IconButton
                  aria-label={`Raise ${name} limit by $${LIMIT_STEP}`}
                  onClick={() => setLimit(category, limit + LIMIT_STEP)}
                  className="size-9 bg-card-2 hover:bg-line active:bg-line"
                >
                  <Plus size={16} strokeWidth={1.7} aria-hidden="true" />
                </IconButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

/** "$88 left", or "$36 over · $2.25 less a day fixes it". */
function LimitNote({ spent, limit }: { spent: number; limit: number }) {
  const cents = Math.round((limit - spent) * 100)
  const amount = <span className="num">{shortMoney(Math.abs(cents) / 100)}</span>
  if (cents >= 0) return <>{amount} left</>
  return (
    <>
      {amount} over · <span className="num">{money(Math.ceil(-cents / MONTH.daysLeft) / 100)}</span> less a day fixes it
    </>
  )
}
