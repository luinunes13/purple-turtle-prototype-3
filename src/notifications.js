/* Purple Turtle notifications (copy taken from 6c_Monthly scenario_Notification Banner).
   {amount} is replaced with the current monthly plan. */
export const appNotifications = [
  {
    id: 'pot-reminder',
    title: 'Time to add {amount} to your Turtle Pot.',
    body: "Don't forget to transfer it in your own banking app too.",
    time: 'Yesterday, 14:09',
    to: '/monthly',
  },
  {
    id: 'weekly-report',
    title: 'Weekly Report Available',
    body: 'Your weekly summary is ready. Tap to see the details.',
    time: '2h ago',
    to: '/',
  },
]
