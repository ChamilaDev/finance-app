import { cn } from '@/lib/utils'

interface SwitchProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export function Switch({ label, checked, onChange, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'hit h-7 w-[46px] flex-none cursor-pointer rounded-full transition-colors duration-250 active:opacity-80 disabled:opacity-40',
        checked ? 'bg-mint' : 'bg-line-2',
      )}
    >
      <span
        className={cn(
          'absolute top-[3px] left-[3px] size-[22px] rounded-full transition duration-300 ease-fa',
          checked ? 'translate-x-[18px] bg-bg' : 'bg-tx',
        )}
      />
    </button>
  )
}
