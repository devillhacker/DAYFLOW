import j from 'jalaali-js'
// همهٔ تاریخ‌ها «کلید روز» محلی به شکل YYYY-MM-DD هستند؛ هیچ‌وقت با ساعت/منطقهٔ زمانی تبدیل نمی‌شوند، پس روز جابه‌جا نمی‌شود.
export const MONTHS = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند']
export const WEEKDAYS = ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه']
export const WD_SHORT = ['ش','ی','د','س','چ','پ','ج']
export const faNum = (n: number | string) => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[+d])
const p = (n: number) => String(n).padStart(2, '0')
export const gKey = (y: number, m: number, d: number) => `${y}-${p(m)}-${p(d)}`
export const todayKey = (now = new Date()) => gKey(now.getFullYear(), now.getMonth() + 1, now.getDate())
export const parseKey = (k: string) => { const [y, m, d] = k.split('-').map(Number); return { y, m, d } }
const utc = (k: string) => { const { y, m, d } = parseKey(k); return Date.UTC(y, m - 1, d) }
export const addDays = (k: string, n: number) => { const t = new Date(utc(k) + n * 864e5); return gKey(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()) }
export const diffDays = (a: string, b: string) => Math.round((utc(a) - utc(b)) / 864e5)
export const toJ = (k: string) => { const { y, m, d } = parseKey(k); return j.toJalaali(y, m, d) }
export const fromJ = (jy: number, jm: number, jd: number) => { const g = j.toGregorian(jy, jm, jd); return gKey(g.gy, g.gm, g.gd) }
export const isLeapJ = (jy: number) => j.isLeapJalaaliYear(jy)
export const monthLen = (jy: number, jm: number) => j.jalaaliMonthLength(jy, jm)
/** شنبه = ۰ ... جمعه = ۶ */
export const weekdayIndex = (k: string) => (new Date(utc(k)).getUTCDay() + 1) % 7
export const monthGrid = (jy: number, jm: number): (string | null)[] => {
  const pad = weekdayIndex(fromJ(jy, jm, 1))
  return [...Array(pad).fill(null), ...Array.from({ length: monthLen(jy, jm) }, (_, i) => fromJ(jy, jm, i + 1))]
}
// فقط تعطیلات ثابت شمسی. مناسبت‌های قمری هر سال تغییر می‌کنند و عمداً حدسی اضافه نشده‌اند.
const HOLIDAYS: Record<string, string> = {
  '1-1': 'نوروز', '1-2': 'نوروز', '1-3': 'نوروز', '1-4': 'نوروز', '1-12': 'روز جمهوری اسلامی', '1-13': 'سیزده‌بدر',
  '3-14': 'رحلت امام خمینی', '3-15': 'قیام ۱۵ خرداد', '11-22': 'پیروزی انقلاب اسلامی', '12-29': 'ملی شدن صنعت نفت',
}
export const holiday = (k: string) => { const { jm, jd } = toJ(k); return HOLIDAYS[`${jm}-${jd}`] }
export const dayLabel = (k: string, today = todayKey()) => {
  if (k === today) return 'امروز'
  if (k === addDays(today, 1)) return 'فردا'
  const { jm, jd } = toJ(k); return `${faNum(jd)} ${MONTHS[jm - 1]}`
}
export type Repeat = 'none' | 'weekly' | 'monthly' | 'yearly'
export const occursOn = (e: { date: string; repeat: Repeat }, k: string) => {
  if (k === e.date) return true
  if (e.repeat === 'none' || k < e.date) return false
  if (e.repeat === 'weekly') return diffDays(k, e.date) % 7 === 0
  const a = toJ(e.date), b = toJ(k)
  return e.repeat === 'monthly' ? a.jd === b.jd : a.jd === b.jd && a.jm === b.jm
}
