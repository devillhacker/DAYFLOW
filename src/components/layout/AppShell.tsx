import type { ReactNode } from 'react'
import { Logo } from '../Logo'
import { NAV, type Route } from '../../lib/nav'

export function AppShell({ route, children }: { route: Route; children: ReactNode }) {
  const active = route === 'ideas' ? 'notes' : route
  const go = (r: Route) => { location.hash = `#/${r}` }
  return (
    <div className="min-h-full md:flex">
      <aside className="hidden md:flex w-64 shrink-0 flex-col gap-1 border-l border-line bg-ink-900 p-4 sticky top-0 h-screen">
        <div className="px-2 py-4"><Logo size={34} small /></div>
        {NAV.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => go(id)} aria-current={active === id ? 'page' : undefined}
            className={`flex items-center gap-3 min-h-[44px] px-3 rounded-xl transition ${active === id ? 'bg-accent-soft text-accent-strong' : 'text-mute hover:bg-ink-800'}`}>
            <Icon size={20} /> {label}
          </button>
        ))}
      </aside>
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-28 md:pb-10">
        {children}
      </main>
      <nav className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink-900/95 backdrop-blur pb-[env(safe-area-inset-bottom)]" aria-label="ناوبری اصلی">
        <ul className="grid grid-cols-5">
          {NAV.map(({ id, label, icon: Icon }) => {
            const on = active === id
            return (
              <li key={id}>
                <button onClick={() => go(id)} aria-current={on ? 'page' : undefined}
                  className={`w-full min-h-[60px] flex flex-col items-center justify-center gap-1 text-[11px] transition ${on ? 'text-accent-strong' : 'text-mute'}`}>
                  <Icon size={22} strokeWidth={on ? 2.4 : 1.8} /> {label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
