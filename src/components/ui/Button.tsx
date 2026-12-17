import type { ComponentProps } from 'react'
import { buttonClass, type ButtonStyle } from '@/components/ui/button-class'

export function Button({ variant, size, className, ...props }: ComponentProps<'button'> & ButtonStyle) {
  return <button type="button" className={buttonClass({ variant, size }, className)} {...props} />
}
