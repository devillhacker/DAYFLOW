import { useEffect, useRef, useState } from 'react'
import { Bell } from 'lucide-react'
import { useList, type Ev, type Task } from '../lib/store'
import { faNum, occursOn, todayKey } from '../lib/jalali'
import { alarmLoop } from '../lib/sound'
type Al = { key: string; title: string; time: string; taskId?: string }
// آلارم تمام‌صفحه: فقط وقتی برنامه باز است کار می‌کند. حالت بسته نیاز به Web Push (فاز ۴) دارد.
export function AlarmHost() {
  const [tasks, setTasks] = useList<Task>('df.tasks'); const [events] = useList<Ev>('df.events')
  const [active, setActive] = useState<Al | null>(null); const activeRef = useRef<Al | null>(null); const queue = useRef<Al[]>([])
  const snooze = useRef<{ al: Al; at: number }[]>([]); const latest = useRef({ tasks, events }); latest.current = { tasks, events }
  const fired = useRef<Set<string>>(new Set(JSON.parse(localStorage.getItem('df.fired') ?? '[]')))
  const fire = (a: Al) => { if (activeRef.current) queue.current.push(a); else { activeRef.current = a; setActive(a) } }
  const next = () => { const n = queue.current.shift() ?? null; activeRef.current = n; setActive(n) }
  useEffect(() => {
    const tick = () => {
      const now = new Date(), today = todayKey(now), nm = now.getHours() * 60 + now.getMinutes(), { tasks: ts, events: es } = latest.current
      const cand: Al[] = [
        ...ts.filter(t => !t.done && t.reminder && t.time && t.due === today).map(t => ({ key: `t${t.id}${today}${t.time}`, title: t.title, time: t.time!, taskId: t.id })),
        ...es.filter(e => e.time && occursOn(e, today)).map(e => ({ key: `e${e.id}${today}${e.time}`, title: e.title, time: e.time! }))]
      for (const a of cand) {
        const [h, m] = a.time.split(':').map(Number), d = nm - (h * 60 + m)
        if (d >= 0 && d <= 5 && !fired.current.has(a.key)) { fired.current.add(a.key); localStorage.setItem('df.fired', JSON.stringify([...fired.current].slice(-200))); fire(a) }
      }
      snooze.current = snooze.current.filter(s => { if (Date.now() >= s.at) { fire(s.al); return false } return true })
    }
    const test = () => fire({ key: 'test' + Date.now(), title: 'این یک آزمایش آلارم است', time: new Date().toTimeString().slice(0, 5) })
    tick(); const id = setInterval(tick, 1000); addEventListener('df-test-alarm', test)
    return () => { clearInterval(id); removeEventListener('df-test-alarm', test) }
  }, [])
  useEffect(() => {
    if (!active) return
    const stop = alarmLoop(); const vib = setInterval(() => navigator.vibrate?.([600, 300, 600]), 2000)
    if ('Notification' in window && Notification.permission === 'granted') try { new Notification(active.title, { body: `ساعت ${faNum(active.time)}`, requireInteraction: true }) } catch { /* ignore */ }
    return () => { stop(); clearInterval(vib); navigator.vibrate?.(0) }
  }, [active])
  if (!active) return null
  return (
    <div role="alertdialog" aria-live="assertive" aria-label="آلارم" className="fixed inset-0 z-[100] overflow-hidden bg-ink-950">
      <div className="absolute inset-0 animate-pulse bg-accent" />
      <div className="relative flex h-full flex-col items-center justify-center gap-6 p-6 text-center text-ink-950">
        <Bell size={96} strokeWidth={2.2} />
        <p className="font-display text-8xl leading-none">{faNum(active.time)}</p>
        <h1 className="text-4xl font-black leading-snug md:text-6xl">{active.title}</h1>
        <div className="mt-4 flex w-full max-w-sm flex-col gap-3">
          <button className="min-h-[64px] rounded-2xl bg-ink-950 text-xl font-bold text-accent" onClick={() => { if (active.taskId) setTasks(l => l.map(t => t.id === active.taskId ? { ...t, done: true } : t)); next() }}>{active.taskId ? 'انجام شد' : 'متوجه شدم'}</button>
          <button className="min-h-[56px] rounded-2xl border-2 border-ink-950 text-lg font-bold" onClick={() => { snooze.current.push({ al: { ...active, key: active.key + 's' }, at: Date.now() + 10 * 60000 }); next() }}>۱۰ دقیقه بعد</button>
        </div>
      </div>
    </div>
  )
}
