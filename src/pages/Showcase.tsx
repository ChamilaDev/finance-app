import { ArrowLeft, ChartPie, CreditCard, PiggyBank, Send, Users } from 'lucide-react'
import { motion } from 'motion/react'
import { Logo } from '@/components/app/Logo'
import { InstallTip } from '@/components/showcase/InstallTip'
import { PhoneFrame } from '@/components/showcase/PhoneFrame'
import { QrPanel } from '@/components/showcase/QrPanel'
import { ease, rise, stagger } from '@/lib/motion'

const FEATURES = [
  { Icon: ChartPie, text: 'Budgets that show what’s safe to spend today' },
  { Icon: CreditCard, text: 'A card you can flip, freeze and set limits on' },
  { Icon: Send, text: 'Money sent with one slide' },
  { Icon: Users, text: 'Bills split to the cent' },
  { Icon: PiggyBank, text: 'Savings goals that grow with round-ups' },
]

const PORTFOLIO_URL = (import.meta.env.VITE_PORTFOLIO_URL as string | undefined)?.trim()

/** "/" on anything bigger than a phone. Under 900px the order is intro, phone, QR code. */
export function Showcase() {
  return (
    // The body never scrolls, so this page scrolls by itself when the window is small
    <main className="h-dvh overflow-x-hidden overflow-y-auto">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mx-auto grid min-h-full max-w-[1200px] content-center justify-items-center gap-y-10 px-6 py-10 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:justify-items-start min-[900px]:gap-x-12 min-[900px]:gap-y-7 min-[900px]:px-10 min-[900px]:py-3 [@media(min-width:900px)_and_(max-height:720px)]:gap-y-5"
      >
        <div className="w-full max-w-[480px] self-end">
          <motion.div variants={rise} className="flex items-center gap-4">
            <Logo size={52} />
            <h1 className="text-[56px] leading-none font-bold tracking-[-.045em]">Fathom</h1>
          </motion.div>
          <motion.p variants={rise} className="mt-5 text-lg leading-normal text-pretty text-tx-2">
            A calm, dark-mode money app: budgets, cards, splitting bills and savings goals.
          </motion.p>
          <motion.ul variants={rise} className="mt-6 flex flex-col gap-2.5 text-pretty [@media(min-width:900px)_and_(max-height:720px)]:mt-4 [@media(min-width:900px)_and_(max-height:720px)]:gap-1.5">
            {FEATURES.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" className="flex-none text-tx-3" />
                {text}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 36 },
            show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease } },
          }}
          className="self-center min-[900px]:col-start-2 min-[900px]:row-span-2 min-[900px]:row-start-1"
        >
          <PhoneFrame />
        </motion.div>

        {/* relative: keeps the phone's shadow off the QR code when the columns are stacked */}
        <div className="relative flex w-full max-w-[480px] flex-col gap-5 self-start [@media(min-width:900px)_and_(max-height:720px)]:gap-3">
          <motion.div variants={rise}>
            <QrPanel />
          </motion.div>
          <motion.div variants={rise}>
            <InstallTip />
          </motion.div>
          <motion.div variants={rise} className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13.5px] text-tx-3">
            <span>Built with React, Vite and Tailwind</span>
            {PORTFOLIO_URL && (
              <a
                href={PORTFOLIO_URL}
                className="inline-flex min-h-11 items-center gap-1.5 font-medium text-tx-2 hover:text-tx active:text-tx"
              >
                <ArrowLeft size={16} strokeWidth={1.7} aria-hidden="true" />
                Back to portfolio
              </a>
            )}
          </motion.div>
        </div>
      </motion.div>
    </main>
  )
}
