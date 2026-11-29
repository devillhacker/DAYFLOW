import { useState } from 'react'
import { Sheet } from './ui/Sheet'
import { JalaliDateField } from './ui/JalaliDateField'
import type { QuickKind } from './ui/QuickCreate'
import { CATS, uid, useList, type Ev, type Note, type Task } from '../lib/store'
import { todayKey } from '../lib/jalali'
const TITLES: Record<QuickKind, string> = { note: 'یادداشت تازه', idea: 'ایدهٔ تازه', task: 'کار تازه', reminder: 'یادآور تازه', event: 'رویداد تازه' }
export function CreateSheet({ kind, date, onClose }: { kind: QuickKind; date?: string; onClose: () => void }) {
  const [, setNotes] = useList<Note>('df.notes'); const [, setTasks] = useList<Task>('df.tasks'); const [, setEvents] = useList<Ev>('df.events')
  const isNote = kind === 'note' || kind === 'idea', isEv = kind === 'event'
  const [title, setTitle] = useState(''); const [body, setBody] = useState('')
  const [d, setD] = useState(date ?? (isEv || kind === 'reminder' ? todayKey() : '')); const [time, setTime] = useState('')
  const [cat, setCat] = useState('')
  const [repeat, setRepeat] = useState<Ev['repeat']>('none')
  const save = () => {
    const t = title.trim(); if (!t || (kind === 'reminder' && !time)) return
    if (isNote) setNotes(l => [{ id: uid(), title: t, body, pinned: false, kind: kind as 'note' | 'idea', date: d || undefined, category: cat || undefined, at: Date.now() }, ...l])
    else if (isEv) setEvents(l => [...l, { id: uid(), title: t, date: d || todayKey(), time: time || undefined, repeat }])
    else setTasks(l => [{ id: uid(), title: t, due: d || undefined, time: time || undefined, done: false, reminder: kind === 'reminder' }, ...l])
    onClose()
  }
  return (
    <Sheet title={TITLES[kind]} onClose={onClose}>
      <input autoFocus className="field" placeholder="عنوان" value={title} maxLength={120} onChange={e => setTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && !isNote && save()} />
      {isNote && <textarea className="field py-3 min-h-[120px]" placeholder="متن (اختیاری)" value={body} onChange={e => setBody(e.target.value)} />}
      {isNote && <select className="field" value={cat} onChange={e => setCat(e.target.value)}><option value="">بدون دسته</option>{CATS.map(c => <option key={c}>{c}</option>)}</select>}
      <JalaliDateField value={d} onChange={setD} optional={!isEv && kind !== 'reminder'} />
      {!isNote && <input type="time" className="field" aria-label="ساعت" value={time} onChange={e => setTime(e.target.value)} />}
      {isEv && <select className="field" value={repeat} onChange={e => setRepeat(e.target.value as Ev['repeat'])}>
        <option value="none">تکرار نشود</option><option value="weekly">هر هفته</option><option value="monthly">هر ماه</option><option value="yearly">هر سال (تولد، سالگرد)</option></select>}
      {kind === 'reminder' && <p className="text-xs text-mute">ساعت لازم است. آلارم تمام‌صفحه فقط وقتی برنامه باز است کار می‌کند؛ اعلان در حالت بسته در فاز ۴ می‌آید.</p>}
      <button className="btn-primary" onClick={save} disabled={!title.trim() || (kind === 'reminder' && !time)}>ذخیره</button>
    </Sheet>
  )
}
