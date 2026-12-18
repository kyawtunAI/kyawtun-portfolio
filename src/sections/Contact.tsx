import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import SplitText from '@/components/SplitText'
import { CV, EMAIL, GITHUB, LINKEDIN } from '@/data/content'

const rows = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', value: 'in/kyaw-tun27', href: LINKEDIN, external: true },
  { label: 'GitHub', value: 'github.com/kyawtunAI', href: GITHUB, external: true },
  { label: 'Phone', value: '098 372 3700', href: 'tel:0983723700' },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: the address is visible on the page anyway */
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[120px]" />
      <div className="mx-auto max-w-6xl px-6 pb-36 pt-24">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-dim">
          <span className="text-gold">04</span>
          <span className="h-px w-10 bg-line-2" />
          Contact
        </div>
        <h2 className="mt-6 text-[clamp(2.6rem,7.5vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          <SplitText text="Let's build something" tag="span" splitType="words" effect="rise" delay={60} textAlign="left" mask={false} className="block pb-[0.08em]" />
          <span className="serif-accent block text-gold">that runs itself.</span>
        </h2>
        <p className="mt-7 max-w-xl text-[1.08rem] leading-relaxed text-muted">
          I'm available for full-time AI Engineer, AI Agent and AI Automation roles. The fastest way to reach me is email.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-soft">
            Email me <ArrowUpRight className="size-4" />
          </a>
          <button type="button" onClick={copy} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-2 px-5 py-3 font-medium transition hover:border-gold hover:text-gold">
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? 'Copied' : 'Copy email'}
          </button>
          <a href={CV} download className="inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-3 font-medium transition hover:border-gold hover:text-gold">
            Download CV <Download className="size-4" />
          </a>
        </div>

        <ul className="mt-16 border-t border-line">
          {rows.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                {...(r.external ? { target: '_blank', rel: 'noopener' } : {})}
                className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-gold/[0.03] sm:py-6"
              >
                <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-dim">{r.label}</span>
                <span className="flex-1 truncate text-lg font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">{r.value}</span>
                <ArrowUpRight className="size-5 shrink-0 text-dim transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-16 flex flex-col justify-between gap-2 font-mono text-xs text-dim sm:flex-row">
          <span>© {new Date().getFullYear()} Kyaw Tun</span>
          <span>kyawtun.k-era.dev</span>
        </footer>
      </div>
    </section>
  )
}
