import { motion, type Variants } from 'motion/react'
import { ArrowDown, Download } from 'lucide-react'
import DotGrid from '@/components/DotGrid'
import DecryptedText from '@/components/DecryptedText'
import CountUp from '@/components/CountUp'
import { CV, projects } from '@/data/content'

const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const stats = [
  { node: <CountUp to={5} duration={1.4} />, label: 'live AI products' },
  { node: <span>IEEE</span>, label: 'InCIT 2026 paper' },
  { node: <CountUp to={2} duration={1.4} />, label: 'automation platforms' },
  { node: <CountUp to={3.8} decimals={1} suffix="+" duration={1.6} />, label: 'GPA' },
]

const line: Variants = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.2, 0.75, 0.2, 1] } }),
}
const fade: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: 'easeOut' } }),
}

/** One headline row; the inner span slides up from behind a mask. */
function Row({ i, children, className = '' }: { i: number; children: React.ReactNode; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span className="flex items-center justify-center gap-[0.18em]" variants={line} custom={i}>
        {children}
      </motion.span>
    </span>
  )
}

const shortName = (name: string) => name.replace('K-Era ', '').replace(' Platform', '')

export default function Hero() {
  return (
    <motion.section id="top" className="relative isolate overflow-hidden" initial={reduceMotion ? 'show' : 'hidden'} animate="show">
      {/* Interactive gold dot field */}
      <div className="absolute inset-0 -z-10">
        <DotGrid
          dotSize={3}
          gap={24}
          baseColor="#2b261a"
          activeColor="#f5c542"
          proximity={130}
          shockRadius={220}
          shockStrength={4}
          returnDuration={1.4}
          mouseInteraction={!reduceMotion}
          className="h-full w-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_45%,rgba(12,11,9,0.92),rgba(12,11,9,0.55)_60%,transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-6 pb-16 pt-28 text-center">
        <motion.div
          className="relative mb-7 lg:hidden"
          initial={reduceMotion ? false : { scale: 0, rotate: -25 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.2 }}
        >
          <img src="/face.jpg" alt="Kyaw Tun" width={440} height={440} className="size-32 rounded-full border-2 border-gold/70 object-cover" />
          <span className="absolute bottom-2 right-2 grid size-5 place-items-center rounded-full bg-ink"><span className="live-dot" /></span>
        </motion.div>
        <motion.div variants={fade} custom={0} className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted max-[359px]:text-[10px] max-[359px]:tracking-[0.08em] sm:text-[12px] sm:tracking-[0.22em]">
          <span className="live-dot" />
          <DecryptedText text="Kyaw Tun · AI Engineer · Bangkok" animateOn="view" sequential speed={35} revealDirection="start" encryptedClassName="text-gold/70" />
        </motion.div>

        <h1 className="mt-8 text-[min(15vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] lg:text-[clamp(3rem,8.6vw,8.4rem)]">
          <Row i={0}>I build AI</Row>
          <Row i={1}>
            <motion.span
              className="relative hidden size-[0.82em] shrink-0 lg:inline-block overflow-hidden rounded-full border-2 border-gold/70 align-middle transition-transform duration-500 hover:scale-110"
              initial={reduceMotion ? false : { scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.75 }}
            >
              <img src="/face.jpg" alt="Kyaw Tun" width={440} height={440} className="absolute inset-0 h-full w-full object-cover" />
            </motion.span>
            that runs
          </Row>
          <Row i={2}>
            <span className="serif-accent pr-[0.08em] text-gold">itself.</span>
          </Row>
        </h1>

        <motion.div variants={fade} custom={0.9} className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-soft">
            View projects <ArrowDown className="size-4 transition group-hover:translate-y-0.5" />
          </a>
          <a href={CV} download className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-ink/60 px-5 py-3 font-medium backdrop-blur transition hover:border-gold hover:text-gold">
            Download CV <Download className="size-4" />
          </a>
        </motion.div>

        {/* Proof, not adjectives: the five apps, all live */}
        <motion.div variants={fade} custom={1.15} className="mt-14 w-full">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Running in production</div>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  href={`#project-${p.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-ink/70 px-3.5 py-1.5 text-[13px] text-fg/85 backdrop-blur transition hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold"
                >
                  <span className="live-dot !size-1.5" />
                  {shortName(p.name)}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div variants={fade} custom={1.3} className="mx-auto max-w-6xl px-6 pb-10">
        <dl className="grid grid-cols-2 gap-y-6 border-t border-line pt-8 text-center sm:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="order-1 text-3xl font-semibold tracking-tight text-fg">{s.node}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.section>
  )
}
