import { motion } from 'motion/react'
import { useId } from 'react'
import { spring } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface SegmentedProps<T extends string> {
  /** Names the group for screen readers. */
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  className?: string
}

export function Segmented<T extends string>({ label, options, value, onChange, className }: SegmentedProps<T>) {
  const pill = useId()
  return (
    <div role="group" aria-label={label} className={cn('flex gap-1 rounded-lg bg-card p-1', className)}>
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'hit h-[34px] flex-1 cursor-pointer rounded-sm text-[13.5px] font-semibold transition-colors',
              selected ? 'text-tx' : 'text-tx-3 hover:text-tx-2 active:text-tx-2',
            )}
          >
            {selected && (
              <motion.span layoutId={pill} transition={spring} className="absolute inset-0 rounded-sm bg-card-2" />
            )}
            <span className="relative">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
