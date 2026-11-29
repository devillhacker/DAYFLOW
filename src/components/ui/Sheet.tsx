import type { ReactNode } from 'react'
import { X } from 'lucide-react'
export const Sheet = ({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) => (
  <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
    <button aria-label="بستن" className="absolute inset-0 bg-ink-950/80" onClick={onClose} />
    <div role="dialog" aria-label={title} className="relative w-full max-w-md rounded-t-3xl md:rounded-3xl bg-ink-800 border border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold">{title}</h2>
        <button aria-label="بستن" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-ink-700"><X size={18} /></button></div>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  </div>
)
