import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './screens/Home.jsx'
import RecordOverpayment from './screens/RecordOverpayment.jsx'
import OverpaymentConfirmed from './screens/OverpaymentConfirmed.jsx'
import CalculationBreakdown from './screens/CalculationBreakdown.jsx'
import AddToPot from './screens/AddToPot.jsx'
import AddedToPot from './screens/AddedToPot.jsx'
import PotSummary from './screens/PotSummary.jsx'
import MonthlyScenario from './screens/MonthlyScenario.jsx'
import MonthlyPlanSet from './screens/MonthlyPlanSet.jsx'
import PotCouldHelp from './screens/PotCouldHelp.jsx'
import LockScreen from './screens/LockScreen.jsx'
import Notifications from './screens/Notifications.jsx'
import Faq from './screens/Faq.jsx'
import Placeholder from './screens/Placeholder.jsx'

/* Purple Turtle, Prototype 3 (Figma file "Luisa-Nunes_High-Fidelity", page "3_Prototype 3"). */
export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      {/* 3a → 3b → 3c: I paid extra on my mortgage */}
      <Route path="record-overpayment" element={<RecordOverpayment />} />
      <Route path="payment-recorded" element={<OverpaymentConfirmed />} />
      <Route path="calculation" element={<CalculationBreakdown />} />
      {/* 4a → 4b → 4c: Add to Pot */}
      <Route path="add-to-pot" element={<AddToPot />} />
      <Route path="added-to-pot" element={<AddedToPot />} />
      <Route path="pot" element={<PotSummary />} />
      {/* 6a → 6b: Monthly scenario */}
      <Route path="monthly" element={<MonthlyScenario />} />
      <Route path="monthly-plan-set" element={<MonthlyPlanSet />} />
      {/* 5, notifications, 6c lock screen, 7 FAQ */}
      <Route path="pot-could-help" element={<PotCouldHelp />} />
      <Route path="notifications" element={<Notifications />} />
      <Route path="lock-screen" element={<LockScreen />} />
      <Route path="faq" element={<Faq />} />
      {/* No designs in the Figma file yet */}
      <Route path="earn" element={<Placeholder title="Earn" tab="earn" />} />
      <Route path="profile" element={<Placeholder title="Profile" tab="profile" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
