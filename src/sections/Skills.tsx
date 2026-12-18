import SpotlightCard from '@/components/SpotlightCard'
import SectionHead from './SectionHead'
import { skills } from '@/data/content'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead index="02" label="Skills" title={<>What I <span className="serif-accent text-gold">work with.</span></>}>
        Tools I have used in shipped projects, not just in tutorials.
      </SectionHead>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <SpotlightCard
            key={s.title}
            spotlightColor="rgba(245, 197, 66, 0.16)"
            spotlightSize={320}
            className={`!rounded-3xl !border-line !bg-ink-2/80 !p-6 ${s.span === 'wide' ? 'lg:col-span-2' : ''}`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
              <span className="font-mono text-[11px] text-dim">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <p className="mt-1.5 text-sm text-muted">{s.blurb}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {s.items.map((it) => (
                <span key={it} className="rounded-full border border-line px-2.5 py-1 text-[12.5px] text-fg/80">
                  {it}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}
