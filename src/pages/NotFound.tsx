import { Link } from 'react-router-dom'
import { buttonClass } from '@/components/ui/button-class'

export function NotFound() {
  return (
    <main className="flex h-full flex-col items-center justify-center px-5 text-center">
      <h1 className="text-[26px] font-semibold tracking-[-.025em]">Page not found</h1>
      <p className="mt-1 mb-5 text-tx-2">That screen doesn't exist.</p>
      <Link to="/app/home" className={buttonClass()}>
        Back to Home
      </Link>
    </main>
  )
}
