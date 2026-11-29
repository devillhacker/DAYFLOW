// نمایش تاریخ با Intl (تقویم رسمی persian مرورگر) — بدون تقریب دستی.
// تبدیل‌های دوطرفه و محاسبات تقویمی در فاز ۲ با jalaali-js + تست‌ها اضافه می‌شود.
const f = (o: Intl.DateTimeFormatOptions, d: Date) =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', o).format(d)
export const jalaliFull = (d: Date) => f({ day: 'numeric', month: 'long', year: 'numeric' }, d)
export const jalaliWeekday = (d: Date) => f({ weekday: 'long' }, d)
export const gregorianShort = (d: Date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(d)
export const timeFa = (d: Date) =>
  new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(d)
export const greeting = (d: Date) => {
  const h = d.getHours()
  return h < 5 ? 'شب بخیر' : h < 12 ? 'صبح بخیر' : h < 17 ? 'روز بخیر' : h < 20 ? 'عصر بخیر' : 'شب بخیر'
}
