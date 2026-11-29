import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { Sheet } from './Sheet'
import { supabase } from '../../lib/supabase'
type C = { name: string; email: string }
export function ShareSheet({ title, emails, onChange, onClose }: { title: string; emails: string[]; onChange: (e: string[]) => void; onClose: () => void }) {
  const [contacts, setContacts] = useState<C[]>([]); const [v, setV] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  useEffect(() => { supabase?.rpc('my_contacts').then(({ data }) => setContacts((data ?? []) as C[])) }, [])
  const all = [...contacts, ...emails.filter(e => !contacts.some(c => c.email === e)).map(e => ({ name: '', email: e }))]
  const toggle = (e: string) => onChange(emails.includes(e) ? emails.filter(x => x !== e) : [...emails, e])
  const ok = /^\S+@\S+\.\S+$/.test(v.trim())
  const add = async () => {
    const e = v.trim().toLowerCase(); if (!ok) return; setErr('')
    if (supabase) {
      setBusy(true); const { data, error } = await supabase.rpc('add_contact', { p_email: e }); setBusy(false)
      if (error) return setErr('کاربری با این ایمیل پیدا نشد. او باید اول در DAYFLOW ثبت‌نام کند.')
      const r = (data as { cname: string; cemail: string }[])[0]; if (r) setContacts(l => [...l.filter(c => c.email !== r.cemail), { name: r.cname, email: r.cemail }])
    }
    if (!emails.includes(e)) onChange([...emails, e]); setV('')
  }
  return (
    <Sheet title={title} onClose={onClose}>
      <p className="rounded-xl bg-accent-soft p-3 text-xs leading-6 text-accent-strong">فقط افرادی که تیک می‌زنی این مورد را می‌بینند و بقیهٔ داده‌هایت خصوصی می‌ماند.{' '}
        {supabase ? 'ارسال واقعی محتوا بعد از فعال شدن همگام‌سازی انجام می‌شود.' : 'در حالت محلی ایمیل‌ها فقط ثبت می‌شوند.'}</p>
      {!all.length && <p className="py-2 text-center text-sm text-mute">هنوز مخاطبی نداری. ایمیل همسرت یا دوستت را اضافه کن.</p>}
      <div className="flex max-h-56 flex-col gap-2 overflow-y-auto">{all.map(c => { const on = emails.includes(c.email); return (
        <button key={c.email} onClick={() => toggle(c.email)} className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-start ${on ? 'bg-accent-soft ring-1 ring-accent' : 'bg-ink-700'}`}>
          <span><span className="block font-medium">{c.name || c.email}</span>{c.name && <span dir="ltr" className="block text-xs text-mute">{c.email}</span>}</span>
          <span className={`grid h-6 w-6 place-items-center rounded-full ${on ? 'bg-accent text-ink-950' : 'border border-mute text-transparent'}`}><Check size={14} /></span></button>) })}</div>
      <div className="flex gap-2"><input dir="ltr" type="email" className="field text-left" placeholder="افزودن مخاطب با ایمیل" value={v} onChange={e => setV(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} />
        <button className="btn-primary" disabled={!ok || busy} onClick={add}>افزودن</button></div>
      {err && <p role="alert" className="text-sm text-bad">{err}</p>}
      <button className="btn-ghost" onClick={onClose}>تمام</button>
    </Sheet>
  )
}
