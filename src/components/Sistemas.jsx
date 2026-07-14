import { SISTEMAS, STATS } from '../data/content'
import { ArrowUpRight } from './Icons'

export default function Sistemas() {
  return (
    <section className="section sis" id="sistemas">
      <div className="wrap">
        <div className="sis__head">
          <div data-reveal>
            <span className="kicker">Sistemas Fiorilli</span>
            <h2 className="h-display">
              Soluções integradas para cada área da gestão municipal
            </h2>
          </div>
          <p data-reveal style={{ '--d': '120ms' }}>
            Módulos integrados que conversam entre si, eliminando o retrabalho e trazendo
            inteligência de dados para a tomada de decisões.
          </p>
        </div>

        <div className="sis__grid">
          {SISTEMAS.map((sys, i) => (
            <a
              className="syscard"
              key={sys.code}
              href={sys.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ '--d': `${(i % 3) * 90}ms` }}
            >
              <div className="syscard__top">
                <span className="syscard__code">{sys.code}</span>
                <span className="syscard__area">{sys.area}</span>
              </div>
              <h3>{sys.name}</h3>
              <p>{sys.desc}</p>
              <span className="syscard__link">
                Ver no site Fiorilli <ArrowUpRight />
              </span>
            </a>
          ))}
        </div>

        <div className="stats" data-reveal>
          {STATS.map((st, i) => (
            <div className="stat" key={i}>
              <div className="stat__val">
                {st.text ? st.text : `${st.value}${st.suffix}`}
              </div>
              <div className="stat__label">{st.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
