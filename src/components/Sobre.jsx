export default function Sobre() {
  return (
    <section className="section sobre" id="sobre">
      <div className="wrap sobre__grid">
        <aside className="sobre__aside" data-reveal>
          <div className="sobre__figure">
            <img src="/ec2-logo2.png" alt="EC2 Soluções em Tecnologia" />
            <div className="rep">Representação &amp; Consultoria Oficial</div>
          </div>
          <div className="sobre__badges">
            <div className="sobre__badge">
              <b>Fiorilli</b>
              <span>Líder nacional em sistemas municipais</span>
            </div>
            <div className="sobre__badge">
              <b>Suporte</b>
              <span>Equipe local altamente especializada</span>
            </div>
          </div>
        </aside>

        <div className="sobre__body" data-reveal style={{ '--d': '120ms' }}>
          <span className="kicker">Quem Somos</span>
          <h2 className="h-display">
            Parceria de confiança para a modernização pública
          </h2>
          <p>
            A <strong>EC2 Soluções em Tecnologia</strong> atua como representante autorizada
            e distribuidora da <strong>Fiorilli Software</strong>, uma das maiores e mais
            respeitadas desenvolvedoras de sistemas de gestão pública municipal do Brasil.
          </p>
          <p>
            Nosso papel vai muito além da entrega de softwares. Oferecemos consultoria
            próxima, suporte técnico especializado sob medida e implantação estratégica.
            Garantimos que sua equipe tire o máximo proveito das ferramentas para uma
            administração ágil, sem burocracia e totalmente focada em servir ao cidadão.
          </p>
        </div>
      </div>
    </section>
  )
}
