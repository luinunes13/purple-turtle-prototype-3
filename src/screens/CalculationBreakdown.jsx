import { Link, useLocation } from 'react-router-dom'
import { mortgage, overpaymentScenario, euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import shieldIcon from '../assets/icons/shield-light.svg'
import divider1 from '../assets/icons/s3c-divider-1.svg'
import divider2 from '../assets/icons/s3c-divider-2.svg'
import divider3 from '../assets/icons/s3c-divider-3.svg'
import './CalculationBreakdown.css'

/* 3c_Turtle Path_Calculation breakdown (Idea 3) */
export default function CalculationBreakdown() {
  const { state } = useLocation()
  const amount = state?.amount ?? overpaymentScenario.defaultAmount
  const { payoffFromShort, payoffToShort, soonerLong, interestSaved } = overpaymentScenario

  return (
    <FlowScreen>
      <div className="calc">
        <p className="calc__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="calc__title">How this was calculated</h1>

        <div className="calc__notice">
          <img src={shieldIcon} alt="" width="17" height="17" />
          <p>
            Based only on the numbers you have entered. Purple Turtle has no connection to your bank, so
            this is where you can check the app got it right.
          </p>
        </div>

        <dl className="calc__card">
          <div className="calc__row">
            <dt className="calc__label calc__label--first">Your extra payment</dt>
            <dd className="calc__value">{euro(amount)}</dd>
          </div>
          <p className="calc__desc calc__desc--plain">Applied directly to what you owe on your mortgage.</p>
          <img className="calc__divider calc__divider--1" src={divider1} alt="" width="329" height="1" />

          {/* Figma shows €17,850 (the Pot minus €150); the app shows the principal after the payment */}
          <div className="calc__row">
            <dt className="calc__label">New principal</dt>
            <dd className="calc__value">{euro(mortgage.principal - amount)}</dd>
          </div>
          <p className="calc__desc calc__desc--tight">
            At your rate of {mortgage.interestRate}%, a lower balance means less interest charged every
            month.
          </p>
          <img className="calc__divider" src={divider2} alt="" width="329" height="1" />

          <div className="calc__row">
            <dt className="calc__label">Payoff date</dt>
            <dd className="calc__value">
              {payoffFromShort} → {payoffToShort}
            </dd>
          </div>
          <p className="calc__desc">This single payment moves your mortgage-free date {soonerLong} sooner.</p>
          <img className="calc__divider" src={divider3} alt="" width="329" height="1" />

          <div className="calc__row">
            <dt className="calc__label calc__label--total">Estimated interest saved</dt>
            <dd className="calc__value calc__value--saved">{euro(interestSaved)}</dd>
          </div>
        </dl>

        <Link to="/" className="calc__back">
          Back to Home
        </Link>
      </div>
    </FlowScreen>
  )
}
