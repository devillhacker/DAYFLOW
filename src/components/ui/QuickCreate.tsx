import { useState } from 'react'
import { Plus, StickyNote, CheckCircle2, Bell, CalendarPlus, Lightbulb, X } from 'lucide-react'
const ITEMS = [
  { id: 'note', label: 'یادداشت', icon: StickyNote }, { id: 'task', label: 'کار', icon: CheckCircle2 },
  { id: 'reminder', label: 'یادآور', icon: Bell }, { id: 'event', label: 'رویداد', icon: CalendarPlus },
  { id: 'idea', label: 'ایده', icon: Lightbulb },
] as const
export type QuickKind = (typeof ITEMS)[number]['id']
export function QuickCreate({ onPick }: { onPick: (k: QuickKind) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      {open && <button aria-label="بستن" className="fixed inset-0 z-30 bg-ink-950/70" onClick={() => setOpen(false)} />}
      <div className="fixed z-40 left-4 bottom-[calc(80px+env(safe-area-inset-bottom))] md:bottom-8 md:left-8 flex flex-col items-start gap-2">
        {open && ITEMS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => { setOpen(false); onPick(id) }} className="btn-ghost border border-line shadow-card">
            <Icon size={18} /> {label}
          </button>
        ))}
        <button aria-label="ایجاد سریع" aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-l from-brand to-accent text-white shadow-[0_10px_30px_-8px_#7C4DFF] transition active:scale-95">
          {open ? <X size={26} /> : <Plus size={26} />}
        </button>
      </div>
    </>
  )
}
