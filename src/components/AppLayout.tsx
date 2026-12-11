import { NavLink, Outlet, Navigate, useLocation } from 'react-router-dom'
import { Home, LayoutDashboard, ShieldCheck, Info, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { LandingPage } from './LandingPage'
import { RoleSwitcher, DarkModeToggle } from './Shared'
import { Logo } from './Logo'
import type { ViewRole } from '../types'

const navItems: { to: string; label: string; icon: typeof Home; roles: ViewRole[] }[] = [
  { to: '/', label: 'الرئيسية', icon: Home, roles: ['visitor', 'member', 'admin'] },
  { to: '/dashboard', label: 'لوحة العضو', icon: LayoutDashboard, roles: ['member'] },
  { to: '/admin', label: 'لوحة الإدارة', icon: ShieldCheck, roles: ['admin'] },
  { to: '/ai', label: 'الوكيل الذكي', icon: Sparkles, roles: ['visitor', 'member', 'admin'] },
  { to: '/about', label: 'عن المنصة', icon: Info, roles: ['visitor', 'member', 'admin'] },
]

function useAllowedNav() {
  const { viewRole } = useApp()
  return navItems.filter((n) => n.roles.includes(viewRole))
}

export function PlatformLayout() {
  const { viewRole } = useApp()
  const location = useLocation()
  const items = useAllowedNav()
  const isHome = location.pathname === '/' && viewRole === 'visitor'
  const isPublicHome = isHome

  return (
    <div className="min-h-screen flex">
      <aside className={`${isPublicHome ? 'hidden' : 'hidden md:flex'} w-60 shrink-0 flex-col border-l border-slate-200 dark:border-slate-700/50 bg-paper-card dark:bg-paper-card-dark p-4 sticky top-0 h-screen`}>
        <div className="px-2 py-4 mb-2">
          <Logo />
        </div>
        <nav className="space-y-1 flex-1">
          {items.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand text-white shadow-md shadow-teal-600/20'
                    : 'text-ink-soft dark:text-ink-soft-dark hover:bg-brand/5 hover:text-brand'
                }`
              }
            >
              <n.icon size={18} />
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="rounded-xl bg-gold-light dark:bg-gold/15 p-3 text-xs leading-[160%] text-gold dark:text-gold-soft">
          <strong>نصيحة اليوم:</strong> اكتب 300 كلمة قبل أن تفتح هاتفك — سلسلتك تنتظرك.
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {!isPublicHome && (
          <div className="flex items-center justify-end gap-2 px-4 sm:px-6 pt-4 max-w-6xl w-full mx-auto sticky top-0 z-40 pointer-events-none">
            <div className="flex gap-2 pointer-events-auto">
              <RoleSwitcher />
              <DarkModeToggle />
            </div>
          </div>
        )}
        <main className={`flex-1 ${isPublicHome ? 'p-0 max-w-none' : 'p-4 sm:p-6 pb-24 md:pb-6 max-w-6xl'} w-full mx-auto`}>
          {isHome ? <LandingPage /> : <Outlet />}
        </main>

        <nav className={`${isPublicHome ? 'hidden' : 'md:hidden'} fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 dark:border-slate-700/50 bg-paper-card/95 dark:bg-paper-card-dark/95 backdrop-blur-lg`}>
          <div className={`grid ${items.length > 3 ? 'grid-cols-4' : 'grid-cols-3'}`}>
            {items.slice(0, 4).map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition-colors ${
                    isActive ? 'text-brand' : 'text-ink-soft dark:text-ink-soft-dark'
                  }`
                }
              >
                <n.icon size={19} />
                {n.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </div>
  )
}

export function IsolatedLayout({ role, title, accent }: { role: ViewRole; title: string; accent?: string }) {
  const { viewRole } = useApp()
  if (viewRole !== role) return <Navigate to="/" replace />
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-slate-700/50 bg-paper/80 dark:bg-paper-dark/80 backdrop-blur-lg">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Logo />
          <span className={`badge ${accent ?? 'bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand-soft'}`}>
            {title}
          </span>
          <div className="flex items-center gap-2">
            <RoleSwitcher />
            <DarkModeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  )
}

export function HomeRoute() {
  return <LandingPage />
}
