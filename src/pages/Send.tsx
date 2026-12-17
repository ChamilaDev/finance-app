import { AnimatePresence } from 'motion/react'
import { useEffect, useEffectEvent, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Layer } from '@/components/app/Layer'
import { ScreenHeader } from '@/components/app/ScreenHeader'
import { AmountStep } from '@/components/send/AmountStep'
import { DoneStep, type Receipt } from '@/components/send/DoneStep'
import { PickStep } from '@/components/send/PickStep'
import { DetailRow } from '@/components/ui/DetailRow'
import { Sheet } from '@/components/ui/Sheet'
import { SlideToConfirm } from '@/components/ui/SlideToConfirm'
import { PEOPLE, SEND_DEFAULT } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { SENDING_MS, step as stepVariants } from '@/lib/motion'
import { usePrevious } from '@/lib/use-previous'
import { money } from '@/lib/utils'
import { useAccount, useMoney } from '@/store/money'

/** Order of the sliding screens. The confirm sheet opens on top of "amount". */
const VIEWS = ['pick', 'amount', 'done'] as const
const TITLES = { pick: 'Send to', amount: 'Send money', done: 'Sent' }

export function Send() {
  const navigate = useNavigate()
  const location = useLocation()
  const balance = useAccount(SEND_DEFAULT.from).balance
  const send = useMoney((s) => s.send)

  const [toId, setToId] = useState(SEND_DEFAULT.to)
  const [amount, setAmount] = useState(SEND_DEFAULT.amount)
  const [note, setNote] = useState(SEND_DEFAULT.note)
  const [sending, setSending] = useState(false)
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const to = PEOPLE.find((person) => person.id === toId) ?? PEOPLE[0]
  const value = Number(amount)

  // ?step= decides the step, but an address can't skip ahead: confirm needs a valid amount, done needs a payment
  const step = new URLSearchParams(location.search).get('step')
  const confirming = step === 'confirm' && value > 0 && value <= balance
  const view = step === 'pick' ? 'pick' : step === 'done' && receipt ? 'done' : 'amount'
  const index = VIEWS.indexOf(view)
  const direction = index >= (usePrevious(index) ?? index) ? 1 : -1

  const goTo = (next: 'amount' | 'confirm' | 'done') =>
    void navigate(next === 'amount' ? '/app/send' : `/app/send?step=${next}`, { replace: true })
  const goHome = () => void navigate('/app/home', { replace: true })

  // Picking adds a history entry, so the phone's Back button returns to the amount
  const openPick = () => void navigate('/app/send?step=pick', { state: { fromAmount: true } })
  const closePick = () => {
    if ((location.state as { fromAmount?: boolean } | null)?.fromAmount) void navigate(-1)
    else goTo('amount')
  }

  const finish = useEffectEvent(() => {
    send(to.id, value, note.trim())
    setReceipt({ to, amount: value, note: note.trim() })
    setSending(false)
    goTo('done')
  })
  // Leaving the screen before it finishes cancels the payment
  useEffect(() => {
    if (!sending) return
    const timer = setTimeout(() => finish(), SENDING_MS)
    return () => clearTimeout(timer)
  }, [sending])

  return (
    <>
      <ScreenHeader
        title={TITLES[view]}
        onBack={view === 'pick' ? closePick : view === 'done' ? goHome : undefined}
      />
      <main className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <Layer key={view} variants={stepVariants}>
            {view === 'pick' && (
              <PickStep
                onPick={(person) => {
                  setToId(person.id)
                  closePick()
                }}
              />
            )}
            {view === 'amount' && (
              <AmountStep
                to={to}
                amount={amount}
                note={note}
                balance={balance}
                active={!confirming}
                onAmount={setAmount}
                onNote={setNote}
                onRepick={openPick}
                onReview={() => goTo('confirm')}
              />
            )}
            {view === 'done' && receipt && (
              <DoneStep
                receipt={receipt}
                onDone={goHome}
                onAgain={() => {
                  setAmount('0')
                  setNote('')
                  goTo('amount')
                }}
              />
            )}
          </Layer>
        </AnimatePresence>
      </main>

      <Sheet
        open={confirming}
        label="Confirm payment"
        onClose={() => {
          if (!sending) goTo('amount')
        }}
      >
        <div className="flex flex-col items-center gap-1.5 text-center">
          <span className="lbl">You’re sending</span>
          <span className="big text-[40px]">{money(value)}</span>
        </div>
        <div className="mt-4 divide-y divide-line rounded-[18px] bg-card px-4 py-1 text-[13.5px]">
          <DetailRow label="To">
            <b className="block">{to.full}</b>
            <span className="text-xs text-tx-3">{to.account}</span>
          </DetailRow>
          <DetailRow label="From">
            Everyday · <span className="num">{money(balance)}</span>
          </DetailRow>
          {note.trim() && <DetailRow label="Note">{note.trim()}</DetailRow>}
          <DetailRow label="Arrives">Instantly</DetailRow>
          <DetailRow label="Fee">
            <span className="text-mint">Free</span>
          </DetailRow>
        </div>
        <div className="mt-[18px]">
          <SlideToConfirm
            label="Slide to send"
            busyLabel="Sending…"
            description={`Send ${money(value)} to ${to.full}`}
            onConfirm={() => {
              tap()
              setSending(true)
            }}
          />
        </div>
      </Sheet>
    </>
  )
}
