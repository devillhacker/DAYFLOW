import { useState } from 'react'
import { Bell, ChevronLeft, ChevronRight, StickyNote } from 'lucide-react'
import { MONTHS, WD_SHORT, WEEKDAYS, addDays, faNum, fromJ, holiday, monthGrid, monthLen, occursOn, parseKey, todayKey, toJ, weekdayIndex } from '../lib/jalali'
import { gregorianShort } from '../lib/fa'
import { useList, type Ev, type Note, type Task } from '../lib/store'
import { Sheet } from '../components/ui/Sheet'
import type { QuickKind } from '../components/ui/QuickCreate'
const REP = { none: '', weekly: 'هفتگی', monthly: 'ماهانه', yearly: 'سالانه' }
const LEGEND = [['bg-accent', 'رویداد'], ['bg-violet-400', 'یادآور'], ['bg-sky-400', 'یادداشت'], ['bg-ok', 'کار']]
export function Calendar({ onAdd }: { onAdd: (k: QuickKind, d?: string) => void }) {
  const today = todayKey(); const [sel, setSel] = useState(today); const [view, setView] = useState<'month' | 'week'>('month')
  const [events] = useList<Ev>('df.events'); const [tasks] = useList<Task>('df.tasks'); const [notes] = useList<Note>('df.notes')
  const [jump, setJump] = useState(false); const { jy, jm, jd } = toJ(sel); const [py, setPy] = useState(jy)
  const month = (n: number) => { const m = jm - 1 + n, y = jy + Math.floor(m / 12), nm = ((m % 12) + 12) % 12 + 1; setSel(fromJ(y, nm, Math.min(jd, monthLen(y, nm)))) }
  const step = (n: number) => view === 'month' ? month(n) : setSel(addDays(sel, 7 * n))
  const cells = view === 'month' ? monthGrid(jy, jm) : Array.from({ length: 7 }, (_, i) => addDays(sel, i - weekdayIndex(sel)))
  const isAlarm = (t: Task) => !!(t.reminder || t.time)
  const marks = (k: string) => [
    events.some(e => occursOn(e, k)) && 'bg-accent', tasks.some(t => !t.done && t.due === k && isAlarm(t)) && 'bg-violet-400',
    notes.some(n => n.date === k) && 'bg-sky-400', tasks.some(t => !t.done && t.due === k && !isAlarm(t)) && 'bg-ok'].filter(Boolean) as string[]
  const dayEv = events.filter(e => occursOn(e, sel)).sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''))
  const dayTk = tasks.filter(t => t.due === sel); const dayNt = notes.filter(n => n.date === sel)
  const hol = holiday(sel); const g = parseKey(sel); const empty = !dayEv.length && !dayTk.length && !dayNt.length
  return (<>
    <div className="flex items-center justify-between">
      <button onClick={() => { setPy(jy); setJump(true) }} className="font-display text-3xl">{MONTHS[jm - 1]} {faNum(jy)} ▾</button>
      <div className="flex rounded-xl bg-ink-800 p-1 text-sm">{(['month', 'week'] as const).map(v => <button key={v} onClick={() => setView(v)} className={`min-h-[36px] rounded-lg px-3 ${view === v ? 'bg-accent font-bold text-ink-950' : 'text-mute'}`}>{v === 'month' ? 'ماه' : 'هفته'}</button>)}</div>
    </div>
    <div className="mt-3 flex items-center gap-2">
      <button aria-label="قبلی" className="btn-ghost px-3" onClick={() => step(-1)}><ChevronRight size={20} /></button>
      <button className="btn-ghost flex-1" onClick={() => setSel(today)}>امروز</button>
      <button aria-label="بعدی" className="btn-ghost px-3" onClick={() => step(1)}><ChevronLeft size={20} /></button>
    </div>
    <div className="card mt-3 p-2">
      <div className="mb-2 grid grid-cols-7 text-center text-xs text-mute">{WD_SHORT.map((w, i) => <span key={w} className={i === 6 ? 'text-bad' : ''}>{w}</span>)}</div>
      <div className="grid grid-cols-7 gap-1">{cells.map((k, i) => {
        if (!k) return <div key={i} />
        const m = marks(k), red = weekdayIndex(k) === 6 || !!holiday(k), on = k === sel
        return <button key={k} onClick={() => setSel(k)} aria-label={k} className={`relative flex min-h-[58px] flex-col items-center justify-start rounded-xl pt-1.5 transition ${on ? 'bg-accent text-ink-950' : k === today ? 'ring-1 ring-accent' : ''} ${!on && red ? 'text-bad' : ''}`}>
          <span className={`text-base ${on || k === today ? 'font-bold' : ''}`}>{faNum(toJ(k).jd)}</span>
          <span className="text-[9px] opacity-50" dir="ltr">{parseKey(k).d}</span>
          <span className="absolute bottom-1 flex gap-0.5">{m.map(c => <i key={c} className={`h-1.5 w-1.5 rounded-full ${on ? 'bg-ink-950' : c}`} />)}</span></button>
      })}</div>
    </div>
    <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs text-mute">{LEGEND.map(([c, l]) => <span key={l} className="flex items-center gap-1"><i className={`h-2 w-2 rounded-full ${c}`} />{l}</span>)}</div>
    <section className="mt-5">
      <h2 className="text-lg font-bold">{WEEKDAYS[weekdayIndex(sel)]} {faNum(jd)} {MONTHS[jm - 1]} {faNum(jy)}</h2>
      <p className="text-sm text-mute" dir="ltr">{gregorianShort(new Date(g.y, g.m - 1, g.d))}</p>
      {hol && <span className="mt-1 inline-block rounded-full bg-bad/15 px-2 py-0.5 text-xs text-bad">{hol}</span>}
      <div className="my-3 grid grid-cols-3 gap-2">{([['event', 'رویداد'], ['reminder', 'یادآور'], ['note', 'یادداشت']] as const).map(([k, l]) => <button key={k} className="btn-ghost text-sm" onClick={() => onAdd(k, sel)}>+ {l}</button>)}</div>
      {empty && <p className="card px-4 py-6 text-center text-mute">برای این روز چیزی ثبت نشده.</p>}
      <div className="flex flex-col gap-2">
        {dayEv.map(e => <div key={e.id} className="card flex justify-between px-4 py-3"><span><i className="me-2 inline-block h-2 w-2 rounded-full bg-accent" />{e.title}{e.repeat !== 'none' && <span className="ms-2 text-xs text-mute">{REP[e.repeat]}</span>}</span><span className="text-sm text-mute">{e.time && faNum(e.time)}</span></div>)}
        {dayTk.map(t => <div key={t.id} className={`card flex justify-between px-4 py-3 ${t.done ? 'line-through opacity-50' : ''}`}><span className="flex items-center gap-2">{isAlarm(t) ? <Bell size={15} className="text-violet-400" /> : <i className="h-2 w-2 rounded-full bg-ok" />}{t.title}</span><span className="text-sm text-mute">{t.time && faNum(t.time)}</span></div>)}
        {dayNt.map(n => <div key={n.id} className="card px-4 py-3"><p className="flex items-center gap-2 font-medium"><StickyNote size={15} className="text-sky-400" />{n.title}</p>{n.body && <p className="mt-1 line-clamp-3 text-sm text-mute">{n.body}</p>}</div>)}
      </div>
    </section>
    {jump && <Sheet title="رفتن به ماه" onClose={() => setJump(false)}>
      <div className="flex items-center justify-between"><button className="btn-ghost px-3" onClick={() => setPy(py - 1)}><ChevronRight size={18} /></button><b className="font-display text-2xl">{faNum(py)}</b><button className="btn-ghost px-3" onClick={() => setPy(py + 1)}><ChevronLeft size={18} /></button></div>
      <div className="grid grid-cols-3 gap-2">{MONTHS.map((m, i) => <button key={m} className={`btn-ghost ${py === jy && i + 1 === jm ? 'ring-1 ring-accent' : ''}`} onClick={() => { setSel(fromJ(py, i + 1, Math.min(jd, monthLen(py, i + 1)))); setJump(false) }}>{m}</button>)}</div>
    </Sheet>}
  </>)
}
