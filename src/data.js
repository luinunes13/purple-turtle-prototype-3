/* Sample figures shown in the prototype. Shared by every screen. */
export const mortgage = {
  principal: 197000,
  pot: 18000,
  currentPayoff: 'February 2038',
  whatIfPayoff: 'October 2036',
  sooner: '1 yr 4 mo sooner',
  interestSaved: 28632,
  overpaymentEventsLeft: 1,
  interestRate: 3.75,
  totalSaved: 18250,
  totalPaid: 10,
  allowanceRemaining: 28632,
  monthlyGoal: { saved: 100, target: 100 },
}

export const euro = (n) => `€${n.toLocaleString('en-IE')}`

/* Figures from the 3b / 3c designs. They are the prototype's scripted test
   scenario, not a live calculation; only the amount comes from the user. */
export const overpaymentScenario = {
  defaultAmount: 150,
  interestSaved: 53,
  payoffFromShort: 'Feb 2038',
  payoffToShort: 'Oct 2036',
  soonerLong: '1 year and 4 months',
}
