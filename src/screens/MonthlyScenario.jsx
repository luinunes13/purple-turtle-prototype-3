import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { euro } from '../data.js'
import { monthlyScenario, formatSooner, withExtraBar } from '../scenario.js'
import { FlowScreen } from '../components/Layouts.jsx'
import dividerLine from '../assets/icons/s6a-divider.svg'
import verticalLine from '../assets/icons/s6a-vline.svg'
import dotInterest from '../assets/icons/dot-interest.svg'
import dotPrincipal from '../assets/icons/dot-principal.svg'
import './MonthlyScenario.css'

const PRESETS = [50, 100, 200, 500]

/* 6a_Turtle Path_Monthly scenario */
export default function MonthlyScenario() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { monthlyPlan, setMonthlyPlan } = usePot()
  const initial = state?.amount ?? monthlyPlan
  // One value drives everything: the chips, the "Monthly amount (€)" field,
  // the projection and the chart. Tapping a chip writes its value into the field.
  const [value, setValue] = useState(initial > 0 ? initial.toLocaleString('en-IE') : '')
  const [error, setError] = useState('')

  const amount = Number(value.replace(/,/g, '')) || 0
  const selectedPreset = PRESETS.includes(amount) ? amount : null
  const result = monthlyScenario(amount)
  const bar = amount > 0 ? withExtraBar(result.interestSavedShare) : withExtraBar(0)

  const pickPreset = (preset) => {
    setValue(preset.toLocaleString('en-IE'))
    setError('')
  }

  const handleCustom = (e) => {
    const digits = e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 5)
    setValue(digits ? Number(digits).toLocaleString('en-IE') : '')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (amount <= 0) return setError('Choose or enter a monthly amount.')
    setMonthlyPlan(amount)
    navigate('/monthly-plan-set', { state: { amount } })
  }

  return (
    <FlowScreen>
      <form className="monthly" onSubmit={handleSubmit} noValidate>
        <p className="monthly__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="monthly__title">Monthly scenario</h1>
        <p className="monthly__intro">What if you contributed and paid a fixed extra amount every month?</p>

        <div className="monthly__chips" role="group" aria-label="Monthly amount presets">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className={`monthly__chip${selectedPreset === p ? ' is-selected' : ''}`}
              aria-pressed={selectedPreset === p}
              onClick={() => pickPreset(p)}
            >
              €{p}
            </button>
          ))}
        </div>

        <label className="monthly__label" htmlFor="monthly-amount">
          Monthly amount (€)
        </label>
        <div className={`monthly__input${error ? ' has-error' : ''}`}>
          <span aria-hidden="true">€</span>
          <input
            id="monthly-amount"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={value}
            onChange={handleCustom}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'monthly-error' : undefined}
          />
        </div>
        {error && (
          <p id="monthly-error" className="monthly__error" role="alert">
            {error}
          </p>
        )}
        <p className="monthly__note">Simulated action, no backend or real account is involved.</p>

        <section className="monthly__result" aria-live="polite" aria-label="Projected result">
          <p className="monthly__sooner">{amount > 0 ? formatSooner(result.monthsSooner) : '—'}</p>
          <p className="monthly__free">
            Mortgage-free by <span>{amount > 0 ? result.payoffDate : 'February 2038'}</span>
          </p>
          <p className="monthly__saved">{euro(amount > 0 ? result.interestSaved : 0)} interest saved</p>
          <img className="monthly__divider" src={dividerLine} alt="" width="329" height="1" />
          <p className="monthly__limit">Your lender limits how much of this monthly plan can be applied.</p>
        </section>

        <section className="monthly__chart" aria-labelledby="monthly-chart-title">
          <div className="monthly__chart-main">
            <h2 id="monthly-chart-title" className="monthly__chart-title">
              Where your extra money goes...
            </h2>
            <div className="monthly__bars">
              <figure className="monthly__bar">
                <div className="monthly__stack" aria-hidden="true">
                  <span className="monthly__interest" />
                  <span className="monthly__principal" />
                </div>
                <figcaption>Without extra</figcaption>
              </figure>
              <figure
                className="monthly__bar"
                aria-label={`With ${euro(amount)} a month: ${euro(result.interestSaved)} less interest paid`}
              >
                {/* Same drawing as the design's "With €100/month" bar, sized from the
                    selected amount: the outlined box is the interest the plan removes. */}
                <div className="monthly__with" aria-hidden="true">
                  <span className="monthly__removed" style={{ height: `${bar.saved}px` }}>
                    <span className={`monthly__arrow${bar.saved < 16 ? ' is-hidden' : ''}`}>
                      <svg width="8" height="5" viewBox="0 0 8 5">
                        <path d="M0.6 0.6L4 4L7.4 0.6" stroke="#8B86A0" strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                  <span className="monthly__with-interest" style={{ height: `${bar.interest}px` }} />
                  <span className="monthly__with-principal" />
                </div>
                <figcaption>With {euro(amount)}/month</figcaption>
              </figure>
            </div>
          </div>
          <img className="monthly__vline" src={verticalLine} alt="" width="1" height="190" />
          <div className="monthly__side">
            <p className="monthly__side-note">Illustrative. Matches the plan above.</p>
            <ul className="monthly__legend">
              <li>
                <img src={dotInterest} alt="" width="7" height="7" /> Interest paid
              </li>
              <li>
                <img src={dotPrincipal} alt="" width="7" height="7" /> Principal paid
              </li>
            </ul>
          </div>
        </section>

        <button type="submit" className="monthly__set">
          Set as my monthly plan
        </button>
        <Link to="/" className="monthly__back">
          Back to Home
        </Link>
      </form>
    </FlowScreen>
  )
}
