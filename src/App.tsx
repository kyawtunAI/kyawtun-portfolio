import ClickSpark from '@/components/ClickSpark'
import Nav from '@/sections/Nav'
import Hero from '@/sections/Hero'
import HeroClassic from '@/sections/HeroClassic'

// Local comparison: add ?classic to the URL to see the previous home screen
const classic = new URLSearchParams(window.location.search).has('classic')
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
          {classic ? <HeroClassic /> : <Hero />}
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
