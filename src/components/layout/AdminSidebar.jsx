import {
  BarChart3,
  CircleUserRound,
  LayoutDashboard,
  Ticket,
  UsersRound,
} from 'lucide-react'
import WorkspaceSidebar from './WorkspaceSidebar'

const ADMIN_LINKS = [
  { label: 'Overview', path: '/admin', Icon: LayoutDashboard, end: true },
  { label: 'All Tickets', path: '/admin/tickets', Icon: Ticket },
  { label: 'User Management', path: '/admin/users', Icon: UsersRound },
  { label: 'Analytics & Reports', path: '/admin/analytics', Icon: BarChart3 },
  { label: 'My Profile', path: '/admin/profile', Icon: CircleUserRound },
]

export default function AdminSidebar(props) {
  return (
    <WorkspaceSidebar
      {...props}
      admin
      brandName="HelpDesk Admin"
      links={ADMIN_LINKS}
      workspaceLabel="Organization console"
    />
  )
}
