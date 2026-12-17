import { Download, Search, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { TxRow } from '@/components/app/TxRow'
import { TxSheet } from '@/components/app/TxSheet'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { IconButton } from '@/components/ui/IconButton'
import { Sheet } from '@/components/ui/Sheet'
import { CATEGORIES, MONTH, type Transaction, WEEKS } from '@/data/demo'
import { ease, rise, stagger } from '@/lib/motion'
import { cn, money } from '@/lib/utils'
import { useTransactions } from '@/store/money'
import { toast } from '@/store/toast'

const FILTERS = [
  { label: 'All', match: () => true },
  { label: 'Money in', match: (tx: Transaction) => tx.amount > 0 },
  { label: 'Money out', match: (tx: Transaction) => tx.amount < 0 },
  ...(['eating', 'groceries', 'bills', 'transport'] as const).map((id) => ({
    label: CATEGORIES[id].name,
    match: (tx: Transaction) => tx.category === id,
  })),
]

/** Matches the name, or the amount with or without "$" and commas. */
const matchesSearch = (tx: Transaction, query: string) => {
  const text = query.trim().toLowerCase()
  const amount = text.replace(/[$,]/g, '')
  return tx.name.toLowerCase().includes(text) || (amount !== '' && Math.abs(tx.amount).toFixed(2).includes(amount))
}

const groupByDay = (transactions: Transaction[]) => {
  const days = new Map<string, Transaction[]>()
  for (const tx of transactions) days.set(tx.day, [...(days.get(tx.day) ?? []), tx])
  return [...days].map(([day, items]) => ({ day, items, total: items.reduce((sum, tx) => sum + tx.amount, 0) }))
}

export function Activity() {
  const navigate = useNavigate()
  const transactions = useTransactions()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState(FILTERS[0])
  // The open transaction lives in the address (?tx=), so Home can link straight to it
  const [params, setParams] = useSearchParams()
  const open = transactions.find((tx) => tx.id === params.get('tx'))
  const close = () => setParams({}, { replace: true })

  const found = transactions.filter((tx) => filter.match(tx) && matchesSearch(tx, query))
  const narrowed = filter !== FILTERS[0] || query.trim() !== ''

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <motion.div variants={stagger} initial="hidden" animate="show" className="flex min-h-0 flex-1 flex-col">
        <div className="safe-top flex flex-none flex-col gap-3.5 px-5 pb-2.5">
          <motion.div variants={rise} className="flex items-center justify-between">
            <h1 className="text-[26px] leading-[1.15] font-semibold tracking-[-.025em]">Activity</h1>
            <IconButton aria-label="Download statement" onClick={() => toast('Demo only. No statement to download.')}>
              <Download size={18} strokeWidth={1.7} aria-hidden="true" />
            </IconButton>
          </motion.div>

          <motion.div variants={rise}>
            <label className="flex h-[46px] items-center gap-2.5 rounded-xl bg-card px-3.5 focus-within:shadow-[inset_0_0_0_1.5px_var(--cream)]">
              <Search size={18} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search merchants or amounts"
                aria-label="Search transactions"
                autoComplete="off"
                enterKeyHint="search"
                className="min-w-0 flex-1 appearance-none bg-transparent placeholder:text-tx-3 [&::-webkit-search-cancel-button]:hidden"
                style={{ outline: 'none' }}
              />
              {query && (
                <IconButton aria-label="Clear search" onClick={() => setQuery('')} className="-mr-1.5 size-7 bg-transparent">
                  <X size={14} strokeWidth={1.7} aria-hidden="true" />
                </IconButton>
              )}
            </label>
          </motion.div>

          {/* The extra padding leaves room for the chips' 44px touch area, which a scrolling row would cut off */}
          <motion.div
            variants={rise}
            role="group"
            aria-label="Filter"
            className="-mx-5 -my-[5px] flex gap-1.5 overflow-x-auto px-5 py-[5px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((option) => (
              <Chip key={option.label} selected={option === filter} onClick={() => setFilter(option)}>
                {option.label}
              </Chip>
            ))}
          </motion.div>
        </div>

        <div className="app-scroll">
          <div className="flex flex-col gap-4 px-5 pt-1 pb-6">
            <motion.div variants={rise}>
              <MonthSummary />
            </motion.div>

            <p role="status" className="sr-only">
              {narrowed && `${found.length} transactions found`}
            </p>

            <motion.div variants={rise} className="flex flex-col gap-4">
              {groupByDay(found).map(({ day, items, total }) => (
                <section key={day} aria-label={day}>
                  <div className="flex items-center justify-between py-1.5">
                    <h2 className="lbl">{day}</h2>
                    <span className="num text-xs text-tx-3">{money(total, true)}</span>
                  </div>
                  {items.map((tx) => (
                    <TxRow key={tx.id} tx={tx} when={tx.time} onClick={() => setParams({ tx: tx.id }, { replace: true })} />
                  ))}
                </section>
              ))}
              {found.length === 0 && (
                <div className="flex flex-col items-center gap-1.5 py-10 text-center">
                  <b>Nothing found</b>
                  <span className="text-[13.5px] text-tx-3">Try a merchant name, or clear the filter.</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>

      <Sheet open={open !== undefined} onClose={close} label={open?.name ?? 'Transaction'}>
        {open && (
          <TxSheet
            tx={open}
            onClose={close}
            onSplit={() => {
              close() // so Back returns to the list, not to this sheet
              void navigate(`/app/split?tx=${open.id}`)
            }}
          />
        )}
      </Sheet>
    </main>
  )
}

const BUSIEST_WEEK = Math.max(...WEEKS.map((week) => week.amount))

function MonthSummary() {
  return (
    <Card className="px-[18px] py-4">
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <span className="lbl">Spent in {MONTH.label}</span>
          <b className="num text-[22px]">{money(MONTH.spent)}</b>
        </div>
        <div className="flex flex-col items-end">
          <span className="lbl">In</span>
          <b className="num text-base text-mint">{money(MONTH.moneyIn, true)}</b>
        </div>
      </div>
      <ul className="mt-3.5 flex h-[84px] items-end gap-2.5">
        {WEEKS.map((week, i) => (
          <li key={week.label} className="flex flex-1 flex-col items-center gap-1.5">
            <motion.span
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease }}
              className={cn(
                'w-full origin-bottom',
                week.amount ? 'rounded-[8px]' : 'rounded-full',
                week.current ? 'bg-cream' : week.amount ? 'bg-line-2' : 'bg-line',
              )}
              style={{ height: Math.max(4, Math.round((week.amount / BUSIEST_WEEK) * 58)) }}
            />
            <span className="num text-[11px] text-tx-3">{week.label}</span>
            <span className="sr-only">
              {money(week.amount)}
              {week.current && ', this week'}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
