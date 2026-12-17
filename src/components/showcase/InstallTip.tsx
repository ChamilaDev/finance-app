import { EllipsisVertical } from 'lucide-react'

export function InstallTip() {
  return (
    <p className="max-w-[440px] text-[13.5px] text-tx-3">
      On your phone, tap <b className="font-semibold text-tx-2">Share → Add to Home Screen</b> (iPhone) or{' '}
      <b className="font-semibold whitespace-nowrap text-tx-2">
        <EllipsisVertical size={14} strokeWidth={1.7} role="img" aria-label="the menu" className="-mx-0.5 inline align-[-2px]" /> → Install app
      </b>{' '}
      (Android) to open it full screen.
    </p>
  )
}
