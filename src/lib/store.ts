import { useSyncExternalStore } from 'react'
import type { Repeat } from './jalali'
export type Note = { category?: string; sharedWith?: string[]; id: string; date?: string; title: string; body: string; pinned: boolean; kind: 'note' | 'idea'; at: number }
export type Task = { id: string; title: string; due?: string; time?: string; done: boolean; reminder?: boolean }
export type Ev = { id: string; title: string; date: string; time?: string; repeat: Repeat }
export const uid = () => crypto.randomUUID()
// فاز ۲: ذخیرهٔ محلی روی همین دستگاه. در فاز ۳ با Supabase و در فاز ۴ با IndexedDB جایگزین می‌شود.
const subs = new Set<() => void>(); const cache: Record<string, unknown> = {}
const read = <T,>(k: string): T[] => { try { return JSON.parse(localStorage.getItem(k) ?? '[]') } catch { return [] } }
export function useList<T>(key: string): [T[], (f: (l: T[]) => T[]) => void] {
  const get = () => (cache[key] ??= read<T>(key)) as T[]
  const list = useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb) } }, get)
  const set = (f: (l: T[]) => T[]) => {
    const n = f(get()); cache[key] = n
    try { localStorage.setItem(key, JSON.stringify(n)) } catch { alert('ذخیره‌سازی ممکن نشد') }
    subs.forEach(s => s())
  }
  return [list, set]
}
export type Idea = { id: string; name: string; emoji: string; desc: string; color: number; sharedWith?: string[]; at: number }
export type IdeaCard = { id: string; ideaId: string; title: string; body: string; col: number; tag?: string; at: number }
export const CATS = ['شخصی', 'کار', 'ایده', 'خانواده', 'خرید', 'پروژه', 'مهم']
export const COLS = ['ایدهٔ خام', 'در بررسی', 'در حال انجام', 'انجام‌شده']
export const TAGS = ['طراحی', 'فنی', 'بازاریابی', 'پژوهش', 'مالی']
export const EMOJIS = ['💡', '🎮', '🚀', '🧠', '🎨', '📚', '🏠', '💼']
export const COLORS = ['bg-amber-400', 'bg-teal-400', 'bg-sky-400', 'bg-violet-400', 'bg-rose-400']
