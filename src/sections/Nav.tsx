import { useEffect, useState } from 'react'
import { BriefcaseBusiness, FileDown, House, Layers, Mail, User } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import Dock from '@/components/Dock'
import { CV, GITHUB, LINKEDIN } from '@/data/content'

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const open = (url: string) => window.open(url, '_blank', 'noopener')

const SECTIONS = ['top', 'work', 'skills', 'about', 'contact']

export default function Nav() {
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach((id) => {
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

  const icon = 'size-[46%]'
  const items = [
    { icon: <House className={icon} />, label: 'Home', onClick: () => go('top'), active: active === 'top' },
    { icon: <BriefcaseBusiness className={icon} />, label: 'Projects', onClick: () => go('work'), active: active === 'work' },
    { icon: <Layers className={icon} />, label: 'Skills', onClick: () => go('skills'), active: active === 'skills' },
    { icon: <User className={icon} />, label: 'About', onClick: () => go('about'), active: active === 'about' },
    { icon: <Mail className={icon} />, label: 'Contact', onClick: () => go('contact'), active: active === 'contact' },
    { separator: true },
    { icon: <GithubIcon className="size-[42%]" />, label: 'GitHub', onClick: () => open(GITHUB) },
    { icon: <LinkedinIcon className="size-[38%]" />, label: 'LinkedIn', onClick: () => open(LINKEDIN) },
    { icon: <FileDown className={icon} />, label: 'Download CV', onClick: () => open(CV) },
  ]

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-line bg-ink/90 backdrop-blur-xl' : 'border-b border-transparent'}`}>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-gold text-[13px] font-bold text-ink">KT</span>
            Kyaw Tun
          </a>
          <a href="#contact" className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold transition hover:bg-gold hover:text-ink">
            Hire me
          </a>
        </div>
      </header>

      <nav aria-label="Sections" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center">
        <div className="pointer-events-auto">
          <Dock
            items={items}
            baseItemSize={42}
            magnification={62}
            panelHeight={58}
            gap={8}
            distance={160}
            accentColor="#f5c542"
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
