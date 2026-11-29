declare module 'jalaali-js' {
  const j: {
    toJalaali(gy: number, gm: number, gd: number): { jy: number; jm: number; jd: number }
    toGregorian(jy: number, jm: number, jd: number): { gy: number; gm: number; gd: number }
    isLeapJalaaliYear(jy: number): boolean
    jalaaliMonthLength(jy: number, jm: number): number
  }
  export default j
}
