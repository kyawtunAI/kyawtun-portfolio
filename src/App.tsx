import ClickSpark from '@/components/ClickSpark'
import Nav from '@/sections/Nav'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import Work from '@/sections/Work'
import Skills from '@/sections/Skills'
import About from '@/sections/About'
import Contact from '@/sections/Contact'

export default function App() {
  return (
    <ClickSpark sparkColor={['#f5c542', '#fde68a']} sparkSize={9} sparkRadius={18} sparkCount={8} duration={420}>
      <div className="grain">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Work />
          <Skills />
          <About />
          <Contact />
        </main>
      </div>
    </ClickSpark>
  )
}
