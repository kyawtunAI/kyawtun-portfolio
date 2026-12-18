import LogoLoop from '@/components/LogoLoop'
import { marquee } from '@/data/content'

export default function Marquee() {
  const logos = marquee.map((t) => ({
    node: (
      <span className="flex items-center gap-5 whitespace-nowrap text-[15px] font-medium tracking-tight text-muted">
        {t}
        <span className="text-gold/70">✦</span>
      </span>
    ),
    title: t,
  }))
  return (
    <div className="border-y border-line bg-ink-2/40 py-5" aria-label="Tools used in shipped projects">
      <LogoLoop logos={logos} speed={45} gap={20} logoHeight={24} pauseOnHover fadeOut fadeOutColor="#0c0b09" ariaLabel="Tools used in shipped projects" />
    </div>
  )
}
