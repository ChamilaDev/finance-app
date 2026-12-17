import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { dollars } from '@/lib/utils'
import { reachedBy } from '@/store/goals'

const MAX_TARGET = 1_000_000
const MAX_MONTHS = 50 * 12

/** Whole dollars, with or without "$" and commas. Null when it isn't a number above zero. */
const parseDollars = (text: string): number | null => {
  const digits = text.replace(/[$,\s]/g, '')
  const value = Number(digits)
  return /^\d+$/.test(digits) && value > 0 ? value : null
}

const checkTarget = (target: number | null) => {
  if (target === null) return 'Enter a whole dollar amount, like 1200.'
  if (target > MAX_TARGET) return `The most you can aim for is ${dollars(MAX_TARGET)}.`
}

const checkMonthly = (monthly: number | null, target: number | null) => {
  if (monthly === null) return 'Enter a whole dollar amount, like 100.'
  if (target === null) return
  if (monthly > target) return 'This is more than the target.'
  if (target / monthly > MAX_MONTHS) return 'That would take over 50 years. Try saving more.'
}

export interface GoalDraft {
  name: string
  target: number
  monthly: number
}

export function NewGoalForm({ onAdd }: { onAdd: (goal: GoalDraft) => void }) {
  const [name, setName] = useState('')
  const [targetText, setTargetText] = useState('')
  const [monthlyText, setMonthlyText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const target = parseDollars(targetText)
  const monthly = parseDollars(monthlyText)
  const errors = {
    name: name.trim() ? undefined : 'Give your goal a name.',
    target: checkTarget(target),
    monthly: checkMonthly(monthly, target),
  }
  // Errors wait for the first try, then update while typing
  const shown: Partial<typeof errors> = submitted ? errors : {}

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
        if (errors.name || errors.target || errors.monthly || target === null || monthly === null) return
        onAdd({ name: name.trim(), target, monthly })
      }}
    >
      <h2 className="text-lg font-semibold tracking-[-.015em]">New goal</h2>
      <TextField
        label="What are you saving for?"
        placeholder="A new bike"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={30}
        error={shown.name}
      />
      <div className="grid grid-cols-2 items-start gap-3">
        <TextField
          label="Target"
          prefix="$"
          inputMode="numeric"
          placeholder="1,200"
          value={targetText}
          onChange={(event) => setTargetText(event.target.value)}
          maxLength={12}
          error={shown.target}
        />
        <TextField
          label="Each month"
          prefix="$"
          inputMode="numeric"
          placeholder="100"
          value={monthlyText}
          onChange={(event) => setMonthlyText(event.target.value)}
          maxLength={12}
          error={shown.monthly}
        />
      </div>
      {target !== null && monthly !== null && !errors.target && !errors.monthly && (
        <p className="text-[13.5px] text-tx-2">
          You’d get there by <b className="text-tx">{reachedBy(target, monthly)}</b>.
        </p>
      )}
      <Button type="submit">Add goal</Button>
    </form>
  )
}
