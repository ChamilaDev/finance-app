import { Split } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Switch } from '@/components/ui/Switch'
import { BUDGETS, CARDS, CATEGORIES, type Transaction } from '@/data/demo'
import { cn, money } from '@/lib/utils'
import { useMoney } from '@/store/money'

interface TxSheetProps {
  tx: Transaction & { note?: string }
  onSplit: () => void
  onClose: () => void
}

/** Contents of the transaction bottom sheet. Money coming in has no budget options and can't be split. */
export function TxSheet({ tx, onSplit, onClose }: TxSheetProps) {
  const setCategory = useMoney((s) => s.setCategory)
  const setCounted = useMoney((s) => s.setCounted)
  const excluded = useMoney((s) => s.excluded.includes(tx.id))
  const { color, budgeted } = CATEGORIES[tx.category]
  const moneyIn = tx.amount > 0
  const fromAccount = moneyIn || tx.id.startsWith('sent-')

  return (
    <>
      <div className="flex flex-col items-center gap-2 text-center">
        <Avatar initials={tx.initials} color={color} size={60} className="text-lg" />
        <h2 className="text-lg font-semibold tracking-[-.015em]">{tx.name}</h2>
        <span className={cn('big text-[34px]', moneyIn && 'text-mint')}>{money(tx.amount, true)}</span>
        <span className="text-xs text-tx-3">
          {tx.day} · {tx.time}
        </span>
      </div>

      {!moneyIn && (
        <div role="group" aria-labelledby="tx-category" className="mt-[18px] flex flex-col gap-2.5">
          <span id="tx-category" className="lbl">
            Category
          </span>
          <div className="flex flex-wrap gap-x-1.5 gap-y-2.5">
            {BUDGETS.map(({ category }) => (
              <Chip key={category} selected={category === tx.category} onClick={() => setCategory(tx.id, category)}>
                {CATEGORIES[category].name}
              </Chip>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 divide-y divide-line rounded-[18px] bg-card px-4 py-1 text-[13.5px]">
        <Row label={moneyIn ? 'Paid into' : 'Paid with'}>
          {fromAccount ? (
            'Everyday'
          ) : (
            <>
              {CARDS[0].kind} <span className="num">•••• {CARDS[0].last4}</span>
            </>
          )}
        </Row>
        {tx.note && <Row label="Note">{tx.note}</Row>}
        <Row label="Status">
          <span className="text-mint">Completed</span>
        </Row>
        {!moneyIn && (
          <div className="flex items-center justify-between gap-3 py-2.5">
            <span className="flex flex-col">
              Count in budgets
              {!budgeted && <span className="text-xs text-tx-3">Pick a category to count this transfer</span>}
            </span>
            <Switch
              label="Count in budgets"
              checked={budgeted && !excluded}
              disabled={!budgeted}
              onChange={(counted) => setCounted(tx.id, counted)}
            />
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        {!moneyIn && (
          <Button className="flex-1" onClick={onSplit}>
            <Split size={18} strokeWidth={1.7} aria-hidden="true" />
            Split this
          </Button>
        )}
        <Button variant="dark" className={cn(moneyIn && 'flex-1')} onClick={onClose}>
          Done
        </Button>
      </div>
    </>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <span className="text-tx-3">{label}</span>
      <span className="text-right">{children}</span>
    </div>
  )
}
