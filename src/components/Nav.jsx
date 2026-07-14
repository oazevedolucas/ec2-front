import { useEffect, useState } from 'react'
import { NAV_LINKS, waLink } from '../data/content'
import { Arrow } from './Icons'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#inicio" className="nav__logo" onClick={close} aria-label="EC2 Soluções — início">
          <img src="/ec2-logo2.png" alt="EC2 Soluções em Tecnologia" />
        </a>

        <ul className="nav__links nav__menu">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="btn btn-primary"
              href={waLink(
                'Olá, gostaria de falar com um consultor da EC2 sobre os sistemas Fiorilli.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              Fale com um Especialista <Arrow />
            </a>
          </li>
        </ul>

        <div className="nav__cta">
          <a
            className="btn btn-primary"
            href={waLink(
              'Olá, gostaria de falar com um consultor da EC2 sobre os sistemas Fiorilli.',
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Fale com um Especialista <Arrow />
          </a>
          <button
            className="nav__burger"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /> <span /> <span />
          </button>
        </div>
      </div>
    </nav>
  )
}
