import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Education } from '@/components/Education';
import { Experience } from '@/components/Experience';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Quote } from '@/components/Quote';
import { Background } from '@/components/scene/Background';
import { quotes } from '@/content';

export default function Home() {
  return (
    <>
      <Background />
      <div className="relative z-10">
        <Header />
        {/* Tilted cards briefly reach past the screen edge, so hide the sideways overflow. */}
        <main className="overflow-x-clip">
          <Hero />
          <Quote
            text={quotes.afterHero}
            fade="from-surface-container-lowest to-surface-container-lowest/75 md:from-transparent md:via-surface-container-lowest/60"
          />
          <Experience />
          <Projects />
          <Quote text={quotes.afterProjects} fade="from-surface/80 to-surface-container-lowest/75" />
          <About />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
