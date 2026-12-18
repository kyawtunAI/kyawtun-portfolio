import type { ReactNode } from 'react'

export default function SectionHead({ index, label, title, children }: { index: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
      <div>
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-dim">
          <span className="text-gold">{index}</span>
          <span className="h-px w-10 bg-line-2" />
          {label}
        </div>
        <h2 className="mt-5 text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.03em]">{title}</h2>
      </div>
      {children && <p className="max-w-md text-[1.05rem] leading-relaxed text-muted lg:justify-self-end">{children}</p>}
    </div>
  )
}
