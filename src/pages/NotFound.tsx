import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="app-frame safe-top safe-bottom items-center justify-center px-5 text-center">
      <h1 className="text-[26px] font-semibold tracking-[-.025em]">Page not found</h1>
      <p className="mt-1 text-tx-2">That screen doesn't exist.</p>
      <Link
        to="/app/home"
        className="press mt-5 inline-flex h-12 items-center rounded-xl bg-cream px-5 font-semibold text-on-cream hover:bg-cream-h active:bg-cream-h"
      >
        Back to Home
      </Link>
    </main>
  )
}
