import { useEffect, useState } from 'react'
import { BriefcaseBusiness, FileDown, House, Layers, Mail, Menu, User, X } from 'lucide-react'
import Dock from '@/components/Dock'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { CV, GITHUB, LINKEDIN } from '@/data/content'

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const openUrl = (url: string) => window.open(url, '_blank', 'noopener')

const LINKS = [
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['top', ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const solid = scrolled || open

  const icon = 'size-[46%]'
  const dockItems = [
    { icon: <House className={icon} />, label: 'Home', onClick: () => go('top'), active: active === 'top' },
    { icon: <BriefcaseBusiness className={icon} />, label: 'Projects', onClick: () => go('work'), active: active === 'work' },
    { icon: <Layers className={icon} />, label: 'Skills', onClick: () => go('skills'), active: active === 'skills' },
    { icon: <User className={icon} />, label: 'About', onClick: () => go('about'), active: active === 'about' },
    { icon: <Mail className={icon} />, label: 'Contact', onClick: () => go('contact'), active: active === 'contact' },
    { separator: true },
    { icon: <GithubIcon className="size-[42%]" />, label: 'GitHub', onClick: () => openUrl(GITHUB) },
    { icon: <LinkedinIcon className="size-[38%]" />, label: 'LinkedIn', onClick: () => openUrl(LINKEDIN) },
    { icon: <FileDown className={icon} />, label: 'Download CV', onClick: () => openUrl(CV) },
  ]

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'border-b border-line bg-ink/90 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gold text-[13px] font-bold text-ink">KT</span>
          Kyaw Tun
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex min-[1360px]:hidden">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === l.id ? 'text-fg' : 'text-muted hover:text-fg'}`}
            >
              {l.label}
              <span className={`absolute inset-x-3.5 -bottom-0.5 h-px bg-gold transition-transform duration-300 ${active === l.id ? 'scale-x-100' : 'scale-x-0'}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub" className="hidden size-9 place-items-center rounded-full text-muted transition hover:text-gold sm:grid min-[1360px]:hidden">
            <GithubIcon className="size-[18px]" />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn" className="hidden size-9 place-items-center rounded-full text-muted transition hover:text-gold sm:grid min-[1360px]:hidden">
            <LinkedinIcon className="size-4" />
          </a>
          <a href="#contact" className="hidden rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold transition hover:bg-gold hover:text-ink sm:inline-flex">
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-line-2 text-fg md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Sections" className="border-t border-line px-6 pb-6 pt-2 md:hidden">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-lg font-medium">
              {l.label}
            </a>
          ))}
          <div className="mt-5 flex items-center gap-3">
            <a href="#contact" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-gold py-2.5 text-center font-semibold text-ink">
              Hire me
            </a>
            <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-line-2">
              <GithubIcon className="size-[18px]" />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-line-2">
              <LinkedinIcon className="size-4" />
            </a>
          </div>
        </nav>
      )}
    </header>

    {/* Wide screens: the dock sits in the empty left margin, top-aligned, never over content */}
    <nav aria-label="Sections" className="pointer-events-none fixed left-3 top-24 z-40 hidden h-[560px] w-[64px] min-[1360px]:block">
      <div className="pointer-events-auto">
        <Dock
          items={dockItems}
          position="left"
          baseItemSize={38}
          magnification={54}
          panelHeight={52}
          gap={7}
          distance={140}
          accentColor="#f5c542"
          className="!left-0 !top-0 ![transform:none]"
          style={{
            ['--dock-panel' as string]: 'rgba(20, 18, 14, 0.72)',
            ['--dock-panel-edge' as string]: 'rgba(255, 240, 200, 0.12)',
            ['--dock-tile' as string]: 'linear-gradient(180deg, #2a261d 0%, #1a1712 100%)',
            ['--dock-tile-edge' as string]: 'rgba(255, 240, 200, 0.08)',
            ['--dock-ink' as string]: '#f3efe6',
            ['--dock-label' as string]: '#f5c542',
            ['--dock-label-ink' as string]: '#0c0b09',
          }}
        />
      </div>
    </nav>
    </>
  )
}
