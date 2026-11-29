import type { ReactNode } from 'react'
import { Inbox, type LucideIcon } from 'lucide-react'
export const Section = ({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) => (
  <section className="mt-7">
    <div className="mb-3 flex items-center justify-between"><h2 className="text-base font-semibold">{title}</h2>{action}</div>
    {children}
  </section>
)
export const EmptyState = ({ text, hint, icon: Icon = Inbox }: { text: string; hint?: string; icon?: LucideIcon }) => (
  <div className="card flex flex-col items-center gap-2 px-6 py-8 text-center">
    <span className="grid h-11 w-11 place-items-center rounded-full bg-ink-700 text-mute"><Icon size={20} /></span>
    <p className="font-medium">{text}</p>
    {hint && <p className="text-sm text-mute">{hint}</p>}
  </div>
)
