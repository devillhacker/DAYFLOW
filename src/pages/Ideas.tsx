import { useState } from 'react'
import { Plus, Users } from 'lucide-react'
import { COLORS, EMOJIS, uid, useList, type Idea, type IdeaCard } from '../lib/store'
import { Sheet } from '../components/ui/Sheet'
import { EmptyState } from '../components/ui/Section'
import { NotesIdeasTabs } from '../components/ui/NotesIdeasTabs'
export function IdeaSheet({ onClose, onCreated }: { onClose: () => void; onCreated: (id: string) => void }) {
  const [, setIdeas] = useList<Idea>('df.ideas'); const [name, setName] = useState(''); const [emoji, setEmoji] = useState('💡'); const [desc, setDesc] = useState('')
  const save = () => { const n = name.trim(); if (!n) return; const id = uid(); setIdeas(l => [{ id, name: n, emoji, desc, color: l.length % COLORS.length, at: Date.now() }, ...l]); onCreated(id) }
  return (
    <Sheet title="ایدهٔ تازه" onClose={onClose}>
      <div className="flex flex-wrap gap-2">{EMOJIS.map(e => <button key={e} onClick={() => setEmoji(e)} className={`h-11 w-11 rounded-xl text-xl ${emoji === e ? 'bg-accent' : 'bg-ink-700'}`}>{e}</button>)}</div>
      <input autoFocus className="field" placeholder="نام ایده؛ مثلاً بازی استراتژی" value={name} maxLength={80} onChange={e => setName(e.target.value)} />
      <textarea className="field min-h-[90px] py-3" placeholder="توضیح کوتاه (اختیاری)" value={desc} onChange={e => setDesc(e.target.value)} />
      <button className="btn-primary" disabled={!name.trim()} onClick={save}>ساخت ایده</button>
    </Sheet>
  )
}
export function Ideas({ onNew }: { onNew: () => void }) {
  const [ideas] = useList<Idea>('df.ideas'); const [cards] = useList<IdeaCard>('df.cards')
  return (<>
    <div className="flex items-center justify-between"><h1 className="font-display text-3xl">ایده‌ها</h1><button className="btn-primary" onClick={onNew}><Plus size={18} />ایدهٔ تازه</button></div>
    <div className="mt-4"><NotesIdeasTabs active="ideas" /></div>
    {!ideas.length && <EmptyState text="هنوز ایده‌ای نساخته‌ای" hint="برای هر ایده یک داشبرد جدا با بورد کارت‌ها ساخته می‌شود." />}
    <div className="grid gap-3 sm:grid-cols-2">{ideas.map(i => {
      const mine = cards.filter(c => c.ideaId === i.id), done = mine.filter(c => c.col === 3).length, pct = mine.length ? Math.round(done / mine.length * 100) : 0
      return (
        <a key={i.id} href={`#/ideas/${i.id}`} className="card block overflow-hidden transition active:scale-[.98]">
          <div className={`h-1.5 ${COLORS[i.color % COLORS.length]}`} />
          <div className="p-4">
            <div className="flex items-start justify-between"><span className="text-3xl">{i.emoji}</span>{!!i.sharedWith?.length && <span className="flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs text-accent-strong"><Users size={12} />مشترک</span>}</div>
            <h3 className="mt-2 text-lg font-bold">{i.name}</h3>
            {i.desc && <p className="mt-1 line-clamp-2 text-sm text-mute">{i.desc}</p>}
            <div className="mt-3 h-1.5 rounded-full bg-ink-700"><div className={`h-full rounded-full ${COLORS[i.color % COLORS.length]}`} style={{ width: `${pct}%` }} /></div>
            <p className="mt-1.5 text-xs text-mute">{mine.length.toLocaleString('fa-IR')} کارت · {pct.toLocaleString('fa-IR')}٪ انجام‌شده</p>
          </div>
        </a>)
    })}</div>
  </>)
}
