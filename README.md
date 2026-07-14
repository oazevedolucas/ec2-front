# EC2 Soluções em Tecnologia

Site institucional da **EC2 Soluções em Tecnologia** — representante oficial da
**Fiorilli Software** para modernização da gestão pública municipal.

Reformulação completa do site em **Vite + React**, com identidade visual própria
("Blueprint da boa gestão") derivada da marca EC2: grafite profundo + gradiente
ouro/âmbar, tipografia editorial (Fraunces), grade técnica e cards de sistemas.

## Stack

- **Vite 5** + **React 18** (sem framework de CSS — CSS artesanal em `src/styles.css`)
- Tipografia: Fraunces (display) · Instrument Sans (corpo) · IBM Plex Mono (labels)
- Animações via CSS + IntersectionObserver (`src/hooks/useReveal.js`), com respeito
  a `prefers-reduced-motion`

## Rodando

```bash
npm install
npm run dev      # servidor de desenvolvimento (http://localhost:5173)
npm run build    # build de produção em dist/
npm run preview  # pré-visualiza o build
```

## Estrutura

```
public/                 logos EC2 e Fiorilli (extraídas do site original)
src/
  components/           Nav, Hero, Marquee, Sobre, Diferenciais, Sistemas, Contato, Footer, Icons
  data/content.js       conteúdo institucional + módulos Fiorilli + contatos
  hooks/useReveal.js    reveal-on-scroll e contador animado
  styles.css            sistema de design completo
```

## Seções

Início · Sobre · Diferenciais · Sistemas (10 módulos Fiorilli) · Contato

O formulário de contato encaminha a solicitação pré-preenchida via WhatsApp.
Ajuste número, e-mail e região em `src/data/content.js` (`CONTACT`).

## Deploy

Projeto estático — publique a pasta `dist/` em Vercel, Netlify ou similar.
