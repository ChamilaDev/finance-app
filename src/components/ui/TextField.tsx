import { type ComponentProps, useId } from 'react'
import { cn } from '@/lib/utils'

interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  /** Shown inside the field before the text, e.g. "$". */
  prefix?: string
  error?: string
}

export function TextField({ label, prefix, error, className, ...props }: TextFieldProps) {
  const id = useId()
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-[13.5px] text-tx-2">
        {label}
      </label>
      <div
        className={cn(
          'flex h-12 items-center gap-1 rounded-lg bg-card px-3.5 focus-within:shadow-[inset_0_0_0_1.5px_var(--cream)]',
          error && 'shadow-[inset_0_0_0_1.5px_var(--coral)]',
        )}
      >
        {prefix && (
          <span aria-hidden="true" className="num text-tx-3">
            {prefix}
          </span>
        )}
        <input
          id={id}
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn('h-full min-w-0 flex-1 bg-transparent placeholder:text-tx-4', prefix && 'num')}
          style={{ outline: 'none' }}
          {...props}
        />
      </div>
      {error && (
        <span id={`${id}-error`} role="alert" className="text-xs text-coral">
          {error}
        </span>
      )}
    </div>
  )
}
