import { Link } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { mortgage, euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import './PotCouldHelp.css'

/* "February 2038" → "Feb 2038" */
const shortDate = (d) => d.replace(/^(\w{3})\w*/, '$1')

/* 5_Turtle Path_See how your Pot could help (Prototype 3) */
export default function PotCouldHelp() {
  const { balance: pot } = usePot()
  const { principal, currentPayoff, whatIfPayoff, sooner, interestSaved } = mortgage

  return (
    <FlowScreen>
      <div className="pot-help">
        <p className="pot-help__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="pot-help__title">See how your Pot could help</h1>

        <ol className="pot-help__steps">
          <li>
            <span className="step-num">1</span>
            <span>
              Your Turtle Pot: <strong className="semi">{euro(pot)}</strong>
            </span>
          </li>
          <li>
            <span className="step-num">2</span>
            <span>
              Goes toward what you owe on your mortgage: <strong>{euro(principal)}</strong>
            </span>
          </li>
          <li>
            <span className="step-num">3</span>
            <span>Reduces future interest, helping you pay off your mortgage sooner.</span>
          </li>
        </ol>

        <p className="pot-help__note">
          Projection only. Make your overpayment with your lender, then record it here to update it.
        </p>

        <section className="pot-help__result" aria-label="With your Pot">
          <p className="pot-help__sooner">{sooner}</p>
          <p className="pot-help__saved">{euro(interestSaved)} estimated interest saved</p>
        </section>

        {/* Illustrative payoff timeline: the "with Pot" fill is the design's 76% of the current plan */}
        <section className="timeline" aria-labelledby="timeline-title">
          <h2 id="timeline-title" className="timeline__title">
            See when you could be mortgage-free
          </h2>

          <div className="timeline__row">
            <span>Current mortgage plan</span>
            <span className="timeline__date">{shortDate(currentPayoff)}</span>
          </div>
          <div className="timeline__track" aria-hidden="true" />

          <div className="timeline__row timeline__row--pot">
            <span>With your Pot</span>
            <span className="timeline__date timeline__date--pot">{shortDate(whatIfPayoff)}</span>
          </div>
          <div className="timeline__track" aria-hidden="true">
            <span className="timeline__fill" />
          </div>

          <p className="timeline__note">Using your Pot for an overpayment could make you mortgage-free sooner.</p>
        </section>

        <div className="pot-help__actions">
          <Link to="/record-overpayment" className="btn btn--primary">
            I paid extra on my mortgage
          </Link>
          <Link to="/" className="btn btn--secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </FlowScreen>
  )
}
