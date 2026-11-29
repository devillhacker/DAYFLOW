import { useState } from 'react'
import { Check, Plus, Trash2 } from 'lucide-react'
import { addDays, dayLabel, faNum, todayKey } from '../lib/jalali'
import { useList, type Task } from '../lib/store'
import { EmptyState } from '../components/ui/Section'
import type { QuickKind } from '../components/ui/QuickCreate'
const FILTERS = [['today', 'امروز'], ['upcoming', 'پیش‌رو'], ['overdue', 'عقب‌افتاده'], ['done', 'انجام‌شده']] as const
export function Tasks({ onAdd }: { onAdd: (k: QuickKind) => void }) {
  const [tasks, setTasks] = useList<Task>('df.tasks'); const [f, setF] = useState<(typeof FILTERS)[number][0]>('today'); const today = todayKey()
  const match = (t: Task) => f === 'done' ? t.done : !t.done && (f === 'today' ? !t.due || t.due === today : f === 'upcoming' ? !!t.due && t.due > today : !!t.due && t.due < today)
  const patch = (id: string, p: Partial<Task>) => setTasks(l => l.map(t => t.id === id ? { ...t, ...p } : t))
  const list = tasks.filter(match)
  return (<>
    <div className="flex items-center justify-between"><h1 className="font-display text-3xl">کارها</h1><button className="btn-primary" onClick={() => onAdd('task')}><Plus size={18} />تازه</button></div>
    <div className="mt-4 flex gap-2 overflow-x-auto pb-1">{FILTERS.map(([id, label]) => (
      <button key={id} onClick={() => setF(id)} className={`min-h-[40px] shrink-0 rounded-full px-4 text-sm ${f === id ? 'bg-accent font-bold text-ink-950' : 'bg-ink-800 text-mute'}`}>{label}</button>
    ))}</div>
    <div className="mt-4 flex flex-col gap-2">
      {!list.length && <EmptyState text={f === 'done' ? 'هنوز کاری تمام نکرده‌ای' : 'همه‌چیز مرتب است'} hint={f === 'today' ? 'برای شروع یک کار تازه اضافه کن.' : undefined} />}
      {list.map(t => (
        <div key={t.id} className={`card flex items-center gap-3 px-3 py-3 transition-all duration-300 ${t.done ? 'opacity-60' : ''}`}>
          <button aria-label={t.done ? 'برگرداندن' : 'انجام شد'} onClick={() => patch(t.id, { done: !t.done })}
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${t.done ? 'scale-110 border-ok bg-ok text-ink-950' : 'border-mute text-transparent'}`}><Check size={18} /></button>
          <div className="min-w-0 flex-1"><p className={`truncate transition ${t.done ? 'line-through' : ''}`}>{t.title}</p>
            {(t.due || t.time) && <p className={`text-xs ${t.due && t.due < today && !t.done ? 'text-bad' : 'text-mute'}`}>{t.due && dayLabel(t.due, today)} {t.time && faNum(t.time)}</p>}</div>
          {!t.done && <button className="btn-ghost min-h-[36px] px-3 text-sm" onClick={() => patch(t.id, { due: addDays(today, 1) })}>فردا</button>}
          <button aria-label="حذف" className="p-2 text-mute" onClick={() => setTasks(l => l.filter(x => x.id !== t.id))}><Trash2 size={16} /></button>
        </div>))}
    </div>
  </>)
}
