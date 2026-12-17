import { ChevronRight, Eye, EyeOff, Lock, type LucideIcon, RotateCcw, ShieldAlert, Snowflake } from 'lucide-react'
import { motion } from 'motion/react'
import { type CSSProperties, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PhysicalCard } from '@/components/app/PhysicalCard'
import { Button } from '@/components/ui/Button'
import { Card as Panel } from '@/components/ui/Card'
import { Segmented } from '@/components/ui/Segmented'
import { Sheet } from '@/components/ui/Sheet'
import { Switch } from '@/components/ui/Switch'
import { CARD_CONTROLS, CARD_LIMIT, CARDS } from '@/data/demo'
import { tap } from '@/lib/haptics'
import { BAR_MS, ease, rise, stagger } from '@/lib/motion'
import { dollars, money } from '@/lib/utils'
import { useApp } from '@/store/app'
import { type CardId, useCard } from '@/store/card'
import { toast } from '@/store/toast'

const KINDS = CARDS.map(({ id, label }) => ({ value: id, label }))

export function Card() {
  const { cardId, selectCard, frozen: frozenCards, setFrozen } = useCard()
  const card = CARDS.find((c) => c.id === cardId) ?? CARDS[0]
  const frozen = frozenCards[card.id]
  const [flipped, setFlipped] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const showDetails = (show: boolean) => {
    setRevealed(show)
    setFlipped(show)
  }

  useEffect(() => {
    if (!revealed) return
    const timer = setTimeout(() => {
      setRevealed(false)
      setFlipped(false)
    }, CARD_LIMIT.revealSeconds * 1000)
    return () => clearTimeout(timer)
  }, [revealed])

  const pickCard = (id: CardId) => {
    selectCard(id)
    showDetails(false)
  }

  const toggleFreeze = () => {
    tap()
    setFrozen(card.id, !frozen)
    toast(frozen ? 'Card is active again' : 'Card frozen. No payments will go through.')
  }

  const DetailsIcon = revealed ? EyeOff : Eye

  return (
    <main className="app-scroll">
      <motion.div variants={stagger} initial="hidden" animate="show" className="safe-top flex flex-col gap-[18px] px-5 pb-6">
        <motion.div variants={rise} className="flex items-center justify-between">
          <h1 className="text-[26px] leading-[1.15] font-semibold tracking-[-.025em]">Card</h1>
          <Segmented label="Which card" options={KINDS} value={card.id} onChange={pickCard} className="w-[190px]" />
        </motion.div>

        <motion.div variants={rise}>
          <PhysicalCard
            card={card}
            flipped={flipped}
            revealed={revealed}
            frozen={frozen}
            onFlip={() => setFlipped(!flipped)}
          />
          {/* The card is one button, so its details are read out from here */}
          <p role="status" className="sr-only">
            {revealed && `Card number ${card.number}. Expires ${card.expiry}. CVC ${card.cvc}.`}
          </p>
        </motion.div>

        <motion.div variants={rise} className="flex gap-2.5">
          <Button variant="dark" className="flex-1 px-3" onClick={() => showDetails(!revealed)}>
            <DetailsIcon size={18} strokeWidth={1.7} aria-hidden="true" />
            {revealed ? 'Hide details' : 'Show details'}
          </Button>
          <Button variant={frozen ? 'cream' : 'dark'} className="flex-1 px-3" onClick={toggleFreeze}>
            <Snowflake size={18} strokeWidth={1.7} aria-hidden="true" />
            {frozen ? 'Unfreeze' : 'Freeze'}
          </Button>
        </motion.div>

        <motion.div variants={rise}>
          <DailyLimit />
        </motion.div>
        <motion.div variants={rise}>
          <Controls />
        </motion.div>
        <motion.div variants={rise}>
          <MoreRows />
        </motion.div>
      </motion.div>
    </main>
  )
}

function DailyLimit() {
  const limit = useCard((s) => s.dailyLimit)
  const setLimit = useCard((s) => s.setDailyLimit)
  const { min, max, step, usedToday } = CARD_LIMIT
  const filled = (limit - min) / (max - min)

  return (
    <Panel className="px-[18px] py-4">
      <div className="flex items-center justify-between">
        <label htmlFor="daily-limit" className="lbl">
          Daily spending limit
        </label>
        <b>
          <span className="num">{dollars(limit)}</span> a day
        </b>
      </div>
      <input
        id="daily-limit"
        type="range"
        min={min}
        max={max}
        step={step}
        value={limit}
        onChange={(event) => setLimit(Number(event.target.value))}
        aria-valuetext={`${dollars(limit)} a day`}
        className="slider mt-1"
        // The thumb is 26px wide and stops at the ends of the track, so its centre moves over the width minus 26px
        style={{ '--fill': `calc(13px + (100% - 26px) * ${filled})` } as CSSProperties}
      />
      <div className="num flex justify-between text-[11px] text-tx-3">
        <span>{dollars(min)}</span>
        <span>{dollars(max)}</span>
      </div>
      <div className="mt-3.5 border-t border-line pt-3.5">
        <div className="flex justify-between text-xs">
          <span>
            <span className="num">{money(usedToday)}</span> used today
          </span>
          <span className="text-tx-3">
            <span className="num">{money(limit - usedToday)}</span> left
          </span>
        </div>
        <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-card-2">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: BAR_MS / 1000, ease }}
            className="h-full origin-left rounded-full bg-cream"
            style={{ width: `${Math.min(1, usedToday / limit) * 100}%` }}
          />
        </div>
      </div>
    </Panel>
  )
}

function Controls() {
  const controls = useCard((s) => s.controls)
  const setControl = useCard((s) => s.setControl)
  return (
    <Panel className="divide-y divide-line px-[18px] py-1">
      {CARD_CONTROLS.map(({ id, title, detail, mark }) => (
        <div key={id} className="flex items-center gap-3 py-[13px]">
          <span aria-hidden="true" className={`${TILE} text-[11px] font-bold`}>
            {mark}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <b className="text-[13.5px]">{title}</b>
            <span className="text-xs text-tx-3">{detail}</span>
          </span>
          <Switch label={title} checked={controls[id]} onChange={(on) => setControl(id, on)} />
        </div>
      ))}
    </Panel>
  )
}

const TILE = 'grid size-9 flex-none place-items-center rounded-md bg-card-2 text-tx-2'

function MoreRows() {
  const navigate = useNavigate()
  const reset = useApp((s) => s.reset)
  const [confirming, setConfirming] = useState(false)

  return (
    <>
      <Panel className="divide-y divide-line px-[18px] py-1">
        <Row icon={Lock} label="Change PIN" onClick={() => toast('Demo only. There’s no PIN to change.')} />
        <Row
          icon={ShieldAlert}
          label="Report lost or stolen"
          onClick={() => toast('Demo only. Try Freeze to block the card.')}
        />
        <Row icon={RotateCcw} label="Reset demo" onClick={() => setConfirming(true)} />
      </Panel>

      <Sheet open={confirming} onClose={() => setConfirming(false)} label="Reset demo">
        <h2 className="text-lg font-semibold tracking-[-.015em]">Reset the demo?</h2>
        <p className="mt-1.5 text-tx-2">
          This clears everything you’ve changed, such as transfers, budgets and card settings, and signs you out.
        </p>
        <div className="mt-5 flex gap-2">
          <Button variant="dark" className="flex-1" onClick={() => setConfirming(false)}>
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              reset()
              void navigate('/app', { replace: true })
            }}
          >
            Reset demo
          </Button>
        </div>
      </Sheet>
    </>
  )
}

function Row({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="press flex w-full cursor-pointer items-center gap-3 py-[13px] text-left active:opacity-80"
    >
      <span className={TILE}>
        <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <b className="flex-1 text-[13.5px]">{label}</b>
      <ChevronRight size={16} strokeWidth={1.7} aria-hidden="true" className="flex-none" />
    </button>
  )
}
