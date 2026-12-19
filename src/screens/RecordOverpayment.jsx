import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { mortgage, euro } from '../data.js'
import { TabScreen } from '../components/Layouts.jsx'
import checkIcon from '../assets/icons/check-circle.svg'
import dividerLine from '../assets/icons/s3a-divider.svg'
import './RecordOverpayment.css'

/* 3a_Turtle Path = Record Overpayment_1 (Prototype 3: "I paid extra on my mortgage") */
export default function RecordOverpayment() {
  const navigate = useNavigate()
  const { overpaymentEventsLeft } = mortgage
  const { balance: pot } = usePot()
  const [raw, setRaw] = useState('')
  const [error, setError] = useState('')
  const amount = Number(raw.replace(/,/g, '')) || 0

  const handleChange = (e) => {
    // digits only, shown with thousands separators (iPhone shows the number pad)
    const digits = e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 7)
    setRaw(digits ? Number(digits).toLocaleString('en-IE') : '')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (overpaymentEventsLeft < 1) return setError('You have no overpayment events left this year.')
    if (amount <= 0) return setError('Enter the amount you paid.')
    if (amount > pot) return setError(`You can record up to ${euro(pot)}, the amount in your Pot.`)
    navigate('/payment-recorded', { state: { amount } })
  }

  return (
    <TabScreen>
      <form className="record" onSubmit={handleSubmit} noValidate>
        <p className="record__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>

        <div className="record__title-row">
          <span className="record__badge">
            <img src={checkIcon} alt="" width="20" height="20" />
          </span>
          <h1 className="record__title">I paid extra on my mortgage</h1>
        </div>

        <p className="record__intro">
          Pay your lender directly first, then record it here to move your mortgage-free date closer.
          This is a planning tool only, no real payment is sent to your lender.
        </p>

        <dl className="record__summary">
          <div className="record__summary-row">
            <dt>Available in Pot</dt>
            <dd>{euro(pot)}</dd>
          </div>
          <img className="record__divider" src={dividerLine} alt="" width="329" height="0.36" />
          <div className="record__summary-row">
            <dt>Overpayment events left this year</dt>
            <dd>{overpaymentEventsLeft}</dd>
          </div>
        </dl>

        <label className="record__label" htmlFor="amount">
          Amount to record (€)
        </label>
        <div className={`record__input${error ? ' has-error' : ''}`}>
          <span className="record__currency" aria-hidden="true">€</span>
          <input
            id="amount"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={raw}
            onChange={handleChange}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'amount-error' : undefined}
          />
        </div>
        {error && (
          <p id="amount-error" className="record__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn--primary record__submit">
          I paid extra on my mortgage
        </button>
        <p className="record__footnote">* Simulated action, no backend or real account is involved.</p>
      </form>
    </TabScreen>
  )
}
