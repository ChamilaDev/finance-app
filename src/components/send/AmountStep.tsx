import { ChevronDown, Pencil } from 'lucide-react'
import { useState } from 'react'
import { PersonAvatar } from '@/components/app/PersonAvatar'
import { formatTyped, pressKey } from '@/components/send/amount'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Keypad } from '@/components/ui/Keypad'
import { type Person, SEND_DEFAULT } from '@/data/demo'
import { cn, dollars, money } from '@/lib/utils'

interface AmountStepProps {
  to: Person
  /** What has been typed, e.g. "40" or "12.5". */
  amount: string
  note: string
  balance: number
  /** False while the confirm sheet covers this step. */
  active: boolean
  onAmount: (amount: string) => void
  onNote: (note: string) => void
  onRepick: () => void
  onReview: () => void
}

export function AmountStep({ to, amount, note, balance, active, onAmount, onNote, onRepick, onReview }: AmountStepProps) {
  // Counts failed reviews: a new key restarts the shake
  const [shakes, setShakes] = useState(0)
  const value = Number(amount)
  const over = value > balance
  const ready = value > 0 && !over
  const shown = `$${formatTyped(amount)}`

  const change = (next: string) => {
    setShakes(0)
    onAmount(next)
  }

  return (
    <div className="app-scroll">
      <div className="flex min-h-full flex-col gap-3.5 px-5 pt-1.5 pb-[max(24px,env(safe-area-inset-bottom))] [@media(max-height:700px)]:gap-2.5">
        <button
          type="button"
          onClick={onRepick}
          aria-label={`To ${to.full}. Change`}
          className="press flex cursor-pointer items-center gap-2.5 self-center rounded-full bg-card py-1.5 pr-3.5 pl-1.5 hover:bg-card-2 active:bg-card-2"
        >
          <PersonAvatar person={to} size={32} />
          <b className="text-[13.5px]">To {to.full}</b>
          <ChevronDown size={14} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <div className="mt-2.5 flex flex-col items-center gap-2 [@media(max-height:700px)]:mt-0">
          <span
            key={shakes}
            aria-hidden="true"
            className={cn(
              'big transition-colors',
              // Long amounts step down a size so they stay on one line
              shown.length > 8 ? 'text-[44px] leading-[56px]' : 'text-[56px]',
              over && 'text-coral',
              shakes > 0 && 'animate-shake',
            )}
          >
            {shown}
          </span>
          <span className="sr-only" aria-live="polite">
            {money(value)}
          </span>
          <span role="status" className={cn('text-xs', over ? 'text-coral' : 'text-tx-3')}>
            {over ? 'More than your Everyday balance of ' : 'From Everyday · '}
            <span className="num">{money(balance)}</span>
            {!over && ' available'}
          </span>
        </div>

        <div className="flex justify-center gap-1.5">
          {SEND_DEFAULT.quick.map((quick) => (
            <Chip key={quick} selected={value === quick} onClick={() => change(String(quick))}>
              <span className="num">{dollars(quick)}</span>
            </Chip>
          ))}
        </div>

        <label className="flex h-11 items-center gap-2.5 rounded-lg bg-card px-3.5 focus-within:shadow-[inset_0_0_0_1.5px_var(--cream)]">
          <Pencil size={16} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
          <input
            value={note}
            onChange={(event) => onNote(event.target.value)}
            placeholder="What’s it for?"
            aria-label="Note"
            maxLength={60}
            autoComplete="off"
            enterKeyHint="done"
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.currentTarget.blur() // closes the phone keyboard
            }}
            className="min-w-0 flex-1 bg-transparent placeholder:text-tx-3"
            style={{ outline: 'none' }}
          />
        </label>

        <div className="mt-auto">
          <Keypad keyboard={active} onKey={(key) => change(pressKey(amount, key))} />
        </div>
        {/* Not disabled: pressing it with a wrong amount shakes the amount to show why */}
        <Button
          aria-disabled={!ready}
          className={cn(!ready && 'opacity-40')}
          onClick={() => (ready ? onReview() : setShakes((n) => n + 1))}
        >
          Review
        </Button>
      </div>
    </div>
  )
}
