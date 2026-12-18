import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import LightRays from '@/components/LightRays'
import SplitText from '@/components/SplitText'
import RotatingText from '@/components/RotatingText'
import ShinyText from '@/components/ShinyText'
import TiltedCard from '@/components/TiltedCard'
import CountUp from '@/components/CountUp'
import { CV, GITHUB, LINKEDIN } from '@/data/content'

const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const stats = [
  { node: <CountUp to={5} duration={1.4} />, label: 'AI products live on custom domains' },
  { node: <span>IEEE</span>, label: 'InCIT 2026 paper accepted (multi-agent RAG)' },
  { node: <CountUp to={2} duration={1.4} />, label: 'end-to-end automation platforms (n8n · Telegram)' },
  { node: <CountUp to={3.8} decimals={1} suffix="+" duration={1.6} />, label: 'GPA, B.Sc. Digital Innovation Technology' },
]

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        {!reduceMotion && <LightRays
          raysOrigin="top-center"
          raysColor="#f5c542"
          raysSpeed={0.8}
          lightSpread={0.9}
          rayLength={1.6}
          followMouse
          mouseInfluence={0.08}
          noiseAmount={0.06}
          distortion={0.04}
          opacity={0.75}
          className="h-full w-full"
        />}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-6 pb-28 pt-28 lg:grid-cols-[1.4fr_1fr] lg:pt-20">
        <div>
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line-2 bg-ink/60 px-3.5 py-1.5 text-[13px] backdrop-blur">
            <span className="live-dot" />
            <ShinyText color="#a8a294" shineColor="#fde68a" speed={3.5} text="Open to AI Engineer roles · Bangkok, Thailand · Remote" />
          </div>

          <div className="mt-8">
          <SplitText
            text="Hi, I'm Kyaw Tun."
            tag="p"
            splitType="chars"
            effect="rise"
            delay={28}
            duration={0.7}
            trigger="load"
            textAlign="left"
            mask={false}
            className="text-[clamp(1.35rem,2.3vw,1.85rem)] font-medium tracking-tight text-fg/75"
          />
          </div>
          <h1 className="mt-3 text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            <span className="block">
              I build{' '}
              <RotatingText
                texts={['AI agents', 'automations', 'Telegram bots', 'RAG systems']}
                effect="slide"
                rotationInterval={2400}
                staggerDuration={0.02}
                mainClassName="inline-flex overflow-hidden rounded-2xl bg-gold px-3.5 pb-1.5 text-ink align-baseline"
                splitLevelClassName="overflow-hidden pb-1"
              />
            </span>
            <span className="block">
              that <span className="serif-accent pr-2 text-gold">run in production.</span>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[1.08rem] leading-relaxed text-muted">
            AI Engineer focused on <b className="font-medium text-fg">AI automation</b>, <b className="font-medium text-fg">agentic systems</b> and{' '}
            <b className="font-medium text-fg">LLM apps</b>. I take projects from idea to deployment: n8n workflows, Telegram bots, multi-agent RAG and tool-calling
            assistants, each one live on its own domain.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-soft">
              View projects <ArrowDown className="size-4 transition group-hover:translate-y-0.5" />
            </a>
            <a href={CV} download className="inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-3 font-medium transition hover:border-gold hover:text-gold">
              Download CV <Download className="size-4" />
            </a>
            <div className="ml-1 flex items-center gap-4 text-sm text-muted">
              <a href={GITHUB} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-fg">GitHub <ArrowUpRight className="size-3.5" /></a>
              <a href={LINKEDIN} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-fg">LinkedIn <ArrowUpRight className="size-3.5" /></a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
          <TiltedCard
            imageSrc="/portrait.jpg"
            altText="Portrait of Kyaw Tun"
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            radius={28}
            rotateAmplitude={9}
            scaleOnHover={1.03}
            glare={0.25}
            glareColor="#fde68a"
            showTooltip={false}
            displayOverlayContent
            overlayDepth={40}
            overlayContent={
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink/70 p-4 backdrop-blur-md">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">AI Engineer</div>
                <div className="mt-1 text-sm text-fg/90">AI Agents · AI Automation Specialist</div>
              </div>
            }
            className="aspect-[3/4]"
          />
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-gold/10 blur-3xl" />
        </div>
      </div>

      <div className="mx-auto -mt-12 max-w-6xl px-6 pb-8">
        <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className={`flex flex-col py-6 pr-6 ${i % 2 ? 'pl-6 border-l border-line' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''}`}>
              <dt className="order-2 mt-1 text-sm leading-snug text-muted">{s.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-fg">{s.node}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
