import { useState } from 'react'
import { Pin, Plus, Search, Share2, Trash2, Users } from 'lucide-react'
import { CATS, useList, type Note } from '../lib/store'
import { dayLabel } from '../lib/jalali'
import { EmptyState } from '../components/ui/Section'
import { ShareSheet } from '../components/ui/ShareSheet'
import { NotesIdeasTabs } from '../components/ui/NotesIdeasTabs'
import type { QuickKind } from '../components/ui/QuickCreate'
export function Notes({ onAdd }: { onAdd: (k: QuickKind) => void }) {
  const [notes, setNotes] = useList<Note>('df.notes'); const [q, setQ] = useState(''); const [cat, setCat] = useState(''); const [open, setOpen] = useState<string | null>(null); const [share, setShare] = useState<string | null>(null)
  const list = notes.filter(n => (n.title + n.body).includes(q.trim()) && (!cat || n.category === cat)).sort((a, b) => +b.pinned - +a.pinned || b.at - a.at)
  const patch = (id: string, p: Partial<Note>) => setNotes(l => l.map(n => n.id === id ? { ...n, ...p } : n))
  const sn = notes.find(n => n.id === share)
  return (<>
    <div className="flex items-center justify-between"><h1 className="font-display text-3xl">یادداشت‌ها</h1><button className="btn-primary" onClick={() => onAdd('note')}><Plus size={18} />تازه</button></div>
    <div className="mt-4"><NotesIdeasTabs active="notes" /></div>
    <div className="relative"><Search size={18} className="absolute start-3 top-3 text-mute" /><input className="field ps-10" placeholder="جستجو" value={q} onChange={e => setQ(e.target.value)} /></div>
    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">{['', ...CATS].map(c => <button key={c} onClick={() => setCat(c)} className={`min-h-[36px] shrink-0 rounded-full px-3 text-sm ${cat === c ? 'bg-accent font-bold text-ink-950' : 'bg-ink-800 text-mute'}`}>{c || 'همه'}</button>)}</div>
    <div className="mt-3 flex flex-col gap-2">
      {!list.length && <EmptyState text={q || cat ? 'چیزی پیدا نشد' : 'هنوز یادداشتی نداری'} hint={q || cat ? undefined : 'دکمهٔ «تازه» را بزن و اولین یادداشتت را بنویس.'} />}
      {list.map(n => (
        <article key={n.id} className="card p-4">
          <div className="flex items-start justify-between gap-2">
            <button className="flex-1 text-start" onClick={() => setOpen(open === n.id ? null : n.id)}>
              <h3 className="font-semibold">{n.title}</h3>
              <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">{n.category && <span className="rounded-full bg-ink-700 px-2 py-0.5 text-mute">{n.category}</span>}
                {n.date && <span className="text-accent-strong">{dayLabel(n.date)}</span>}{!!n.sharedWith?.length && <span className="flex items-center gap-1 text-accent-strong"><Users size={12} />مشترک</span>}</p>
              {open !== n.id && n.body && <p className="mt-1 line-clamp-2 text-sm text-mute">{n.body}</p>}</button>
            <button aria-label="سنجاق" onClick={() => patch(n.id, { pinned: !n.pinned })} className={`grid h-10 w-10 place-items-center rounded-full ${n.pinned ? 'bg-accent text-ink-950' : 'bg-ink-700 text-mute'}`}><Pin size={16} /></button>
          </div>
          {open === n.id && <div className="mt-3 flex flex-col gap-2">
            <input className="field" value={n.title} onChange={e => patch(n.id, { title: e.target.value })} />
            <textarea className="field min-h-[140px] py-3" value={n.body} onChange={e => patch(n.id, { body: e.target.value })} />
            <select className="field" value={n.category ?? ''} onChange={e => patch(n.id, { category: e.target.value || undefined })}><option value="">بدون دسته</option>{CATS.map(c => <option key={c}>{c}</option>)}</select>
            <div className="grid grid-cols-2 gap-2"><button className="btn-ghost" onClick={() => setShare(n.id)}><Share2 size={16} />اشتراک</button>
              <button className="btn-ghost text-bad" onClick={() => confirm('این یادداشت حذف شود؟') && setNotes(l => l.filter(x => x.id !== n.id))}><Trash2 size={16} />حذف</button></div></div>}
        </article>))}
    </div>
    {sn && <ShareSheet title={`اشتراک «${sn.title}»`} emails={sn.sharedWith ?? []} onChange={e => patch(sn.id, { sharedWith: e })} onClose={() => setShare(null)} />}
  </>)
}
