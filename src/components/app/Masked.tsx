import type { ReactNode } from 'react'

/** An amount that turns into dots while balances are hidden. Screen readers hear "hidden". */
export function Masked({ hidden, dots = '••••', children }: { hidden: boolean; dots?: string; children: ReactNode }) {
  if (!hidden) return children
  return (
    <>
      <span aria-hidden="true">{dots}</span>
      <span className="sr-only">hidden</span>
    </>
  )
}
