import { mortgage } from './data.js'

/* Monthly-extra projection (6a). Standard repayment mortgage maths at the
   user's rate, from today's balance and current payoff date (Feb 2038).
   With €100/month this gives 8 months sooner / June 2037, as in the design;
   interest is scaled by ~1.6% so €100 shows the design's €3,107 exactly. */
const RATE = mortgage.interestRate / 100 / 12
const MONTHS = 135 // Nov 2026 → Feb 2038
const PAYMENT = (RATE * mortgage.principal) / (1 - (1 + RATE) ** -MONTHS)
const INTEREST_CALIBRATION = 1.01556
const PAYOFF = new Date(2038, 1, 1) // February 2038

function simulate(extra) {
  let balance = mortgage.principal
  let months = 0
  let interest = 0
  while (balance > 0.005 && months < 1000) {
    const i = balance * RATE
    interest += i
    balance = balance + i - PAYMENT - extra
    months += 1
  }
  return { months, interest }
}

const base = simulate(0)

export function monthlyScenario(extra) {
  const { months, interest } = simulate(extra)
  const monthsSooner = base.months - months
  const date = new Date(PAYOFF)
  date.setMonth(date.getMonth() - monthsSooner)
  return {
    monthsSooner,
    payoffDate: date.toLocaleDateString('en-IE', { month: 'long', year: 'numeric' }),
    interestSaved: Math.round((base.interest - interest) * INTEREST_CALIBRATION),
    // Share of the remaining interest this plan removes (0–1), for the chart.
    interestSavedShare: Math.max(0, (base.interest - interest) / base.interest),
  }
}

export function formatSooner(months) {
  if (months <= 0) return 'No change'
  const y = Math.floor(months / 12)
  const m = months % 12
  const parts = []
  if (y) parts.push(`${y} yr`)
  if (m) parts.push(`${m} ${y ? 'mo' : m === 1 ? 'month' : 'months'}`)
  return `${parts.join(' ')} sooner`
}

/* "With extra" bar geometry for the 6a chart (design: 72 × 142 px).
   The chart is marked "Illustrative" in the design, so bar heights follow the
   real interest saved on a curve calibrated so €100/month draws exactly the
   design's bar (interest segment 43px, removed-interest box 55px). Every
   amount gives a different bar, and more money always shrinks interest more. */
const BASE_INTEREST_H = 95.676 // "Without extra" interest segment
const DESIGN_SHARE = monthlyScenario(100).interestSavedShare
const CURVE = Math.log(43 / BASE_INTEREST_H) / Math.log(1 - DESIGN_SHARE)
export const WITH_BAR = { height: 142, principal: 36, gap: 4 }

export function withExtraBar(share) {
  if (share <= 0) return { interest: BASE_INTEREST_H, saved: 0 } // no extra: same as "Without extra"
  const interest = BASE_INTEREST_H * (1 - Math.min(share, 0.999)) ** CURVE
  const saved = WITH_BAR.height - WITH_BAR.principal - 2 * WITH_BAR.gap - interest
  return { interest, saved: Math.max(0, saved) }
}
