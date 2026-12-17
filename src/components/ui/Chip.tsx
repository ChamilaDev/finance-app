import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Chip({ selected = false, className, ...props }: ComponentProps<'button'> & { selected?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'press hit inline-flex h-[34px] flex-none cursor-pointer items-center gap-1.5 rounded-full px-[13px] text-[13.5px] font-medium whitespace-nowrap',
        selected ? 'bg-cream text-on-cream' : 'bg-card text-tx-2 hover:text-tx active:text-tx',
        className,
      )}
      {...props}
    />
  )
}
