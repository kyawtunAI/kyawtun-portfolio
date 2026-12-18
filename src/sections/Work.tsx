import { ArrowUpRight } from 'lucide-react'
import SpotlightCard from '@/components/SpotlightCard'
import CountUp from '@/components/CountUp'
import Pipeline from '@/components/Pipeline'
import SectionHead from './SectionHead'
import { projects, type Project } from '@/data/content'

function BrowserShot({ p }: { p: Project }) {
  return (
    <a href={p.url} target="_blank" rel="noopener" className="shot group block overflow-hidden rounded-2xl border border-line-2 bg-ink-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 flex-1 truncate rounded-md bg-ink px-3 py-1 font-mono text-[11px] text-muted">
          <span className="text-dim">https://</span>
          {p.host}
        </span>
        <ArrowUpRight className="size-4 text-dim transition group-hover:text-gold" />
      </div>
      <div className="overflow-hidden">
        <img src={p.shot} alt={`${p.name} screenshot`} loading="lazy" width={1200} height={750} className="block aspect-[16/10] w-full object-cover object-top" />
      </div>
    </a>
  )
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1
  return (
    <SpotlightCard
      spotlightColor="rgba(245, 197, 66, 0.14)"
      spotlightSize={520}
      className="!rounded-[28px] !border-line !bg-ink-2/80 !p-0"
    >
      <article id={`project-${p.id}`} className="scroll-mt-24 p-6 sm:p-10">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-dim">
          <span className="text-gold">{String(i + 1).padStart(2, '0')}</span>
          <span className="h-px w-8 bg-line-2" />
          <span className="uppercase tracking-[0.16em]">{p.kicker}</span>
          <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-live/30 bg-live/5 px-2.5 py-1 text-live">
            <span className="live-dot !size-1.5" /> Live
          </span>
        </header>

        <div className={`mt-6 grid items-start gap-8 lg:grid-cols-2 lg:gap-12 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <div className="lg:sticky lg:top-24"><BrowserShot p={p} /></div>
          <div>
            <h3 className="text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-tight tracking-tight">{p.name}</h3>
            <p className="mt-2 text-gold-soft/90">{p.tagline}</p>
            <p className="mt-5 leading-relaxed text-muted">{p.desc}</p>
            <ul className="mt-6 space-y-2.5">
              {p.points.map((pt) => (
                <li key={pt} className="relative pl-5 text-[14.5px] leading-relaxed text-fg/80">
                  <span className="absolute left-0 top-[0.62em] h-px w-2.5 bg-gold" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {(p.flow || p.metrics) && (
          <div className="mt-9 grid gap-4 rounded-2xl border border-dashed border-line-2 bg-ink/50 p-5 sm:p-6">
            {p.flow && (
              <div>
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-dim">How it runs</div>
                <Pipeline steps={p.flow} />
              </div>
            )}
            {p.metrics && (
              <div className={`grid gap-3 sm:grid-cols-3 ${p.flow ? 'mt-3 border-t border-line pt-5' : ''}`}>
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-3xl font-semibold tracking-tight text-fg">
                      <CountUp to={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} duration={1.5} />
                    </div>
                    <div className="mt-0.5 text-[13px] text-muted">{m.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <footer className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span key={t} className="rounded-md border border-line bg-ink/60 px-2 py-1 font-mono text-[11.5px] text-muted transition hover:border-gold/50 hover:text-gold">
                {t}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className={
                  l.primary
                    ? 'inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink transition hover:bg-gold-soft'
                    : 'inline-flex items-center gap-1.5 rounded-full border border-line-2 px-4 py-2 text-sm font-medium transition hover:border-gold hover:text-gold'
                }
              >
                {l.label} <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </footer>
      </article>
    </SpotlightCard>
  )
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead index="01" label="Projects" title={<>Shipped work, <span className="serif-accent text-gold">all live.</span></>}>
        Every project below is deployed and open to try, and the source code is public. Automation projects come first.
      </SectionHead>
      <div className="grid gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  )
}
