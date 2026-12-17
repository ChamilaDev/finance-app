import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { money } from '@/data/demo'

export { money }

/** Join class names; later Tailwind classes win over earlier ones. */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs))

/** Whole dollars, for copy such as "$2,400 budget". Use money() for exact amounts. */
export const dollars = (n: number): string => '$' + Math.round(n).toLocaleString('en-US')

/** Drops the cents when there are none: "$36", "$43.20". */
export const shortMoney = (n: number): string => (Number.isInteger(n) ? dollars(n) : money(n))
