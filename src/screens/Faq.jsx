import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { mortgage, euro } from '../data.js'
import { FlowScreen } from '../components/Layouts.jsx'
import chevron from '../assets/icons/chevron-down.svg'
import searchIcon from '../assets/icons/search.svg'
import './Faq.css'

/* Answers 1–2 are from the 7_FAQ design. Answers 3–5 are not in the design
   (those items are shown collapsed) and are drafted from the app's own copy.
   "Is there a limit…" appears twice in Figma and is shown once. */
const FAQS = [
  {
    q: 'Does Purple Turtle connect to my bank?',
    a: 'No. Purple Turtle has no connection to your bank. You enter your balances yourself, and nothing is paid or transferred automatically.',
  },
  {
    q: "What's the difference between Add to my Pot and I paid extra on my mortgage?",
    a: "Add to my Pot sets money aside as a planning balance, nothing leaves your account yet. I paid extra on my mortgage is the action that's applied to your mortgage principal.",
  },
  {
    q: 'How is my new payoff date calculated?',
    a: `From the numbers you entered: your mortgage principal and your ${mortgage.interestRate}% rate. Purple Turtle works out how many months are left on your current schedule, then how many fewer months it takes once your overpayment or monthly extra is applied. It's a planning estimate, so check exact figures with your lender.`,
  },
  {
    q: 'Is there a limit to how much I can apply?',
    a: `Yes. Your lender sets a yearly overpayment allowance. You have ${euro(mortgage.allowanceRemaining)} remaining and ${mortgage.overpaymentEventsLeft} overpayment event left this year, and you can only record up to what's in your Turtle Pot.`,
  },
  {
    q: 'Will Purple Turtle remind me to make my monthly contribution?',
    a: "Yes. When you set a monthly plan, we'll remind you each month to add the amount to your Turtle Pot and transfer it in your own banking app. We never connect to your bank.",
  },
]

/* 7_FAQ */
export default function Faq() {
  const baseId = useId()
  const [open, setOpen] = useState(() => new Set([0, 1]))
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const results = FAQS.map((item, i) => ({ ...item, i })).filter(
    ({ q: question, a }) => !q || question.toLowerCase().includes(q) || a.toLowerCase().includes(q),
  )

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  return (
    <FlowScreen>
      <div className="faq">
        <h1 className="faq__title">FAQ</h1>
        <p className="faq__greeting">Hi, how can we help?</p>

        <label className="faq__search">
          <span className="visually-hidden">Search the FAQ</span>
          <input
            type="search"
            placeholder="Looking for something?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <img src={searchIcon} alt="" width="15.6011" height="15.6011" />
        </label>

        <p className="faq__intro">Quick answers about how Purple Turtle works.</p>

        <ul className="faq__list">
          {results.map(({ q: question, a, i }) => {
            const isOpen = open.has(i) || Boolean(q)
            return (
              <li key={i} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h2 className="faq-item__heading">
                  <button
                    type="button"
                    className="faq-item__toggle"
                    aria-expanded={isOpen}
                    aria-controls={`${baseId}-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span>{question}</span>
                    <img className="faq-item__chevron" src={chevron} alt="" width="18" height="18" />
                  </button>
                </h2>
                <div id={`${baseId}-${i}`} className="faq-item__panel" hidden={!isOpen}>
                  <p>{a}</p>
                </div>
              </li>
            )
          })}
        </ul>
        {results.length === 0 && (
          <p className="faq__empty" role="status">
            No answers match “{query.trim()}”. Try another word, like “bank” or “Pot”.
          </p>
        )}

        <Link to="/" className="faq__back">
          Back to Home
        </Link>
      </div>
    </FlowScreen>
  )
}
