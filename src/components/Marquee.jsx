const ITEMS = [
  'Contabilidade Pública',
  'Folha & RH',
  'Arrecadação de Tributos',
  'Saúde · SUS',
  'Assistência Social',
  'Educação',
  'Ouvidoria',
  'Controle Interno · LRF',
]

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((t, i) => (
          <span className="marquee__item" key={i}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
