import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Sobre from './components/Sobre'
import Diferenciais from './components/Diferenciais'
import Sistemas from './components/Sistemas'
import Contato from './components/Contato'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'
import { waLink } from './data/content'
import { Whatsapp } from './components/Icons'

export default function App() {
  useReveal()

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Sobre />
        <Diferenciais />
        <Sistemas />
        <Contato />
      </main>
      <Footer />

      <a
        className="wa-float"
        href={waLink(
          'Olá, gostaria de falar com um consultor da EC2 sobre os sistemas Fiorilli.',
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <Whatsapp />
      </a>
    </>
  )
}
