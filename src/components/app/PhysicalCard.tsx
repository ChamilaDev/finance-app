import { Lock } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { CARD_LIMIT, type PaymentCard, USER } from '@/data/demo'
import { backdrop, CARD_FLIP_MS, ease } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface PhysicalCardProps {
  card: PaymentCard
  flipped: boolean
  /** Show the full number and CVC on the back. */
  revealed: boolean
  frozen: boolean
  onFlip: () => void
}

const FACE = 'absolute inset-0 flex flex-col overflow-hidden rounded-2xl px-[22px] py-5 text-left [backface-visibility:hidden]'

/** The bank card. Tap to turn it over. Also draws the virtual card, in cream. */
export function PhysicalCard({ card, flipped, revealed, frozen, onFlip }: PhysicalCardProps) {
  return (
    <div className="[perspective:1000px]">
      <motion.button
        type="button"
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={`${card.label} card ending ${card.last4}${frozen ? ', frozen' : ''}. Turn over`}
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: CARD_FLIP_MS / 1000, ease }}
        className="relative block aspect-[1.586] w-full cursor-pointer rounded-2xl [transform-style:preserve-3d]"
      >
        <Front card={card} frozen={frozen} />
        <Back card={card} revealed={revealed} />
      </motion.button>
    </div>
  )
}

function Front({ card, frozen }: { card: PaymentCard; frozen: boolean }) {
  const virtual = card.id === 'virtual'
  return (
    <span
      className={cn(FACE, 'justify-between shadow-[0_24px_40px_-18px_rgb(0_0_0/.8)] transition-colors duration-300')}
      style={{ background: card.bg, color: card.fg }}
    >
      <svg viewBox="0 0 350 220" aria-hidden="true" className="absolute inset-0 size-full opacity-[.22]">
        <g fill="none" stroke="currentColor">
          {[150, 170, 190, 210].map((y) => (
            <path key={y} d={`M-10 ${y}c40-30 80-30 120 0s80 30 120 0 80-30 120 0`} />
          ))}
        </g>
      </svg>
      {!frozen && (
        <span
          className={cn(
            'absolute inset-y-0 left-0 w-1/2 animate-shine bg-linear-to-r from-transparent to-transparent',
            virtual ? 'via-white/50' : 'via-white/12',
          )}
          // Parked out of sight before the first sweep, and for good with reduced motion
          style={{ transform: 'translateX(-120%)' }}
        />
      )}

      <span className="relative flex items-center justify-between">
        <b className="text-[17px] tracking-[-.03em]">Fathom</b>
        <span className="lbl text-inherit opacity-75">{card.kind}</span>
      </span>
      <span
        className={cn('relative h-8 w-[42px] rounded-[7px] bg-linear-135 from-[#d9c08a] to-[#a88b4f]', virtual && 'invisible')}
      />
      <span className="relative flex items-end justify-between">
        <span className="flex flex-col gap-1">
          <span className="num text-[17px] tracking-[.04em]">•••• {card.last4}</span>
          <span className="text-xs uppercase opacity-75">
            {USER.first} {USER.last} · <span className="num">{card.expiry}</span>
          </span>
        </span>
        <svg width="44" height="28" viewBox="0 0 44 28" fill="currentColor" aria-hidden="true">
          <circle cx="15" cy="14" r="12" opacity=".55" />
          <circle cx="29" cy="14" r="12" opacity=".3" />
        </svg>
      </span>

      <AnimatePresence initial={false}>
        {frozen && (
          <motion.span
            variants={backdrop}
            initial="hidden"
            animate="show"
            exit="exit"
            transition={{ duration: 0.4 }}
            className={cn(
              'absolute inset-0 flex flex-col items-center justify-center gap-1.5 backdrop-blur-[6px]',
              virtual ? 'bg-[#7f98b5]/55 text-on-cream' : 'bg-[#c8e1ff]/18 text-[#e6f0ff]',
            )}
          >
            <Lock size={34} strokeWidth={1.7} aria-hidden="true" />
            <b>Frozen</b>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}

function Back({ card, revealed }: { card: PaymentCard; revealed: boolean }) {
  return (
    <span className={cn(FACE, '[transform:rotateY(180deg)] justify-center gap-3.5 bg-card-2')}>
      <span className="flex flex-col">
        <span className="lbl">Card number</span>
        <span className="num mt-1 text-lg">{revealed ? card.number : `•••• •••• •••• ${card.last4}`}</span>
      </span>
      <span className="flex gap-7">
        <span className="flex flex-col">
          <span className="lbl">Expires</span>
          <span className="num">{card.expiry}</span>
        </span>
        <span className="flex flex-col">
          <span className="lbl">CVC</span>
          <span className="num">{revealed ? card.cvc : '•••'}</span>
        </span>
      </span>
      <span className="text-xs text-tx-3">
        {revealed ? (
          <>
            Hides again after <span className="num">{CARD_LIMIT.revealSeconds}</span> seconds
          </>
        ) : (
          'Tap “Show details” to see the full number'
        )}
      </span>
    </span>
  )
}
