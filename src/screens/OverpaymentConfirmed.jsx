import { Link, useLocation } from 'react-router-dom'
import { mortgage, overpaymentScenario, euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import checkIcon from '../assets/icons/check-large.svg'
import shieldIcon from '../assets/icons/shield.svg'
import infoIcon from '../assets/icons/info.svg'
import './OverpaymentConfirmed.css'

/* 3b_Turtle Path_Instant confirmation state (Prototype 3: "Payment recorded") */
export default function OverpaymentConfirmed() {
  const { state } = useLocation()
  const amount = state?.amount ?? overpaymentScenario.defaultAmount

  return (
    <FlowScreen>
      <div className="confirmed">
        <p className="confirmed__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="confirmed__page-title">Turtle Path</h1>

        <section className="confirmed__card" aria-labelledby="confirmed-title" role="status">
          <span className="confirmed__check">
            <img src={checkIcon} alt="" width="28" height="28" />
          </span>
          <h2 id="confirmed-title" className="confirmed__title">Payment recorded</h2>
          <p className="confirmed__body">
            Your <strong>{euro(amount)}</strong> extra payment has been recorded in Purple Turtle.
          </p>

          <div className="confirmed__notice">
            <img src={shieldIcon} alt="" width="18" height="18" />
            <p>
              Purple Turtle has updated your mortgage projection using the payment record. No money was
              transferred by the app.
            </p>
          </div>

          <hr className="confirmed__divider" />

          <dl className="confirmed__stats">
            <div className="confirmed__stat confirmed__stat--date">
              <dt>New payoff date</dt>
              <dd>{mortgage.whatIfPayoff}</dd>
            </div>
            <div className="confirmed__stat confirmed__stat--change">
              <dt>Change</dt>
              <dd>{mortgage.sooner}</dd>
            </div>
          </dl>
        </section>

        <Link to="/" className="confirmed__done">
          Done
        </Link>
        <Link to="/calculation" state={{ amount }} className="confirmed__how">
          <img src={infoIcon} alt="" width="20" height="20" />
          See how this was calculated
        </Link>
      </div>
    </FlowScreen>
  )
}
