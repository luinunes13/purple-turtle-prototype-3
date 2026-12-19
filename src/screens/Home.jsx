import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { mortgage, euro } from '../data.js'
import TopBar from '../components/TopBar.jsx'
import FloatingNav from '../components/FloatingNav.jsx'
import Tour from '../components/Tour.jsx'
import chevronRight from '../assets/icons/chevron-right.svg'
import actionCircle from '../assets/icons/action-circle.svg'
import checkIcon from '../assets/icons/action-check.svg'
import plusIcon from '../assets/icons/action-plus.svg'
import calendarIcon from '../assets/icons/action-calendar.svg'
import realityDivider from '../assets/icons/reality-divider.svg'
import potCardDivider from '../assets/icons/pot-card-divider.svg'
import payoffVisualization from '../assets/icons/payoff-visualization.svg'
import dotLight from '../assets/icons/dot-small-light.svg'
import shieldIcon from '../assets/icons/shield-allowance.svg'
import '../components/AppFrame.css'
import './Home.css'

const ACTIONS = [
  { to: '/record-overpayment', icon: checkIcon, w: 27.5419, h: 20.4431, label: ['I paid extra on', 'my mortgage.'] },
  { to: '/add-to-pot', icon: plusIcon, w: 33, h: 33, label: ['Add to Pot.'] },
  { to: '/monthly', icon: calendarIcon, w: 38, h: 38, label: ['See monthly', 'scenarios.'] },
]

/* Onboarding tour, from the 7 "Onboarding Step N of 7" frames in Figma.
   inset:  how far the spotlight reaches past the target (top, right, bottom, left)
   card:   tooltip left, and its gap below the spotlight (or offset from its top)
   scroll: where Home is scrolled to; a number = target top this far below the top bar */
const TOUR_STEPS = [
  {
    target: '[data-tour="turtle-pot"]',
    inset: [10, 10, 10, 10],
    card: { left: 16, gap: 11 },
    text: 'This is your Turtle Pot. It shows how extra payments could shorten your mortgage.',
  },
  {
    target: '[data-tour="action-0"]',
    inset: [12, 20, 52, 12],
    card: { left: 37, gap: 12 },
    text: 'Already paid extra with your lender? Log it here to update your projection.',
  },
  {
    target: '[data-tour="action-1"]',
    inset: [12, 12, 36, 12],
    card: { left: 40, gap: 9 },
    text: 'Add to Pot saves money here, a little at a time, for a future one-off payment.',
  },
  {
    target: '[data-tour="action-2"]',
    inset: [12, 12, 52, 12],
    card: { left: 37, gap: 11 },
    text: 'See monthly scenarios shows what a bigger or smaller monthly amount could do, before you pick one.',
  },
  {
    target: '[data-tour="monthly-goal"]',
    inset: [10, 10, 10, 10],
    card: { left: 36, gap: 14 },
    scroll: 58,
    text: 'Monthly Goal tracks progress on the scenario you chose, so you can see it adding up.',
  },
  {
    target: '[data-tour="lender-allowance"]',
    inset: [10, 10, 10, 10],
    card: { left: 36, gap: 14 },
    scroll: 58,
    text: 'Lender Allowance is just information. It shows how much more you can overpay this year.',
  },
  {
    target: '[data-tour="pot-could-help"]',
    inset: [8, 8, 8, 8],
    card: { left: 36, fromTop: 84 },
    text: 'See how small payments now could save you money and time later, before you commit.',
    finish: 'Got it',
  },
]

/* "February 2038" → "Feb 2038" */
const short = (d) => d.replace(/^(\w{3})\w*/, '$1')

/* 1_Home_Dashboard (Prototype 3) */
export default function Home() {
  const { balance: pot, monthlyPlan } = usePot()
  const { principal, whatIfPayoff, currentPayoff, interestSaved, allowanceRemaining, overpaymentEventsLeft, monthlyGoal } = mortgage
  const scrollRef = useRef(null)
  const goalSaved = Math.min(monthlyGoal.saved, monthlyPlan)
  const goalPct = Math.min(100, Math.round((goalSaved / monthlyPlan) * 100))

  return (
    <div className="app-shell">
      <TopBar />

      <main className="home3" ref={scrollRef}>
        {/* Dark hero */}
        <section className="home3-hero">
          <h1 className="home3-hero__hello">Hello, Luísa!</h1>
          <Link to="/pot" className="home3-pot" data-tour="turtle-pot" aria-label={`Turtle Pot ${euro(pot)}, available for one-off overpayment. See full Pot summary`}>
            <span className="home3-pot__label">TURTLE POT</span>
            <span className="home3-pot__value">{euro(pot)}</span>
            <span className="home3-pot__sub">Available for one-off overpayment</span>
            <img className="home3-pot__chevron" src={chevronRight} alt="" width="14" height="16" />
          </Link>
        </section>

        {/* Quick actions */}
        <section className="home3-actions" aria-label="Quick actions">
          {ACTIONS.map((a, i) => (
            <Link key={a.to} to={a.to} className="home3-action">
              <span className="home3-action__circle" data-tour={`action-${i}`}>
                <img className="home3-action__bg" src={actionCircle} alt="" width="77" height="77" />
                <img className="home3-action__icon" src={a.icon} alt="" width={a.w} height={a.h} />
              </span>
              <span className="home3-action__label">
                {a.label.map((line, j) => (
                  <span key={j}>{line}</span>
                ))}
              </span>
            </Link>
          ))}
        </section>

        <div className="home3-body">
          {/* Current reality */}
          <section className="home3-reality" aria-labelledby="reality-heading">
            <h2 id="reality-heading" className="home3-reality__label">CURRENT REALITY</h2>
            <p className="home3-reality__title">{euro(principal)} Mortgage Principal</p>
            <p className="home3-reality__text">Based on the balance you entered from a lender statement.</p>
            <img className="home3-reality__divider" src={realityDivider} alt="" width="361" height="2" />
          </section>

          {/* See how your Pot could help */}
          <Link to="/pot-could-help" className="home3-help" aria-labelledby="help-heading" data-tour="pot-could-help">
            <h2 id="help-heading" className="home3-help__title">See how your Pot could help</h2>
            <p className="home3-help__plain">
              In plain terms: paying extra into your Pot reduces what you owe, which can move your
              mortgage-free date earlier.
            </p>
            <p className="home3-help__note">
              This is a projection only. Make your overpayment with your lender, then record it in
              Purple Turtle to update your projection.
            </p>
            <img className="home3-help__divider" src={potCardDivider} alt="" width="329" height="2" />
            <div className="home3-help__timeline">
              <span className="home3-help__with">{short(whatIfPayoff)}, with Pot</span>
              <img src={payoffVisualization} alt="" width="329" height="25" />
              <span className="home3-help__current">{short(currentPayoff)}, current path</span>
            </div>
            <p className="home3-help__saved">{euro(interestSaved)} estimated interest saved</p>
          </Link>

          {/* Monthly goal */}
          <Link to="/monthly" className="home3-goal" data-tour="monthly-goal">
            <span className="home3-goal__row">
              <span className="home3-goal__title">Monthly Goal</span>
              <span className="home3-goal__pct">{goalPct}% complete</span>
            </span>
            <span className="home3-goal__based">Based on the {euro(monthlyPlan)}/month scenario you chose</span>
            <span className="home3-goal__amount">
              {euro(goalSaved)} / {euro(monthlyPlan)}
            </span>
            <span
              className="home3-goal__track"
              role="progressbar"
              aria-label="Monthly goal progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={goalPct}
            >
              <span className="home3-goal__bar" style={{ width: `${goalPct}%` }} />
            </span>
          </Link>

          {/* Lender allowance */}
          <section className="home3-allowance" aria-label="Lender allowance" data-tour="lender-allowance">
            <div>
              <h2 className="home3-allowance__title">LENDER ALLOWANCE</h2>
              <p className="home3-allowance__meta">
                {euro(allowanceRemaining)} remaining
                <img src={dotLight} alt="" width="3" height="3" />
                {overpaymentEventsLeft} event left
              </p>
            </div>
            <img src={shieldIcon} alt="" width="17" height="19" />
          </section>
        </div>
      </main>

      <FloatingNav />
      <Tour steps={TOUR_STEPS} scrollRef={scrollRef} />
    </div>
  )
}
