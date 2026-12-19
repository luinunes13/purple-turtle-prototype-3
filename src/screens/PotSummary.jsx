import { Link } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { mortgage, euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import dividerLine from '../assets/icons/s4c-divider.svg'
import './PotSummary.css'

/* Past activity shown in the 4c design (before anything added this session). */
const HISTORY = [
  { label: 'Added to Pot, 2 weeks ago', amount: 50 },
  { label: 'Mortgage overpayment, 1 month ago', amount: -250 },
]

const Divider = () => <img className="pot-sum__divider" src={dividerLine} alt="" width="329" height="1" />

/* 4c_Turtle Path_Full Pot balance */
export default function PotSummary() {
  const { balance, additions } = usePot()
  const activity = [
    ...additions.map((amount) => ({ label: 'Added to Pot, today', amount })).reverse(),
    ...HISTORY,
  ]

  return (
    <FlowScreen>
      <div className="pot-sum">
        <p className="pot-sum__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="pot-sum__title">Full Pot Summary</h1>
        <p className="pot-sum__intro">
          This is a planning balance only. Nothing here has left your own account, it only updates once
          you record a mortgage overpayment.
        </p>

        <section className="pot-sum__card" aria-labelledby="pot-balance-label">
          <p id="pot-balance-label" className="pot-sum__label">TURTLE POT BALANCE</p>
          <p className="pot-sum__balance">{euro(balance)}</p>
          <Divider />
          <dl className="pot-sum__rows">
            <div className="pot-sum__row pot-sum__row--total">
              <dt>TOTAL SAVED</dt>
              <dd>{euro(balance)}</dd>
            </div>
            <Divider />
            <div className="pot-sum__row pot-sum__row--goal">
              <dt>Monthly goal</dt>
              <dd>{euro(1050)}</dd>
            </div>
            <Divider />
            <div className="pot-sum__row pot-sum__row--paid">
              <dt>Total paid to mortgage</dt>
              <dd>{euro(250)}</dd>
            </div>
            <Divider />
            <div className="pot-sum__row pot-sum__row--allowance">
              <dt>Remaining lender allowance</dt>
              <dd>{euro(mortgage.allowanceRemaining)}</dd>
            </div>
            <Divider />
          </dl>
        </section>

        <section className="pot-sum__card pot-sum__card--activity" aria-labelledby="activity-label">
          <h2 id="activity-label" className="pot-sum__label">RECENT POT ACTIVITY</h2>
          <ul className="pot-sum__activity">
            {activity.map((a, i) => (
              <li key={i}>
                {i > 0 && <Divider />}
                <div className="pot-sum__item">
                  <span>{a.label}</span>
                  <span className={a.amount < 0 ? 'is-out' : 'is-in'}>
                    {a.amount < 0 ? `-${euro(-a.amount)}` : `+${euro(a.amount)}`}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Link to="/" className="btn-lg btn-lg--dark pot-sum__back">
          Back to Home
        </Link>
      </div>
    </FlowScreen>
  )
}
