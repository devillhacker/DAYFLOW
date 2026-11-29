import { Bell, CheckCircle2, Pin, CalendarClock, Users } from 'lucide-react'
import { useNow } from '../hooks/useNow'
import { greeting, gregorianShort, timeFa } from '../lib/fa'
import { MONTHS, WEEKDAYS, addDays, dayLabel, faNum, occursOn, todayKey, toJ, weekdayIndex } from '../lib/jalali'
import { useList, type Ev, type Note, type Task } from '../lib/store'
import { EmptyState, Section } from '../components/ui/Section'
import { Row } from '../components/ui/Row'
export function Home() {
  const now = useNow(); const today = todayKey(now); const { jy, jm, jd } = toJ(today)
  const [tasks] = useList<Task>('df.tasks'); const [notes] = useList<Note>('df.notes'); const [events] = useList<Ev>('df.events')
  const todo = tasks.filter(t => !t.done && t.due && t.due <= today)
  const timed = [...events.filter(e => e.time && occursOn(e, today)).map(e => ({ t: e.title, time: e.time! })),
    ...tasks.filter(t => !t.done && t.time && t.due === today).map(t => ({ t: t.title, time: t.time! }))].sort((a, b) => a.time.localeCompare(b.time))
  const pinned = notes.filter(n => n.pinned)
  const upcoming = Array.from({ length: 7 }, (_, i) => addDays(today, i + 1)).flatMap(k => events.filter(e => occursOn(e, k)).map(e => ({ k, e })))
  return (<>
    <header className="card relative overflow-hidden p-5">
      <div className="absolute -top-14 -left-10 h-44 w-44 rounded-full bg-accent/15 blur-3xl" aria-hidden />
      <p className="text-mute">{greeting(now)}</p>
      <div className="mt-1 flex items-end gap-3">
        <span className="font-display text-7xl leading-none text-accent">{faNum(jd)}</span>
        <div className="pb-1"><p className="text-xl font-bold">{MONTHS[jm - 1]} {faNum(jy)}</p><p className="text-mute">{WEEKDAYS[weekdayIndex(today)]}</p></div>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-mute">
        <span dir="ltr">{gregorianShort(now)}</span><span className="rounded-full bg-ink-700 px-3 py-1 text-stone-100">{timeFa(now)}</span>
      </div>
    </header>
    <Section title="یادآورهای امروز">{timed.length ? <div className="flex flex-col gap-2">{timed.map((x, i) => <Row key={i} title={x.t} sub={faNum(x.time)} />)}</div> : <EmptyState icon={Bell} text="یادآوری برای امروز نداری" hint="با دکمه + یک یادآور بساز." />}</Section>
    <Section title="کارهای امروز">{todo.length ? <div className="flex flex-col gap-2">{todo.map(t => <Row key={t.id} title={t.title} sub={t.due! < today ? 'عقب‌افتاده' : t.time ? faNum(t.time) : undefined} />)}</div> : <EmptyState icon={CheckCircle2} text="کار بازی برای امروز نداری" />}</Section>
    <Section title="یادداشت‌های سنجاق‌شده">{pinned.length ? <div className="flex flex-col gap-2">{pinned.map(n => <Row key={n.id} title={n.title} />)}</div> : <EmptyState icon={Pin} text="هنوز چیزی سنجاق نکرده‌ای" hint="در بخش یادداشت‌ها آیکن سنجاق را بزن." />}</Section>
    <Section title="رویدادهای هفتهٔ آینده">{upcoming.length ? <div className="flex flex-col gap-2">{upcoming.map(({ k, e }) => <Row key={k + e.id} title={e.title} sub={dayLabel(k, today)} />)}</div> : <EmptyState icon={CalendarClock} text="رویداد پیش‌رویی نیست" />}</Section>
    <Section title="تازه‌های مشترک"><EmptyState icon={Users} text="هنوز فعالیت مشترکی نیست" hint="بعد از اتصال حساب‌ها در فاز ۳ اینجا پر می‌شود." /></Section>
  </>)
}
