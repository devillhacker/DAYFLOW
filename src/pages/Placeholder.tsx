import { Hammer } from 'lucide-react'
import { EmptyState } from '../components/ui/Section'
export const Placeholder = ({ title, phase }: { title: string; phase: number }) => (
  <>
    <h1 className="mb-4 text-2xl font-bold">{title}</h1>
    <EmptyState icon={Hammer} text={`این بخش در فاز ${phase} ساخته می‌شود`} />
  </>
)
