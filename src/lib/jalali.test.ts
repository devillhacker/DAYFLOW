import { describe, it, expect } from 'vitest'
import { addDays, fromJ, isLeapJ, monthLen, occursOn, todayKey, toJ, weekdayIndex } from './jalali'
describe('jalali', () => {
  it('Farvardin 1', () => { expect(fromJ(1404, 1, 1)).toBe('2025-03-21'); expect(toJ('2025-03-21')).toEqual({ jy: 1404, jm: 1, jd: 1 }) })
  it('leap years & Esfand 29/30', () => {
    expect(isLeapJ(1403)).toBe(true); expect(isLeapJ(1404)).toBe(false)
    expect(monthLen(1403, 12)).toBe(30); expect(monthLen(1404, 12)).toBe(29)
    expect(fromJ(1403, 12, 30)).toBe('2025-03-20')
  })
  it('year transition', () => {
    expect(addDays(fromJ(1403, 12, 30), 1)).toBe(fromJ(1404, 1, 1))
    expect(addDays(fromJ(1404, 12, 29), 1)).toBe(fromJ(1405, 1, 1))
  })
  it('round trip', () => {
    let k = '2020-01-01'
    for (let i = 0; i < 4000; i++, k = addDays(k, 1)) { const { jy, jm, jd } = toJ(k); expect(fromJ(jy, jm, jd)).toBe(k) }
  })
  it('weekday (Saturday=0)', () => { expect(weekdayIndex('2025-03-21')).toBe(6); expect(weekdayIndex('2025-03-22')).toBe(0) })
  it('recurrence', () => {
    expect(occursOn({ date: fromJ(1400, 5, 10), repeat: 'yearly' }, fromJ(1405, 5, 10))).toBe(true)
    expect(occursOn({ date: '2025-03-20', repeat: 'weekly' }, '2025-04-03')).toBe(true)
    expect(occursOn({ date: '2025-03-20', repeat: 'weekly' }, '2025-04-04')).toBe(false)
    expect(occursOn({ date: fromJ(1404, 2, 5), repeat: 'monthly' }, fromJ(1404, 7, 5))).toBe(true)
  })
  it('no timezone shift', () => { expect(todayKey(new Date(2025, 2, 20, 23, 59))).toBe('2025-03-20'); expect(addDays('2025-03-20', 1)).toBe('2025-03-21') })
})
