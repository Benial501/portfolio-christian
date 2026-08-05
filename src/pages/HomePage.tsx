import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Approach } from '@/sections/Approach'
import { Skills } from '@/sections/Skills'
import { Projects } from '@/sections/Projects'
import { Experience } from '@/sections/Experience'
import { Github } from '@/sections/Github'
import { Timeline } from '@/sections/Timeline'
import { Currently } from '@/sections/Currently'
import { Contact } from '@/sections/Contact'

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Approach />
        <Skills />
        <Projects />
        <Experience />
        <Github />
        <Timeline />
        <Currently />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
