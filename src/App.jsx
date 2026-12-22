import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/layout/DashboardLayout'
import Dashboard from './features/dashboard/Dashboard'
import Members from './features/members/Members'
import ChitGroups from './features/chit-groups/ChitGroups'
import Payments from './features/payments/Payments'
import Placeholder from './components/common/Placeholder'

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/members" element={<Members />} />
        <Route path="/admin/chit-groups" element={<ChitGroups />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/branches" element={<Placeholder title="Branches" description="Manage branch locations and performance." />} />
        <Route path="/admin/staff" element={<Placeholder title="Staff management" description="Manage staff profiles, roles and assignments." />} />
        <Route path="/admin/auctions" element={<Placeholder title="Auctions" description="Review upcoming schedules and simulated auction outcomes." />} />
        <Route path="/admin/reports" element={<Placeholder title="Reports & analytics" description="Explore collection summaries and outstanding balances." />} />
        <Route path="/admin/notifications" element={<Placeholder title="Notifications" description="Manage announcements and reminder templates." />} />
        <Route path="/settings" element={<Placeholder title="Settings" description="Configure your company profile and workspace preferences." />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  )
}