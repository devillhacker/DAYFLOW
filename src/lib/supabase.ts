import { createClient, type Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined, key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
// بدون کلیدها برنامه در «حالت محلی» کار می‌کند (بدون ورود). فقط کلید عمومی anon اینجا استفاده می‌شود.
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } }) : null
export function useAuth() {
  const [session, setSession] = useState<Session | null>(null); const [ready, setReady] = useState(!supabase)
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true) })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])
  return { ready, session }
}
