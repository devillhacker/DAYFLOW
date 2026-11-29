import { useState } from 'react'
import { Logo } from '../components/Logo'
import { supabase } from '../lib/supabase'
const MSG: Record<string, string> = { 'Invalid login credentials': 'ایمیل یا رمز عبور درست نیست', 'User already registered': 'این ایمیل قبلاً ثبت شده است؛ وارد شو' }
export function AuthScreen() {
  const [mode, setMode] = useState<'up' | 'in'>('up'); const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [info, setInfo] = useState('')
  const valid = /^\S+@\S+\.\S+$/.test(email.trim()) && pw.length >= 8 && (mode === 'in' || !!name.trim())
  const submit = async () => {
    if (!supabase || !valid) return
    setErr(''); setInfo(''); setBusy(true)
    const r = mode === 'up' ? await supabase.auth.signUp({ email: email.trim(), password: pw, options: { data: { name: name.trim() } } }) : await supabase.auth.signInWithPassword({ email: email.trim(), password: pw })
    setBusy(false)
    if (r.error) return setErr(MSG[r.error.message] ?? r.error.message)
    if (mode === 'up' && !r.data.session) setInfo('حساب ساخته شد، ولی تأیید ایمیل فعال است. لینک ارسال‌شده را بزن، یا تأیید ایمیل را در Supabase خاموش کن.')
  }
  return (
    <div className="grid min-h-full place-items-center p-5">
      <div className="w-full max-w-sm">
        <div className="fade-up flex justify-center"><Logo size={64} /></div>
        <p className="mb-6 mt-2 text-center text-mute">برنامه‌ریزی، سازمان‌دهی، اشتراک</p>
        <div className="card flex flex-col gap-3 p-5">
          <div className="grid grid-cols-2 rounded-2xl bg-ink-700 p-1">{([['up', 'ثبت‌نام'], ['in', 'ورود']] as const).map(([m, l]) => <button key={m} onClick={() => setMode(m)} className={`min-h-[40px] rounded-xl text-sm ${mode === m ? 'bg-accent font-bold text-ink-950' : 'text-mute'}`}>{l}</button>)}</div>
          {mode === 'up' && <input className="field" placeholder="نام" value={name} maxLength={40} onChange={e => setName(e.target.value)} autoComplete="name" />}
          <input dir="ltr" type="email" className="field text-left" placeholder="ایمیل" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
          <input dir="ltr" type="password" className="field text-left" placeholder="رمز عبور (حداقل ۸ کاراکتر)" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} autoComplete={mode === 'up' ? 'new-password' : 'current-password'} />
          {err && <p role="alert" className="text-sm text-bad">{err}</p>}{info && <p className="text-sm text-accent-strong">{info}</p>}
          <button className="btn-primary" disabled={!valid || busy} onClick={submit}>{busy ? 'کمی صبر کن…' : mode === 'up' ? 'ساخت حساب' : 'ورود'}</button>
          <p className="text-center text-xs text-mute">فقط بار اول لازم است؛ بعد از آن خودکار وارد می‌شوی.</p>
        </div>
      </div>
    </div>
  )
}
