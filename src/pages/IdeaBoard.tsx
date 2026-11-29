import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Share2, Trash2 } from 'lucide-react'
import { COLORS, COLS, TAGS, uid, useList, type Idea, type IdeaCard } from '../lib/store'
import { Sheet } from '../components/ui/Sheet'
import { ShareSheet } from '../components/ui/ShareSheet'
import { EmptyState } from '../components/ui/Section'
type Edit = { card?: IdeaCard; col: number }
function CardSheet({ ideaId, edit, onClose }: { ideaId: string; edit: Edit; onClose: () => void }) {
  const [, setCards] = useList<IdeaCard>('df.cards'); const c = edit.card
  const [title, setTitle] = useState(c?.title ?? ''); const [body, setBody] = useState(c?.body ?? ''); const [tag, setTag] = useState(c?.tag ?? ''); const [col, setCol] = useState(c?.col ?? edit.col)
  const save = () => { const t = title.trim(); if (!t) return
    setCards(l => c ? l.map(x => x.id === c.id ? { ...x, title: t, body, tag: tag || undefined, col } : x) : [...l, { id: uid(), ideaId, title: t, body, col, tag: tag || undefined, at: Date.now() }]); onClose() }
  return (
    <Sheet title={c ? 'ویرایش کارت' : 'کارت تازه'} onClose={onClose}>
      <input autoFocus className="field" placeholder="عنوان" value={title} maxLength={120} onChange={e => setTitle(e.target.value)} />
      <textarea className="field min-h-[120px] py-3" placeholder="جزئیات، نکته‌ها، لینک‌ها…" value={body} onChange={e => setBody(e.target.value)} />
      <div className="grid grid-cols-2 gap-2">
        <select className="field" value={tag} onChange={e => setTag(e.target.value)}><option value="">بدون برچسب</option>{TAGS.map(t => <option key={t}>{t}</option>)}</select>
        <select className="field" value={col} onChange={e => setCol(+e.target.value)}>{COLS.map((n, i) => <option key={n} value={i}>{n}</option>)}</select></div>
      <button className="btn-primary" disabled={!title.trim()} onClick={save}>ذخیره</button>
      {c && <button className="btn-ghost text-bad" onClick={() => { setCards(l => l.filter(x => x.id !== c.id)); onClose() }}><Trash2 size={16} />حذف کارت</button>}
    </Sheet>
  )
}
export function IdeaBoard({ id }: { id: string }) {
  const [ideas, setIdeas] = useList<Idea>('df.ideas'); const [all, setCards] = useList<IdeaCard>('df.cards')
  const [edit, setEdit] = useState<Edit | null>(null); const [share, setShare] = useState(false)
  const idea = ideas.find(i => i.id === id)
  if (!idea) return <><a href="#/ideas" className="btn-ghost mb-4">بازگشت</a><EmptyState text="این ایده پیدا نشد" /></>
  const cards = all.filter(c => c.ideaId === id), done = cards.filter(c => c.col === 3).length, pct = cards.length ? Math.round(done / cards.length * 100) : 0
  const patch = (p: Partial<Idea>) => setIdeas(l => l.map(i => i.id === id ? { ...i, ...p } : i))
  const move = (cid: string, col: number) => col >= 0 && col < COLS.length && setCards(l => l.map(c => c.id === cid ? { ...c, col } : c))
  const color = COLORS[idea.color % COLORS.length]
  return (<>
    <div className="flex items-center gap-2">
      <a href="#/ideas" aria-label="بازگشت" className="btn-ghost px-3"><ChevronRight size={20} /></a>
      <div className="flex-1" />
      <button className="btn-ghost" onClick={() => setShare(true)}><Share2 size={16} />{idea.sharedWith?.length ? `مشترک (${idea.sharedWith.length.toLocaleString('fa-IR')})` : 'اشتراک'}</button>
      <button aria-label="حذف ایده" className="btn-ghost px-3 text-bad" onClick={() => { if (confirm('این ایده و همهٔ کارت‌هایش حذف شود؟')) { setCards(l => l.filter(c => c.ideaId !== id)); setIdeas(l => l.filter(i => i.id !== id)); location.hash = '#/ideas' } }}><Trash2 size={16} /></button>
    </div>
    <header className="card mt-3 overflow-hidden"><div className={`h-1.5 ${color}`} /><div className="p-4">
      <div className="flex items-center gap-3"><span className="text-4xl">{idea.emoji}</span><input aria-label="نام ایده" className="w-full bg-transparent font-display text-3xl outline-none" value={idea.name} onChange={e => patch({ name: e.target.value })} /></div>
      <textarea aria-label="توضیح" className="mt-2 w-full resize-none bg-transparent text-sm text-mute outline-none" rows={2} placeholder="توضیح کوتاه…" value={idea.desc} onChange={e => patch({ desc: e.target.value })} />
      <div className="mt-3 h-2 rounded-full bg-ink-700"><div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} /></div>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center">{COLS.map((n, i) => <div key={n} className="rounded-xl bg-ink-700 py-2"><b className="block text-lg">{cards.filter(c => c.col === i).length.toLocaleString('fa-IR')}</b><span className="text-[10px] text-mute">{n}</span></div>)}</div>
    </div></header>
    <div className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
      {COLS.map((name, ci) => (
        <section key={name} className="w-[82vw] shrink-0 snap-center rounded-card border border-line bg-ink-800/60 p-3 md:w-auto" onDragOver={e => e.preventDefault()} onDrop={e => move(e.dataTransfer.getData('text/plain'), ci)}>
          <div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">{name} <span className="text-sm text-mute">{cards.filter(c => c.col === ci).length.toLocaleString('fa-IR')}</span></h3>
            <button aria-label="کارت تازه" className="grid h-9 w-9 place-items-center rounded-full bg-ink-700" onClick={() => setEdit({ col: ci })}><Plus size={18} /></button></div>
          <div className="flex min-h-[60px] flex-col gap-2">{cards.filter(c => c.col === ci).sort((a, b) => a.at - b.at).map(c => (
            <article key={c.id} draggable onDragStart={e => e.dataTransfer.setData('text/plain', c.id)} className="rounded-2xl border border-line bg-ink-700 p-3">
              <button className="block w-full text-start" onClick={() => setEdit({ card: c, col: c.col })}>
                {c.tag && <span className="mb-1 inline-block rounded-full bg-accent-soft px-2 py-0.5 text-[11px] text-accent-strong">{c.tag}</span>}
                <p className="font-medium">{c.title}</p>{c.body && <p className="mt-1 line-clamp-2 text-xs text-mute">{c.body}</p>}</button>
              <div className="mt-2 flex justify-between">
                <button aria-label="ستون قبلی" disabled={ci === 0} className="grid h-8 w-8 place-items-center rounded-lg bg-ink-600 disabled:opacity-30" onClick={() => move(c.id, ci - 1)}><ChevronRight size={16} /></button>
                <button aria-label="ستون بعدی" disabled={ci === 3} className="grid h-8 w-8 place-items-center rounded-lg bg-ink-600 disabled:opacity-30" onClick={() => move(c.id, ci + 1)}><ChevronLeft size={16} /></button></div>
            </article>))}</div>
        </section>))}
    </div>
    {edit && <CardSheet ideaId={id} edit={edit} onClose={() => setEdit(null)} />}
    {share && <ShareSheet title={`اشتراک «${idea.name}»`} emails={idea.sharedWith ?? []} onChange={e => patch({ sharedWith: e })} onClose={() => setShare(false)} />}
  </>)
}
