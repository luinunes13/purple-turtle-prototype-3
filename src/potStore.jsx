import { createContext, useContext, useEffect, useState } from 'react'
import { mortgage } from './data.js'

/* Shared Turtle Pot balance and monthly plan. Adding money (4a) and setting
   a monthly plan (6a) update them everywhere.
   Kept for the browser session so a page refresh doesn't lose a top-up. */
const PotContext = createContext(null)
const KEY = 'purple-turtle:pot-additions'
const PLAN_KEY = 'purple-turtle:monthly-plan'

const load = (key, fallback) => {
  try {
    return JSON.parse(sessionStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

const save = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: keep in memory only */
  }
}

export function PotProvider({ children }) {
  const [additions, setAdditions] = useState(() => load(KEY, []))
  const [monthlyPlan, setMonthlyPlan] = useState(() => load(PLAN_KEY, mortgage.monthlyGoal.target))

  useEffect(() => save(KEY, additions), [additions])
  useEffect(() => save(PLAN_KEY, monthlyPlan), [monthlyPlan])

  const added = additions.reduce((sum, a) => sum + a, 0)
  const value = {
    balance: mortgage.pot + added,
    additions, // newest last
    addToPot: (amount) => setAdditions((list) => [...list, amount]),
    monthlyPlan,
    setMonthlyPlan,
  }
  return <PotContext.Provider value={value}>{children}</PotContext.Provider>
}

export const usePot = () => useContext(PotContext)
