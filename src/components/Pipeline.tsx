import { useEffect, useRef, type CSSProperties } from 'react'

/** A row of steps joined by a wire; a packet of light runs along it and each step glows as it passes. */
export default function Pipeline({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => el.style.setProperty('--w', `${el.offsetWidth + 80}px`))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="pipe relative"
      style={{ '--n': steps.length } as CSSProperties}
      aria-label={`Flow: ${steps.join(' → ')}`}
    >
      <div className="pipe-wire hidden sm:block" />
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block">
        <div className="pipe-packet" />
      </div>
      <ol className="relative flex flex-wrap gap-2 sm:flex-nowrap sm:justify-between">
        {steps.map((s, i) => (
          <li
            key={s}
            className="pipe-node flex items-center gap-2 whitespace-nowrap rounded-full border border-line-2 bg-ink-2 px-3 py-1.5 font-mono text-[11.5px] text-muted"
            style={{ '--i': i } as CSSProperties}
          >
            <span className="text-[10px] text-dim">{String(i + 1).padStart(2, '0')}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  )
}
