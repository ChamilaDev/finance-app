import { Check, Copy } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'

type CopyState = 'idle' | 'copied' | 'failed'

export function QrPanel() {
  const [state, setState] = useState<CopyState>('idle')
  const url = `${window.location.origin}/app`

  useEffect(() => {
    if (state !== 'copied') return
    const timer = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      // Blocked by the browser, or not a secure (https) page
      setState('failed')
    }
  }

  const Icon = state === 'copied' ? Check : Copy

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <div className="flex-none rounded-2xl bg-cream p-5">
        <QRCodeSVG
          value={url}
          size={168}
          level="M"
          fgColor="#12110f"
          bgColor="transparent"
          title="QR code that opens Fathom"
          className="block"
        />
      </div>
      <div className="min-w-0 flex-[1_1_180px]">
        <p className="text-[17px] leading-snug font-semibold text-balance">
          Scan to open it on your phone. No install needed.
        </p>
        <p className="num mt-2 text-xs break-all text-tx-3">{url.replace(/^https?:\/\//, '')}</p>
        <Button variant="dark" size="sm" className="mt-3.5" onClick={() => void copy()}>
          <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
          {state === 'copied' ? 'Link copied' : 'Copy link'}
        </Button>
        <p role="status" className={state === 'failed' ? 'mt-2 text-xs text-coral' : 'sr-only'}>
          {state === 'copied' && 'Link copied'}
          {state === 'failed' && 'Couldn’t copy. Select the address above instead.'}
        </p>
      </div>
    </div>
  )
}
