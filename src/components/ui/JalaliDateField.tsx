import { MONTHS, faNum, fromJ, monthLen, toJ, todayKey } from '../../lib/jalali'
export function JalaliDateField({ value, onChange, optional }: { value: string; onChange: (v: string) => void; optional?: boolean }) {
  if (!value) return <button type="button" className="btn-ghost justify-start" onClick={() => onChange(todayKey())}>افزودن تاریخ</button>
  const { jy, jm, jd } = toJ(value); const y0 = toJ(todayKey()).jy
  const set = (y: number, m: number, d: number) => onChange(fromJ(y, m, Math.min(d, monthLen(y, m))))
  return (
    <div className="flex gap-2" aria-label="تاریخ شمسی">
      <select className="field" value={jd} onChange={e => set(jy, jm, +e.target.value)}>{Array.from({ length: monthLen(jy, jm) }, (_, i) => <option key={i} value={i + 1}>{faNum(i + 1)}</option>)}</select>
      <select className="field" value={jm} onChange={e => set(jy, +e.target.value, jd)}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select>
      <select className="field" value={jy} onChange={e => set(+e.target.value, jm, jd)}>{Array.from({ length: 8 }, (_, i) => y0 - 1 + i).map(y => <option key={y} value={y}>{faNum(y)}</option>)}</select>
      {optional && <button type="button" aria-label="حذف تاریخ" className="btn-ghost px-3" onClick={() => onChange('')}>✕</button>}
    </div>
  )
}
