import { ArrowDown, ArrowUp, Bell, ChevronRight, Eye, EyeOff, type LucideIcon, PiggyBank, Split, Utensils, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotionConfig } from 'motion/react'
import { Link, useNavigate } from 'react-router-dom'
import { BalanceCounter } from '@/components/app/BalanceCounter'
import { Masked } from '@/components/app/Masked'
import { Sparkline } from '@/components/app/Sparkline'
import { TxRow } from '@/components/app/TxRow'
import { Avatar } from '@/components/ui/Avatar'
import { Chip } from '@/components/ui/Chip'
import { IconButton } from '@/components/ui/IconButton'
import { Ring } from '@/components/ui/Ring'
import { ACCOUNTS, MONTH, TODAY, USER } from '@/data/demo'
import { rise, stagger } from '@/lib/motion'
import { cn, dollars, money, shortMoney } from '@/lib/utils'
import { useApp } from '@/store/app'
import { useAccount, useBudget, useTransactions } from '@/store/money'
import { toast } from '@/store/toast'

export function Home() {
  return (
    <main className="app-scroll">
      <motion.div variants={stagger} initial="hidden" animate="show" className="safe-top flex flex-col gap-5 px-5 pb-6">
        <Header />
        <Balance />
        <QuickActions />
        <MonthCard />
        <EatingOutTip />
        <Recent />
      </motion.div>
    </main>
  )
}

function Header() {
  return (
    <motion.header variants={rise} className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <Avatar initials={USER.initials} size={38} />
        <div className="flex flex-col leading-tight">
          <span className="text-xs text-tx-3">{TODAY.label}</span>
          <h1 className="font-bold">Good morning, {USER.first}</h1>
        </div>
      </div>
      <IconButton aria-label="Notifications" onClick={() => toast('Demo only. Notifications aren’t set up.')}>
        <Bell size={20} strokeWidth={1.7} aria-hidden="true" />
        <span className="absolute top-[9px] right-2.5 size-[7px] rounded-full bg-coral" />
      </IconButton>
    </motion.header>
  )
}

function Balance() {
  const { accountId, setAccount, hideBalances, toggleHideBalances } = useApp()
  const account = useAccount(accountId)
  const EyeIcon = hideBalances ? EyeOff : Eye

  return (
    <motion.section variants={rise} aria-label="Balance" className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="lbl">{account.name}</span>
        <button
          type="button"
          onClick={toggleHideBalances}
          aria-label={hideBalances ? 'Show balances' : 'Hide balances'}
          className="press hit flex cursor-pointer items-center gap-1.5 text-xs text-tx-3 hover:text-tx active:text-tx"
        >
          <EyeIcon size={14} strokeWidth={1.7} aria-hidden="true" />
          {hideBalances ? 'Show' : 'Hide'}
        </button>
      </div>
      <BalanceCounter accountId={account.id} name={account.name} balance={account.balance} hidden={hideBalances} />
      <div className="flex items-center gap-2 text-xs">
        <span className="flex items-center gap-1 font-semibold text-mint">
          <ArrowUp size={12} strokeWidth={1.7} aria-hidden="true" />
          <span className="num">
            <Masked hidden={hideBalances}>{money(account.delta, true)}</Masked>
          </span>
        </span>
        <span className="text-tx-3">vs last month</span>
      </div>
      <Sparkline key={account.id} shift={account.sparkShift} />
      {/* The extra padding leaves room for the chips' 44px touch area, which a scrolling row would cut off */}
      <div
        role="group"
        aria-label="Account"
        className="-mx-5 -my-[5px] flex gap-1.5 overflow-x-auto px-5 py-[5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ACCOUNTS.map(({ id, chip }) => (
          <Chip key={id} selected={id === accountId} onClick={() => setAccount(id)}>
            {chip}
          </Chip>
        ))}
      </div>
    </motion.section>
  )
}

function QuickActions() {
  return (
    <motion.nav variants={rise} aria-label="Quick actions" className="grid grid-cols-4 gap-2">
      <Link to="/app/send" draggable={false} className={ACTION}>
        <ActionIcon icon={ArrowUp} primary />
        Send
      </Link>
      <button type="button" className={ACTION} onClick={() => toast('Demo only. Use Split to request money.')}>
        <ActionIcon icon={ArrowDown} />
        Request
      </button>
      <Link to="/app/split" draggable={false} className={ACTION}>
        <ActionIcon icon={Split} />
        Split
      </Link>
      <Link to="/app/goals" draggable={false} className={ACTION}>
        <ActionIcon icon={PiggyBank} />
        Goals
      </Link>
    </motion.nav>
  )
}

const ACTION = 'press group flex cursor-pointer flex-col items-center gap-[7px] text-[12.5px] font-semibold'

function ActionIcon({ icon: Icon, primary = false }: { icon: LucideIcon; primary?: boolean }) {
  return (
    <span
      className={cn(
        'grid size-14 place-items-center rounded-[20px] transition-colors',
        primary
          ? 'bg-cream text-on-cream group-hover:bg-cream-h group-active:bg-cream-h'
          : 'bg-card group-hover:bg-card-2 group-active:bg-card-2',
      )}
    >
      <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
    </span>
  )
}

function MonthCard() {
  const hidden = useApp((s) => s.hideBalances)
  const budget = useBudget()
  const used = budget.spent / budget.limit

  return (
    <motion.div variants={rise}>
      <Link
        to="/app/budgets"
        draggable={false}
        className="press flex items-center gap-3 rounded-2xl bg-card p-[18px] hover:bg-card-2 active:bg-card-2"
      >
        <Ring value={used} label={`${Math.round(used * 100)}% of budget used`}>
          {Math.round(used * 100)}%
        </Ring>
        <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <span className="lbl">{MONTH.label} so far</span>
          <b className="num text-xl">
            <Masked hidden={hidden}>{money(budget.spent)}</Masked>
          </b>
          <span className="text-xs text-tx-3">
            of{' '}
            <span className="num text-[11px]">
              <Masked hidden={hidden}>{dollars(budget.limit)}</Masked>
            </span>{' '}
            budget · <span className="num text-[11px]">{MONTH.daysLeft}</span> days left
          </span>
          <span className="mt-1.5 text-xs font-semibold text-mint">
            Safe to spend today:{' '}
            <span className="num">
              <Masked hidden={hidden}>{money(budget.perDay)}</Masked>
            </span>
          </span>
        </span>
        <ChevronRight size={18} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
      </Link>
    </motion.div>
  )
}

function EatingOutTip() {
  const { tipDismissed, dismissTip, hideBalances } = useApp()
  const reduced = useReducedMotionConfig()
  const eating = useBudget().categories.find((c) => c.category === 'eating')
  if (!eating) return null
  const { spent, limit } = eating
  const amount = (n: number) => (
    <span className="num">
      <Masked hidden={hideBalances}>{shortMoney(n)}</Masked>
    </span>
  )

  return (
    <AnimatePresence initial={false}>
      {!tipDismissed && spent > limit && (
        // Closes up its own height and the 20px gap below it
        <motion.div
          variants={rise}
          exit={{ opacity: 0, height: 0, marginBottom: -20 }}
          transition={{ duration: reduced ? 0 : 0.25 }}
          className="flex-none overflow-hidden"
        >
          <section aria-label="Budget tip" className="flex items-start gap-3 rounded-2xl border border-coral/25 bg-coral-soft px-[18px] py-4">
            <span className="grid size-[34px] flex-none place-items-center rounded-md bg-coral/18 text-coral">
              <Utensils size={18} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div className="flex flex-1 flex-col items-start gap-1">
              <b className="text-[13.5px]">Eating out is {amount(Math.round((spent - limit) * 100) / 100)} over</b>
              <p className="text-xs leading-normal text-tx-2">
                You’ve spent {amount(spent)} of {amount(limit)}. Cooking twice this week would bring you back under.
              </p>
              <Link to="/app/budgets" draggable={false} className="press hit mt-0.5 text-xs font-bold text-coral active:opacity-70">
                See budget
              </Link>
            </div>
            <IconButton aria-label="Dismiss tip" onClick={dismissTip} className="size-[30px] bg-transparent">
              <X size={14} strokeWidth={1.7} aria-hidden="true" />
            </IconButton>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Recent() {
  const navigate = useNavigate()
  const transactions = useTransactions()
  const hidden = useApp((s) => s.hideBalances)

  return (
    <motion.section variants={rise} aria-labelledby="recent" className="flex flex-col">
      <div className="mb-1 flex items-center justify-between">
        <h2 id="recent" className="text-lg font-semibold tracking-[-.015em]">
          Recent
        </h2>
        <Link
          to="/app/activity"
          draggable={false}
          aria-label="See all activity"
          className="press hit text-xs font-semibold text-tx-3 hover:text-tx active:text-tx"
        >
          See all
        </Link>
      </div>
      {transactions.slice(0, 5).map((tx) => (
        <TxRow
          key={tx.id}
          tx={tx}
          when={tx.day === 'Today' ? tx.time : tx.day}
          hidden={hidden}
          onClick={() => void navigate(`/app/activity?tx=${tx.id}`)}
        />
      ))}
    </motion.section>
  )
}
