import { Link } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import FloatingNav from '../components/FloatingNav.jsx'
import '../components/AppFrame.css'

/* Earn and Profile tabs: no designs in the Figma file yet. */
export default function Placeholder({ title, tab }) {
  return (
    <div className="app-shell">
      <TopBar />
      <main style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-strong)' }}>PURPLE TURTLE</p>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--color-title)' }}>{title}</h1>
        <p style={{ fontSize: 14, color: 'var(--color-text)' }}>
          This screen is next in line. It will be built from Prototype 3 once Home is approved.
        </p>
        <Link to="/" style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: 14 }}>
          ← Back to Home
        </Link>
      </main>
      {tab && <FloatingNav />}
    </div>
  )
}
