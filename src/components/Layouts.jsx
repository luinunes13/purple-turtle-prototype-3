import TopBar from './TopBar.jsx'
import FloatingNav from './FloatingNav.jsx'
import './AppFrame.css'

/* Screens with the top bar and the floating tab bar (e.g. 3a, 4a). */
export function TabScreen({ children }) {
  return (
    <div className="app-shell">
      <TopBar />
      <main className="app-shell__main app-shell__main--tabs">{children}</main>
      <FloatingNav />
    </div>
  )
}

/* Flow screens with only the dark strip at the top (e.g. 3b, 3c). */
export function FlowScreen({ children }) {
  return (
    <div className="app-shell">
      <div className="app-top-strip" />
      <main className="app-shell__main app-shell__main--flow">{children}</main>
    </div>
  )
}
