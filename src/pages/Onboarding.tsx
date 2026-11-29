import { useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, Rocket } from 'lucide-react'
const B = import.meta.env.BASE_URL
const SLIDES: { img: string; title: ReactNode; body: string }[] = [
  { img: 'onboard-1.jpg', title: <>با هم، منظم‌تر، <span className="text-accent">موفق‌تر</span></>, body: 'همه چیز، در یک جریان' },
  { img: 'onboard-2.jpg', title: 'همه چیز در یک جا', body: 'یادداشت‌ها، ایده‌ها، تصاویر و اطلاعات مهم را در یک فضای شخصی و منظم نگه دار.' },
  { img: 'onboard-3.jpg', title: 'با هم بهتر پیش بروید', body: 'کارها، برنامه‌ها و یادآورهایتان را با خانواده، دوستان یا همکاران به اشتراک بگذارید.' },
]
export function Onboarding({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0); const x0 = useRef(0); const last = i === SLIDES.length - 1; const s = SLIDES[i]
  const finish = () => { try { localStorage.setItem('df.onboarded', '1') } catch { /* ignore */ } onDone() }
  const go = (n: number) => setI(Math.max(0, Math.min(SLIDES.length - 1, n)))
  return (
    <div className="fixed inset-0 bg-ink-950" onTouchStart={e => { x0.current = e.touches[0].clientX }}
      onTouchEnd={e => { const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 50) go(i + (dx > 0 ? 1 : -1)) /* راست‌به‌چپ: کشیدن به راست = بعدی */ }}>
      <div className="mx-auto flex h-full max-w-md flex-col">
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <img key={i} src={`${B}${s.img}`} alt="" className="fade-up h-full w-full object-cover object-top" style={{ maskImage: 'linear-gradient(to bottom,#000 72%,transparent)', WebkitMaskImage: 'linear-gradient(to bottom,#000 72%,transparent)' }} />
          {!last && <button onClick={finish} className="absolute end-4 top-[max(1rem,env(safe-area-inset-top))] rounded-full bg-ink-950/60 px-4 py-2 text-sm text-mute backdrop-blur">رد کردن</button>}
        </div>
        <div key={'t' + i} className="fade-up px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 text-center">
          <h1 className="text-2xl font-extrabold leading-snug">{s.title}</h1>
          <p className="mx-auto mt-2 min-h-[3.5rem] max-w-xs text-sm leading-7 text-mute">{s.body}</p>
          <button className="btn-primary mt-4 w-full min-h-[56px] rounded-2xl text-lg" onClick={() => last ? finish() : go(i + 1)}>
            {last ? <>شروع کنیم <Rocket size={20} /></> : <>بعدی <ArrowLeft size={20} /></>}</button>
          <div className="mt-5 flex justify-center gap-2" role="tablist">{SLIDES.map((_, n) => <button key={n} aria-label={`صفحه ${n + 1}`} onClick={() => go(n)} className={`h-2.5 rounded-full transition-all ${n === i ? 'w-6 bg-accent' : 'w-2.5 bg-ink-600'}`} />)}</div>
        </div>
      </div>
    </div>
  )
}
