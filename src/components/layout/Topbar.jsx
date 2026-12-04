import { useState } from 'react'
import { ChevronRight, LogOut, Menu, Search, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'

export default function Topbar({ user, onMenuClick, onSignOut }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const workspacePath = user.role === 'Admin' ? '/admin' : '/employee'
  const ticketsPath = user.role === 'Admin' ? '/admin/tickets' : '/employee/tickets'
  const searchFromUrl = searchParams.get('search') ?? ''
  const pageTitle = getPageTitle(location.pathname, user.role)
  const isWorkspaceOverview = location.pathname === workspacePath

  function handleSearch(event) {
    event.preventDefault()
    const params = new URLSearchParams(
      location.pathname.includes('/tickets') ? location.search : '',
    )
    params.delete('create')
    if (searchFromUrl.trim()) params.set('search', searchFromUrl.trim())
    else params.delete('search')
    const query = params.toString()
    navigate(`${ticketsPath}${query ? `?${query}` : ''}`)
  }

  return (
    <header className="sticky top-0 z-20 flex min-h-[78px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <Menu size={20} />
        </button>
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-1 flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
            <Link className="transition hover:text-indigo-600" to={workspacePath}>
              {user.role === 'Admin' ? 'Admin workspace' : 'Workspace'}
            </Link>
            {!isWorkspaceOverview && (
              <>
                <ChevronRight aria-hidden="true" size={12} />
                <span className="truncate text-slate-500">{pageTitle}</span>
              </>
            )}
          </nav>
          <p className="truncate text-sm font-semibold tracking-tight text-slate-900">{pageTitle}</p>
        </div>
      </div>

      <form
        className="hidden w-full max-w-[330px] items-center md:flex"
        onSubmit={handleSearch}
        role="search"
      >
        <label className="group relative w-full">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-indigo-500"
            size={16}
          />
          <input
            aria-label="Search current ticket page"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-14 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            onChange={(event) => setSearchParams((current) => {
              const value = event.target.value
              if (value) current.set('search', value)
              else current.delete('search')
              return current
            }, { replace: true })}
            placeholder="Search tickets..."
            title="Search the current ticket page"
            type="search"
            value={searchFromUrl}
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] font-medium text-slate-400">
            Enter
          </kbd>
        </label>
      </form>

      <div className="relative shrink-0">
        <button
          aria-expanded={profileOpen}
          aria-haspopup="menu"
          className="flex items-center gap-2 rounded-xl p-1.5 pr-1 sm:pr-2 transition hover:bg-slate-50"
          onClick={() => setProfileOpen((current) => !current)}
          type="button"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 text-sm font-semibold text-indigo-800 ring-1 ring-indigo-200/70">
            {user.name.slice(0, 1).toUpperCase()}
          </span>
          <span className="hidden max-w-36 text-left sm:block">
            <span className="block truncate text-xs font-semibold text-slate-800">{user.name}</span>
            <span className="mt-0.5 block text-[10px] text-slate-500">{user.role}</span>
          </span>
          <UserRound className="hidden text-slate-400 sm:block" size={15} />
        </button>

        {profileOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-[0_16px_40px_rgba(15,23,42,0.14)]"
            role="menu"
          >
            <div className="border-b border-slate-100 px-3 py-2.5">
              <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-indigo-600">{user.role} account</p>
            </div>
            <Link
              className="mt-1 block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
              onClick={() => setProfileOpen(false)}
              role="menuitem"
              to={user.role === 'Admin' ? '/admin/profile' : '/employee/profile'}
            >
              My profile
            </Link>
            <button
              className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-rose-50 hover:text-rose-700"
              onClick={onSignOut}
              role="menuitem"
              type="button"
            >
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

function getPageTitle(pathname, role) {
  if (pathname.includes('/tickets/')) return 'Ticket details'
  if (pathname.includes('/tickets')) return role === 'Admin' ? 'All tickets' : 'My tickets'
  if (pathname.includes('/users')) return 'User management'
  if (pathname.includes('/analytics') || pathname.includes('/reports')) return 'Analytics & reports'
  if (pathname.includes('/create-ticket')) return 'Create ticket'
  if (pathname.includes('/profile')) return 'My profile'
  return 'Overview'
}
