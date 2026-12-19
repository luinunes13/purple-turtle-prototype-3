import { Link, useLocation } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import bellPurple from '../assets/icons/bell-purple.svg'
import bellOrange from '../assets/icons/bell-orange.svg'
import dividerLine from '../assets/icons/s6b-divider.svg'
import './MonthlyPlanSet.css'

/* 6b_Turtle Path_Monthly scenario (confirmation; Prototype 3 title: "Monthly scenario") */
export default function MonthlyPlanSet() {
  const { state } = useLocation()
  const { monthlyPlan } = usePot()
  const amount = state?.amount ?? monthlyPlan

  return (
    <FlowScreen>
      <div className="plan">
        <p className="plan__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="plan__page-title">Monthly scenario</h1>

        <section className="plan__card" role="status" aria-labelledby="plan-title">
          <span className="plan__icon">
            <img src={bellPurple} alt="" width="26" height="26" />
          </span>
          <h2 id="plan-title" className="plan__title">Recorded in your plan</h2>
          <p className="plan__body">{euro(amount)} a month is now your monthly plan.</p>
          <img className="plan__divider" src={dividerLine} alt="" width="329" height="1" />
          <dl className="plan__goal">
            <dt>Monthly goal</dt>
            <dd>{euro(amount)}</dd>
          </dl>
          <div className="plan__notice">
            <img src={bellOrange} alt="" width="18.4079" height="18" />
            <p>
              We&apos;ll remind you each month to add {euro(amount)} to your Turtle Pot and transfer it in
              your own banking app. We never connect to your bank.
            </p>
          </div>
        </section>

        <Link to="/" className="btn-lg plan__done">
          Done
        </Link>
        <Link to="/pot" className="btn-lg btn-lg--cream plan__summary">
          See full Pot Summary
        </Link>
      </div>
    </FlowScreen>
  )
}
