import { Home, CalendarDays, StickyNote, CheckCircle2, Menu, type LucideIcon } from 'lucide-react'
export type Route = 'home' | 'calendar' | 'notes' | 'tasks' | 'more' | 'ideas'
export const NAV: { id: Route; label: string; icon: LucideIcon }[] = [
  { id: 'home', label: 'خانه', icon: Home },
  { id: 'calendar', label: 'تقویم', icon: CalendarDays },
  { id: 'notes', label: 'یادداشت‌ها', icon: StickyNote },
  { id: 'tasks', label: 'کارها', icon: CheckCircle2 },
  { id: 'more', label: 'بیشتر', icon: Menu },
]
// مسیریابی هش‌محور (سازگار با GitHub Pages): #/ideas  و  #/ideas/<id>
export const parseHash = (): { route: Route; id?: string } => {
  const [r, id] = location.hash.replace(/^#\/?/, '').split('/')
  return { route: NAV.some(n => n.id === r) || r === 'ideas' ? (r as Route) : 'home', id }
}
