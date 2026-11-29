export const Row = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="card flex items-center justify-between gap-3 px-4 py-3"><span className="font-medium">{title}</span>{sub && <span className="shrink-0 text-sm text-mute">{sub}</span>}</div>
)
