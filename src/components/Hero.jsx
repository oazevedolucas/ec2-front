import { useRef } from 'react'
import { HERO_CHECKS, waLink } from '../data/content'
import { useCountUp } from '../hooks/useReveal'
import { Arrow, Check, Layers, Shield } from './Icons'

export default function Hero() {
  const effRef = useRef(null)
  useCountUp(effRef, 42)

  return (
    <header className="hero" id="inicio">
      <div className="hero__grid" aria-hidden="true" />

      <div className="wrap hero__inner">
        {/* Left — copy */}
        <div className="hero__content">
          <div className="hero__partner" data-reveal>
            <span className="dot" />
            <span>Representando a</span>
            <img src="/fiorilli-logo-white.png" alt="Fiorilli Software" />
          </div>

          <h1 className="h-display" data-reveal style={{ '--d': '80ms' }}>
            Tecnologia e eficiência para a <span className="gold-text">gestão pública</span>{' '}
            do seu <em>município.</em>
          </h1>

          <p className="hero__lead" data-reveal style={{ '--d': '160ms' }}>
            Softwares robustos, integrados e consultoria especializada para modernizar
            prefeituras, otimizar a arrecadação e garantir total transparência.
          </p>

          <div className="hero__actions" data-reveal style={{ '--d': '240ms' }}>
            <a
              className="btn btn-primary"
              href={waLink(
                'Olá, gostaria de solicitar uma demonstração dos sistemas Fiorilli.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale com um Especialista <Arrow />
            </a>
            <a className="btn btn-ghost" href="#sistemas">
              Conhecer os Sistemas
            </a>
          </div>

          <ul className="hero__checks" data-reveal style={{ '--d': '320ms' }}>
            {HERO_CHECKS.map((c) => (
              <li key={c}>
                <span className="tick">
                  <Check />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — dashboard panel */}
        <div className="hero__visual" data-reveal style={{ '--d': '220ms' }}>
          <div className="panel">
            <div className="panel__head">
              <span className="title">Portal de Gestão Municipal</span>
              <div className="panel__dots">
                <i /> <i /> <i />
              </div>
            </div>

            <div className="panel__metrics">
              <div className="metric up">
                <div className="label">Eficiência Operacional</div>
                <div className="val">
                  +<span ref={effRef}>0</span>%
                </div>
                <div className="bar">
                  <i style={{ width: '82%' }} />
                </div>
              </div>
              <div className="metric">
                <div className="label">Transparência Fiscal</div>
                <div className="val">
                  100<span>%</span>
                </div>
                <div className="bar">
                  <i style={{ width: '100%' }} />
                </div>
              </div>
            </div>

            <div className="panel__rows">
              <div className="row">
                <span className="ic">
                  <Layers />
                </span>
                Integração entre Secretarias
                <b>ATIVO</b>
              </div>
              <div className="row">
                <span className="ic">
                  <Shield />
                </span>
                Adequação à LRF & E-Social
                <b>100%</b>
              </div>
              <div className="row">
                <span className="ic">
                  <Check />
                </span>
                Segurança de nível bancário
                <b>ON</b>
              </div>
            </div>

            <div className="panel__badge">
              <span className="big gold-text">10+</span>
              <small>Módulos Fiorilli integrados</small>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
