import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export { money } from '@/data/demo'

/** Join class names; later Tailwind classes win over earlier ones. */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs))

/** Whole dollars, for copy such as "$2,400 budget". Use money() for exact amounts. */
export const dollars = (n: number): string => '$' + Math.round(n).toLocaleString('en-US')
