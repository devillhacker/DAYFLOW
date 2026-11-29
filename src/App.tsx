import { useEffect, useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import { AlarmHost } from './components/AlarmHost'
import { CreateSheet } from './components/CreateSheet'
import { QuickCreate, type QuickKind } from './components/ui/QuickCreate'
import { parseHash } from './lib/nav'
import { supabase, useAuth } from './lib/supabase'
import { unlockAudio } from './lib/sound'
import { Logo } from './components/Logo'
import { Onboarding } from './pages/Onboarding'
import { Home } from './pages/Home'
import { Calendar } from './pages/Calendar'
import { Notes } from './pages/Notes'
import { Tasks } from './pages/Tasks'
import { Ideas, IdeaSheet } from './pages/Ideas'
import { IdeaBoard } from './pages/IdeaBoard'
import { More } from './pages/More'
import { AuthScreen } from './pages/AuthScreen'
export default function App() {
  const { ready, session } = useAuth(); const [onb, setOnb] = useState(() => localStorage.getItem('df.onboarded') === '1'); const [loc, setLoc] = useState(parseHash); const [creating, setCreating] = useState<{ kind: QuickKind; date?: string } | null>(null)
  useEffect(() => { const h = () => setLoc(parseHash()); addEventListener('hashchange', h); addEventListener('pointerdown', unlockAudio, { once: true }); return () => removeEventListener('hashchange', h) }, [])
  if (!onb) return <Onboarding onDone={() => setOnb(true)} />
  if (!ready) return <div className="grid h-full place-items-center"><Logo size={72} /></div>
  if (supabase && !session) return <AuthScreen />
  const add = (kind: QuickKind, date?: string) => setCreating({ kind, date })
  const { route, id } = loc; const u = session?.user
  return (
    <AppShell route={route}>
      {route === 'home' && <Home />}
      {route === 'calendar' && <Calendar onAdd={add} />}
      {route === 'notes' && <Notes onAdd={add} />}
      {route === 'ideas' && (id ? <IdeaBoard id={id} /> : <Ideas onNew={() => add('idea')} />)}
      {route === 'tasks' && <Tasks onAdd={add} />}
      {route === 'more' && <More email={u?.email} name={u?.user_metadata?.name as string | undefined} />}
      <QuickCreate onPick={k => add(k)} />
      <AlarmHost />
      {creating?.kind === 'idea' && <IdeaSheet onClose={() => setCreating(null)} onCreated={nid => { setCreating(null); location.hash = `#/ideas/${nid}` }} />}
      {creating && creating.kind !== 'idea' && <CreateSheet kind={creating.kind} date={creating.date} onClose={() => setCreating(null)} />}
    </AppShell>
  )
}
