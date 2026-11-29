import { useState } from 'react'
import { Bell, LogOut, Volume2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { ding, unlockAudio } from '../lib/sound'
export function More({ email, name }: { email?: string; name?: string }) {
  const [perm, setPerm] = useState(typeof Notification === 'undefined' ? 'unsupported' : Notification.permission)
  return (<>
    <h1 className="mb-4 font-display text-3xl">بیشتر</h1>
    <div className="card p-4">{supabase
      ? <><p className="font-bold">{name || 'کاربر'}</p><p dir="ltr" className="text-start text-sm text-mute">{email}</p>
        <button className="btn-ghost mt-3 w-full text-bad" onClick={() => supabase.auth.signOut()}><LogOut size={16} />خروج</button></>
      : <p className="text-sm text-mute">حالت محلی: حساب کاربری و همگام‌سازی فعال نیست (کلیدهای Supabase تنظیم نشده‌اند).</p>}</div>
    <h2 className="mb-2 mt-6 font-semibold">اعلان و آلارم</h2>
    <div className="flex flex-col gap-2">
      <button className="btn-ghost justify-start" onClick={() => { unlockAudio(); ding() }}><Volume2 size={18} />آزمایش صدای اعلان</button>
      <button className="btn-ghost justify-start" onClick={() => { unlockAudio(); dispatchEvent(new Event('df-test-alarm')) }}><Bell size={18} />آزمایش آلارم تمام‌صفحه</button>
      <button className="btn-ghost justify-start" disabled={perm !== 'default'} onClick={async () => setPerm(await Notification.requestPermission())}>
        {perm === 'granted' ? 'اعلان مرورگر فعال است' : perm === 'denied' ? 'اعلان مرورگر مسدود است (از تنظیمات سایت باز کن)' : perm === 'unsupported' ? 'این مرورگر از اعلان پشتیبانی نمی‌کند' : 'فعال‌سازی اعلان مرورگر'}</button>
    </div>
  </>)
}
