import type { ReactNode } from 'react'

/** A label on the left and its value on the right, for lists of details inside a sheet. */
export function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <span className="flex-none text-tx-3">{label}</span>
      <span className="min-w-0 text-right break-words">{children}</span>
    </div>
  )
}
