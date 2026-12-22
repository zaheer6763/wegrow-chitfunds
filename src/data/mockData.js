export const members = [
  { id: 'WG-1001', name: 'Rahul Kumar', phone: '+91 98765 43210', group: 'WeGrow Gold 5L', branch: 'Hyderabad Central', status: 'Active', due: 0 },
  { id: 'WG-1002', name: 'Priya Sharma', phone: '+91 98480 12345', group: 'WeGrow Silver 2L', branch: 'Secunderabad', status: 'Active', due: 2500 },
  { id: 'WG-1003', name: 'Mohammed Imran', phone: '+91 99887 76655', group: 'WeGrow Gold 5L', branch: 'Hyderabad Central', status: 'Pending KYC', due: 5000 },
  { id: 'WG-1004', name: 'Ananya Reddy', phone: '+91 97000 11223', group: 'WeGrow Smart 1L', branch: 'Kukatpally', status: 'Active', due: 0 },
  { id: 'WG-1005', name: 'Suresh Naidu', phone: '+91 93939 22110', group: 'WeGrow Silver 2L', branch: 'Secunderabad', status: 'Inactive', due: 7500 },
]
export const chitGroups = [
  { id: 'CH-501', name: 'WeGrow Gold 5L', value: 500000, duration: 20, installment: 25000, members: 20, status: 'Active', nextAuction: '28 Dec 2026' },
  { id: 'CH-502', name: 'WeGrow Silver 2L', value: 200000, duration: 20, installment: 10000, members: 20, status: 'Active', nextAuction: '30 Dec 2026' },
  { id: 'CH-503', name: 'WeGrow Smart 1L', value: 100000, duration: 20, installment: 5000, members: 18, status: 'Filling', nextAuction: '05 Jan 2027' },
]
export const payments = [
  { id: 'TXN-8041', member: 'Rahul Kumar', group: 'WeGrow Gold 5L', date: '21 Dec 2026', amount: 25000, status: 'Paid', method: 'Bank transfer' },
  { id: 'TXN-8040', member: 'Priya Sharma', group: 'WeGrow Silver 2L', date: '20 Dec 2026', amount: 7500, status: 'Partial', method: 'UPI (demo)' },
  { id: 'TXN-8039', member: 'Ananya Reddy', group: 'WeGrow Smart 1L', date: '20 Dec 2026', amount: 5000, status: 'Paid', method: 'Cash (demo)' },
  { id: 'TXN-8038', member: 'Suresh Naidu', group: 'WeGrow Silver 2L', date: '18 Dec 2026', amount: 0, status: 'Overdue', method: '—' },
]
export const collectionTrend = [
  { month: 'Jul', collected: 18, target: 22 }, { month: 'Aug', collected: 21, target: 23 },
  { month: 'Sep', collected: 19, target: 24 }, { month: 'Oct', collected: 25, target: 25 },
  { month: 'Nov', collected: 23, target: 26 }, { month: 'Dec', collected: 27, target: 28 },
]