import { Link, useLocation } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import plusIcon from '../assets/icons/plus-orange-24.svg'
import shieldIcon from '../assets/icons/shield-orange.svg'
import dividerLine from '../assets/icons/s4b-divider.svg'
import './AddedToPot.css'

/* 4b_Turtle Path_Add to Pot confirmation (Idea 1, saving) */
export default function AddedToPot() {
  const { state } = useLocation()
  const { balance, additions } = usePot()
  const amount = state?.amount ?? additions.at(-1) ?? 50

  return (
    <FlowScreen>
      <div className="added">
        <p className="added__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>
        <h1 className="added__page-title">Turtle Path</h1>

        <section className="added__card" role="status" aria-labelledby="added-title">
          <span className="added__icon">
            <img src={plusIcon} alt="" width="24" height="24" />
          </span>
          <h2 id="added-title" className="added__title">Added to Pot</h2>
          <p className="added__body">
            {euro(amount)} added to your Turtle Pot savings record. Your money remains in your own
            savings account.
          </p>
          <img className="added__divider" src={dividerLine} alt="" width="329" height="1" />
          <dl className="added__balance">
            <dt>Turtle Pot balance</dt>
            <dd>{euro(balance)}</dd>
          </dl>
          <div className="added__notice">
            <img src={shieldIcon} alt="" width="18" height="18" />
            <p>
              This is a planning balance only. Your money stays in your own account until you record a
              mortgage overpayment.
            </p>
          </div>
        </section>

        <Link to="/" className="btn-lg btn-lg--dark added__done">
          Done
        </Link>
        <Link to="/pot" className="btn-lg added__summary">
          See full Pot Summary
        </Link>
      </div>
    </FlowScreen>
  )
}
