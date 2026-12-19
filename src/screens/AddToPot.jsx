import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePot } from '../potStore.jsx'
import { euro } from '../data.js'
import { TabScreen } from '../components/Layouts.jsx'
import plusOrange from '../assets/icons/plus-orange.svg'
import plusWhite from '../assets/icons/plus.svg'
import './AddToPot.css'

const PRESETS = [50, 100, 200, 500]

/* 4a_Turtle Path_ADD TO POT */
export default function AddToPot() {
  const navigate = useNavigate()
  const { balance, addToPot } = usePot()
  // One value drives the chips and the amount field: tapping a chip writes its
  // value into the field, and typing a chip's value selects that chip.
  const [value, setValue] = useState('50')
  const [error, setError] = useState('')

  const amount = Number(value.replace(/,/g, '')) || 0
  const selectedPreset = PRESETS.includes(amount) ? amount : null

  const pickPreset = (preset) => {
    setValue(preset.toLocaleString('en-IE'))
    setError('')
  }

  const handleCustom = (e) => {
    const digits = e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 7)
    setValue(digits ? Number(digits).toLocaleString('en-IE') : '')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (amount <= 0) return setError('Choose or enter an amount to add.')
    addToPot(amount)
    navigate('/added-to-pot', { state: { amount } })
  }

  return (
    <TabScreen>
      <form className="add" onSubmit={handleSubmit} noValidate>
        <p className="add__eyebrow">YOUR SAVINGS &amp; MORTGAGE</p>

        <div className="add__title-row">
          <span className="add__badge">
            <img src={plusOrange} alt="" width="20" height="20" />
          </span>
          <h1 className="add__title">Add to My Pot</h1>
        </div>

        <p className="add__intro">
          Add money you’ve already saved to your Turtle Pot and track your savings progress. Your money
          stays in your own savings account, and Purple Turtle doesn’t connect to your bank.
        </p>

        <dl className="add__current">
          <dt>Current Turtle Pot</dt>
          <dd>{euro(balance)}</dd>
        </dl>

        <fieldset className="add__choose">
          <legend className="add__heading">Choose an amount</legend>
          <p className="add__sub">One-time top-up, separate from your monthly goal.</p>
          <div className="add__chips">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={`add__chip${selectedPreset === p ? ' is-selected' : ''}`}
                aria-pressed={selectedPreset === p}
                onClick={() => pickPreset(p)}
              >
                €{p}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="add__heading add__heading--custom" htmlFor="pot-amount">
          Or enter a different amount (€)
        </label>
        <div className={`add__input${error ? ' has-error' : ''}`}>
          <span aria-hidden="true">€</span>
          <input
            id="pot-amount"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={value}
            onChange={handleCustom}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'pot-amount-error' : undefined}
          />
        </div>
        {error && (
          <p id="pot-amount-error" className="add__error" role="alert">
            {error}
          </p>
        )}

        <p className="add__note">Simulated action, no backend or real account is involved.</p>

        <button type="submit" className="add__submit">
          <img src={plusWhite} alt="" width="20" height="20" />
          Confirm Add to Pot
        </button>
      </form>
    </TabScreen>
  )
}
