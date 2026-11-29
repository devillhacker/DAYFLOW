export const NotesIdeasTabs = ({ active }: { active: 'notes' | 'ideas' }) => (
  <div className="mb-4 grid grid-cols-2 rounded-2xl bg-ink-800 p-1">
    {([['notes', 'یادداشت‌ها'], ['ideas', '💡 ایده‌ها']] as const).map(([id, l]) =>
      <a key={id} href={`#/${id}`} className={`grid min-h-[42px] place-items-center rounded-xl text-sm ${active === id ? 'bg-accent font-bold text-ink-950' : 'text-mute'}`}>{l}</a>)}
  </div>
)
