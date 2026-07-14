import { DIFERENCIAIS } from '../data/content'
import { Headset, Handshake, Chip } from './Icons'

const ICONS = [Headset, Handshake, Chip]

export default function Diferenciais() {
  return (
    <section className="section dif" id="diferenciais">
      <div className="wrap">
        <div className="dif__head" data-reveal>
          <span className="kicker">Diferenciais</span>
          <h2 className="h-display">
            Por que prefeituras e órgãos públicos escolhem a EC2?
          </h2>
          <p className="lead">
            Combinamos a solidez dos sistemas Fiorilli com um atendimento personalizado e
            focado em resolver problemas com agilidade.
          </p>
        </div>

        <div className="dif__grid">
          {DIFERENCIAIS.map((d, i) => {
            const Icon = ICONS[i]
            return (
              <article
                className="difcard"
                key={d.index}
                data-reveal
                style={{ '--d': `${i * 110}ms` }}
              >
                <span className="difcard__num">{d.index}</span>
                <div className="difcard__ic">
                  <Icon />
                </div>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
