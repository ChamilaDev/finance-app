import { cn } from '@/lib/utils'

const VARIANTS = {
  cream: 'bg-cream text-on-cream hover:bg-cream-h active:bg-cream-h',
  dark: 'bg-card-2 text-tx hover:bg-line active:bg-line',
  outline: 'bg-transparent text-tx shadow-[inset_0_0_0_1.5px_var(--line-2)] hover:bg-card active:bg-card',
}
const SIZES = {
  md: 'h-12 rounded-xl px-5 text-[15px]',
  sm: 'hit h-9 rounded-md px-3.5 text-[13.5px]',
}

export interface ButtonStyle {
  variant?: keyof typeof VARIANTS
  size?: keyof typeof SIZES
}

/** Button look for things that aren't a <button>, such as a <Link>. */
export const buttonClass = ({ variant = 'cream', size = 'md' }: ButtonStyle = {}, className?: string) =>
  cn(
    'press inline-flex cursor-pointer items-center justify-center gap-2 font-semibold whitespace-nowrap',
    'disabled:pointer-events-none disabled:opacity-40',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
