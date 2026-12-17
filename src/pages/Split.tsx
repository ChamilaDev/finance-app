import { Check, Minus, Plus } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotionConfig } from 'motion/react'
import { type ReactNode, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PersonAvatar } from '@/components/app/PersonAvatar'
import { ScreenHeader } from '@/components/app/ScreenHeader'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { IconButton } from '@/components/ui/IconButton'
import { Segmented } from '@/components/ui/Segmented'
import { CATEGORIES, PEOPLE, type Person, SPLIT_DEFAULT, USER } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { ease, rise, stagger } from '@/lib/motion'
import { cn, money } from '@/lib/utils'
import { useTransactions } from '@/store/money'
import { splitShares, useSplit, useSplitStore } from '@/store/split'

const MODES = [
  { value: 'equal', label: 'Split equally' },
  { value: 'custom', label: 'Custom amounts' },
] as const

const STEP = SPLIT_DEFAULT.customStep * 100 // cents
const YOU: Sharer = { id: 'you', first: 'You', initials: USER.initials, color: 'var(--cream)' }
const CANDIDATES = PEOPLE.filter((person) => SPLIT_DEFAULT.candidates.includes(person.id))
const dollarsAndCents = (cents: number) => money(cents / 100)

export function Split() {
  const [params] = useSearchParams()
  const transactions = useTransactions()
  // Only money going out can be split; anything else falls back to the demo bill
  const bill =
    transactions.find((tx) => tx.id === params.get('tx') && tx.amount < 0) ??
    transactions.find((tx) => tx.id === SPLIT_DEFAULT.txId)
  return bill ? <SplitBill key={bill.id} bill={bill} /> : null
}

function SplitBill({ bill }: { bill: ReturnType<typeof useTransactions>[number] }) {
  const split = useSplit(bill.id)
  const updateStore = useSplitStore((s) => s.update)
  const update = (change: Parameters<typeof updateStore>[1]) => updateStore(bill.id, change)

  const total = Math.round(-bill.amount * 100)
  const shares = splitShares(total, split)
  const picked = CANDIDATES.filter((person) => split.people.includes(person.id))
  const sum = [YOU, ...picked].reduce((cents, { id }) => cents + shares[id], 0)
  const requested = sum - shares.you
  const balanced = sum === total
  const { sent, paid } = split
  const firstToPay = picked[0]?.id

  // A moment after the request, the first person pays back
  useEffect(() => {
    if (!sent || paid.length > 0 || !firstToPay) return
    const timer = setTimeout(() => updateStore(bill.id, { paid: [firstToPay] }), SPLIT_DEFAULT.paidAfterMs)
    return () => clearTimeout(timer)
  }, [sent, paid.length, firstToPay, bill.id, updateStore])

  const togglePerson = (id: string) =>
    update({
      people: split.people.includes(id) ? split.people.filter((p) => p !== id) : [...split.people, id],
      custom: null, // start again from equal shares
    })

  return (
    <>
      <ScreenHeader title="Split a bill" />
      <main className="app-scroll">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4 px-5 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]"
        >
          <motion.div variants={rise}>
            <Card className="flex items-center gap-3 px-4 py-3.5">
              <Avatar initials={bill.initials} color={CATEGORIES[bill.category].color} />
              <span className="flex min-w-0 flex-1 flex-col">
                <b className="truncate text-[13.5px]">{bill.name}</b>
                <span className="text-xs text-tx-3">
                  {bill.day}, {bill.time} · {CATEGORIES[bill.category].name}
                </span>
              </span>
              <span className="num text-lg font-medium">{dollarsAndCents(total)}</span>
            </Card>
          </motion.div>

          <motion.section variants={rise} aria-labelledby="who" className="flex flex-col gap-2">
            <h2 id="who" className="lbl">
              Who was there?
            </h2>
            <div className="-mx-5 flex gap-3 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Face person={YOU} on />
              {CANDIDATES.map((person) => {
                const on = split.people.includes(person.id)
                return (
                  <button
                    key={person.id}
                    type="button"
                    aria-pressed={on}
                    disabled={sent}
                    onClick={() => togglePerson(person.id)}
                    className="press cursor-pointer disabled:cursor-default"
                  >
                    <Face person={person} on={on} />
                  </button>
                )
              })}
            </div>
          </motion.section>

          {!sent && (
            <motion.div variants={rise}>
              <Segmented
                label="How to split"
                options={MODES}
                value={split.mode}
                onChange={(mode) => update({ mode, custom: null })}
              />
            </motion.div>
          )}

          <motion.div variants={rise} className="flex flex-col gap-2.5">
            <Card className="px-4 py-1">
              <AnimatePresence initial={false}>
                {[YOU, ...picked].map((person) => (
                  <ShareRow
                    key={person.id}
                    person={person}
                    cents={shares[person.id]}
                    status={sent && person.id !== 'you' ? (paid.includes(person.id) ? 'paid' : 'requested') : undefined}
                    onChange={
                      split.mode === 'custom' && !sent
                        ? (cents) => update({ custom: { ...shares, [person.id]: cents } })
                        : undefined
                    }
                  />
                ))}
              </AnimatePresence>
              <div className="flex items-center justify-between py-3 text-[13.5px]">
                <span className="text-tx-3">Total</span>
                <span className="flex items-center gap-2">
                  <span className={cn('num', !balanced && 'text-coral')}>{dollarsAndCents(sum)}</span>
                  {balanced && <Check size={16} strokeWidth={1.7} role="img" aria-label="Adds up" className="text-mint" />}
                </span>
              </div>
            </Card>
            <p role="status" className="text-xs font-semibold text-coral empty:hidden">
              {!balanced && (
                <>
                  <span className="num">{dollarsAndCents(Math.abs(total - sum))}</span>{' '}
                  {sum < total ? 'still to assign' : 'more than the bill'}
                </>
              )}
            </p>
          </motion.div>

          <motion.div variants={rise}>
            {sent ? (
              <AfterRequest
                first={picked[0]?.first ?? ''}
                someonePaid={paid.length > 0}
                toGo={picked.length - paid.length}
                reminded={split.reminded}
                onRemind={() => update({ reminded: true })}
              />
            ) : (
              <Button
                className="w-full"
                disabled={!balanced || picked.length === 0}
                onClick={() => {
                  tap()
                  update({ sent: true })
                }}
              >
                {picked.length === 0 ? (
                  'Pick who was there'
                ) : (
                  <span>
                    Request <span className="num">{dollarsAndCents(requested)}</span> from{' '}
                    <span className="num">{picked.length}</span> {picked.length === 1 ? 'person' : 'people'}
                  </span>
                )}
              </Button>
            )}
          </motion.div>
        </motion.div>
      </main>
    </>
  )
}

type Sharer = Pick<Person, 'id' | 'first' | 'initials' | 'color'>

function Face({ person, on }: { person: Sharer; on: boolean }) {
  return (
    <span className={cn('flex w-14 flex-none flex-col items-center gap-2 text-xs transition-opacity', !on && 'opacity-45')}>
      <span
        className="rounded-full transition-shadow duration-200"
        style={{ boxShadow: on ? `0 0 0 3px var(--bg), 0 0 0 5px ${person.color}` : 'none' }}
      >
        <PersonAvatar person={person} size={52} />
      </span>
      {person.first}
    </span>
  )
}

interface ShareRowProps {
  person: Sharer
  cents: number
  status?: 'requested' | 'paid'
  /** Shows the −/+ steppers when set. */
  onChange?: (cents: number) => void
}

function ShareRow({ person, cents, status, onChange }: ShareRowProps) {
  const reduced = useReducedMotionConfig()
  const who = person.id === 'you' ? 'you' : person.first
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25, ease }}
      className="overflow-hidden"
    >
      <div className="flex min-h-[61px] items-center gap-3 border-b border-line py-2.5">
        <PersonAvatar person={person} size={36} />
        <span className="flex min-w-0 flex-1 flex-col">
          <b className="text-[13.5px]">{person.first}</b>
          <span role="status" className="text-xs font-semibold empty:hidden">
            {status && (
              <span key={status} className={cn('animate-fade', status === 'paid' ? 'text-mint' : 'text-sun')}>
                {status === 'paid' ? 'Paid you back' : 'Request sent'}
              </span>
            )}
          </span>
        </span>
        {onChange && (
          // Stops above zero: going below a whole step would leave cents that $1 steps can't hand to anyone else
          <StepButton label={`Less for ${who}`} disabled={cents < STEP} onClick={() => onChange(cents - STEP)}>
            <Minus size={14} strokeWidth={1.7} aria-hidden="true" />
          </StepButton>
        )}
        <span aria-live={onChange ? 'polite' : undefined} className="num min-w-[70px] text-right font-medium">
          {dollarsAndCents(cents)}
        </span>
        {onChange && (
          <StepButton label={`More for ${who}`} onClick={() => onChange(cents + STEP)}>
            <Plus size={14} strokeWidth={1.7} aria-hidden="true" />
          </StepButton>
        )}
      </div>
    </motion.div>
  )
}

function StepButton(props: { label: string; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  const { label, ...rest } = props
  return (
    <IconButton
      aria-label={label}
      className="size-8 bg-card-2 hover:bg-line active:bg-line disabled:opacity-40"
      {...rest}
    />
  )
}

interface AfterRequestProps {
  first: string
  someonePaid: boolean
  toGo: number
  reminded: boolean
  onRemind: () => void
}

function AfterRequest({ first, someonePaid, toGo, reminded, onRemind }: AfterRequestProps) {
  return (
    <motion.div variants={rise} initial="hidden" animate="show" className="flex flex-col gap-2.5">
      <div
        role="status"
        className="flex items-center gap-2.5 rounded-xl bg-mint-soft px-3.5 py-3 text-[13.5px] font-semibold text-mint"
      >
        <Check size={18} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
        <span>
          {!someonePaid && 'Requests sent'}
          {someonePaid && `${first} already paid. `}
          {someonePaid &&
            (toGo > 0 ? (
              <>
                <span className="num">{toGo}</span> to go.
              </>
            ) : (
              'All square.'
            ))}
        </span>
      </div>
      {someonePaid && toGo > 0 && (
        <Button variant="dark" disabled={reminded} onClick={onRemind}>
          {reminded ? 'Reminder sent' : 'Nudge the rest'}
        </Button>
      )}
    </motion.div>
  )
}
