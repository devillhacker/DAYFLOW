const B = import.meta.env.BASE_URL
export const LogoMark = ({ size = 48 }: { size?: number }) => <img src={`${B}logo.png`} width={size} height={size} alt="" className="object-contain" />
export const Logo = ({ size = 48, small }: { size?: number; small?: boolean }) => (
  <span dir="ltr" className="inline-flex items-center gap-2" aria-label="DayFlow">
    <LogoMark size={size} />
    <span className={`font-logo font-bold tracking-tight text-white ${small ? 'text-2xl' : 'text-4xl'}`}>Day<span className="text-accent">Flow</span></span>
  </span>
)
