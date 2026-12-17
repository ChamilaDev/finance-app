import type { KeypadKey } from '@/components/ui/Keypad'

const MAX_DIGITS = 7
const MAX_DECIMALS = 2

/** The typed amount after a key press. Keys that would break the limits do nothing. */
export function pressKey(amount: string, key: KeypadKey): string {
  if (key === 'delete') return amount.slice(0, -1) || '0'
  const [, decimals] = amount.split('.')
  if (key === '.') return decimals === undefined ? `${amount}.` : amount
  if (amount === '0') return key
  if (decimals !== undefined && decimals.length >= MAX_DECIMALS) return amount
  if (amount.replace('.', '').length >= MAX_DIGITS) return amount
  return amount + key
}

/** Adds commas but keeps exactly what was typed after the point: "1234.5" → "1,234.5". */
export function formatTyped(amount: string): string {
  const [whole, decimals] = amount.split('.')
  return Number(whole).toLocaleString('en-US') + (decimals === undefined ? '' : `.${decimals}`)
}
