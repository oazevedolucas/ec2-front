import { NAV_LINKS } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <img className="logo" src="/ec2-logo2.png" alt="EC2 Soluções em Tecnologia" />
            <p>
              Consultoria especialista em modernização de gestão pública municipal com os
              sistemas Fiorilli Software.
            </p>
            <div className="footer__partner">
              <img src="/fiorilli-logo.png" alt="Fiorilli Software" />
              <span>Representante Autorizado</span>
            </div>
          </div>

          <div className="footer__nav">
            <h4>Links Rápidos</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__official">
            <h4>Parceria Oficial</h4>
            <p>
              A EC2 Soluções em Tecnologia é credenciada para implantação, treinamento,
              suporte e revenda oficial dos sistemas Fiorilli Software, em conformidade com
              as diretrizes do fabricante.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="credit">
            © {new Date().getFullYear()} EC2 Soluções em Tecnologia. Todos os direitos
            reservados.
          </p>
          <p>Sistemas desenvolvidos por Fiorilli Software · Representação oficial autorizada.</p>
        </div>
      </div>
    </footer>
  )
}
