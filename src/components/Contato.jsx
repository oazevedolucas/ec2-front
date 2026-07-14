import { useState } from 'react'
import { CONTACT, waLink, mailLink } from '../data/content'
import { Whatsapp, Mail, Pin, Arrow, ArrowUpRight } from './Icons'

export default function Contato() {
  const [form, setForm] = useState({
    nome: '',
    orgao: '',
    email: '',
    telefone: '',
    mensagem: '',
  })

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const text =
      `Solicitação de demonstração — Sistemas Fiorilli%0A%0A` +
      `Nome: ${form.nome}%0A` +
      `Município / Órgão: ${form.orgao}%0A` +
      `E-mail: ${form.email}%0A` +
      `Telefone: ${form.telefone}%0A` +
      `Mensagem: ${form.mensagem}`
    window.open(
      `https://wa.me/${CONTACT.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener',
    )
  }

  return (
    <section className="section cta" id="contato">
      <div className="wrap cta__grid">
        <div className="cta__info" data-reveal>
          <span className="kicker">Contato</span>
          <h2 className="h-display">Pronto para modernizar a sua gestão?</h2>
          <p className="cta__lead">
            Solicite uma demonstração sem compromisso dos sistemas Fiorilli e entenda como
            podemos otimizar o seu município. Nossa equipe de consultores especializados
            está pronta para analisar as necessidades da sua prefeitura ou órgão público.
          </p>

          <div className="cta__channels">
            <a
              className="channel"
              href={waLink(
                'Olá, gostaria de solicitar uma demonstração dos sistemas Fiorilli.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="channel__ic">
                <Whatsapp />
              </span>
              <span>
                <small>Fale pelo WhatsApp</small>
                <b>{CONTACT.whatsappDisplay}</b>
              </span>
              <span className="arrow">
                <Arrow />
              </span>
            </a>

            <a className="channel" href={mailLink()} target="_blank" rel="noopener noreferrer">
              <span className="channel__ic">
                <Mail />
              </span>
              <span>
                <small>Envie um e-mail</small>
                <b>{CONTACT.email}</b>
              </span>
              <span className="arrow">
                <ArrowUpRight />
              </span>
            </a>

            <div className="channel" style={{ cursor: 'default' }}>
              <span className="channel__ic">
                <Pin />
              </span>
              <span>
                <small>Nossa Localização</small>
                <b>{CONTACT.region}</b>
              </span>
            </div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit} data-reveal style={{ '--d': '120ms' }}>
          <div className="form__head">
            <img src="/ec2-logo-charcoal-text.png" alt="EC2" style={{ filter: 'brightness(0) invert(1)' }} />
            <span className="div" />
            <span>Fale Conosco</span>
          </div>

          <div className="field">
            <label htmlFor="nome">
              Seu Nome <i>*</i>
            </label>
            <input
              id="nome"
              required
              value={form.nome}
              onChange={update('nome')}
              placeholder="Nome completo"
            />
          </div>

          <div className="field">
            <label htmlFor="orgao">
              Município / Órgão Público <i>*</i>
            </label>
            <input
              id="orgao"
              required
              value={form.orgao}
              onChange={update('orgao')}
              placeholder="Ex.: Prefeitura de..."
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="email">
                E-mail Corporativo <i>*</i>
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="voce@municipio.gov.br"
              />
            </div>
            <div className="field">
              <label htmlFor="telefone">
                Telefone / WhatsApp <i>*</i>
              </label>
              <input
                id="telefone"
                required
                value={form.telefone}
                onChange={update('telefone')}
                placeholder="(00) 00000-0000"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="mensagem">
              Mensagem <i>*</i>
            </label>
            <textarea
              id="mensagem"
              required
              value={form.mensagem}
              onChange={update('mensagem')}
              placeholder="Conte-nos sobre as necessidades da sua gestão."
            />
          </div>

          <button className="btn btn-primary" type="submit">
            Enviar Solicitação <Arrow />
          </button>
          <p className="form__note">
            Ao enviar, sua solicitação é encaminhada com segurança via WhatsApp.
          </p>
        </form>
      </div>
    </section>
  )
}
