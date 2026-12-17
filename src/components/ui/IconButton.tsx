import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function IconButton({ className, ...props }: ComponentProps<'button'> & { 'aria-label': string }) {
  return (
    <button
      type="button"
      className={cn(
        'press hit grid size-10 flex-none cursor-pointer place-items-center rounded-lg bg-card text-tx-2',
        'hover:bg-card-2 hover:text-tx active:bg-card-2 active:text-tx',
        className,
      )}
      {...props}
    />
  )
}
