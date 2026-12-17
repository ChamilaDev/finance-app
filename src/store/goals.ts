import { type Goal, GOALS, GOALS_MONTH, TODAY } from '@/data/demo'
import { createSessionStore } from '@/store/session'

type NewGoal = Pick<Goal, 'name' | 'target' | 'monthly'>

interface GoalsState {
  /** Dollars added in this session, by goal id. */
  topUps: Record<string, number>
  /** Auto-save switches the user changed, by goal id. */
  autoSave: Record<string, boolean>
  roundUps: boolean
  /** Goals created in this session. */
  added: Omit<Goal, 'by'>[]
  topUp: (id: string, amount: number) => void
  setAutoSave: (id: string, on: boolean) => void
  setRoundUps: (on: boolean) => void
  /** Returns the new goal's id. */
  addGoal: (goal: NewGoal) => string
}

/** Colours the demo goals don't use come first. */
const PALETTE = ['#c3a6ff', '#f29ccf', '#ff8a6b', '#86b7ff', '#f2c46b', '#7fd4a4']

export const useGoalsStore = createSessionStore<GoalsState>('goals', (set, get) => ({
  topUps: {},
  autoSave: {},
  roundUps: true,
  added: [],
  topUp: (id, amount) => set((s) => ({ topUps: { ...s.topUps, [id]: (s.topUps[id] ?? 0) + amount } })),
  setAutoSave: (id, on) => set((s) => ({ autoSave: { ...s.autoSave, [id]: on } })),
  setRoundUps: (roundUps) => set({ roundUps }),
  addGoal: (goal) => {
    const count = get().added.length
    const id = `goal-${count + 1}`
    const color = PALETTE[count % PALETTE.length]
    set((s) => ({ added: [...s.added, { ...goal, id, color, saved: 0, autoSave: true }] }))
    return id
  },
}))

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** The month a goal is reached, counting from the demo's today: 1520 left at 380 a month → "Apr 2027". */
export function reachedBy(left: number, monthly: number): string {
  const [year, month] = TODAY.iso.split('-').map(Number)
  const index = month - 1 + Math.ceil(left / monthly)
  return `${MONTH_NAMES[index % 12]} ${year + Math.floor(index / 12)}`
}

/** All goals with this session's changes, plus the totals. */
export const useGoals = () => {
  const { topUps, autoSave, added } = useGoalsStore()
  const goals = [...GOALS, ...added].map((goal) => {
    const saved = goal.saved + (topUps[goal.id] ?? 0)
    const left = Math.max(0, goal.target - saved)
    return { ...goal, saved, left, by: reachedBy(left, goal.monthly), autoSave: autoSave[goal.id] ?? goal.autoSave }
  })
  return {
    goals,
    total: goals.reduce((sum, goal) => sum + goal.saved, 0),
    addedThisMonth: Object.values(topUps).reduce((sum, amount) => sum + amount, GOALS_MONTH.addedThisMonth),
  }
}

export type GoalProgress = ReturnType<typeof useGoals>['goals'][number]
