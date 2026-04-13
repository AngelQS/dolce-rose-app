const galleryItems = [
  { id: 1, title: 'Tortas de Bodas', emoji: '💍', tag: 'Bodas' },
  { id: 2, title: 'Tortas de Cumpleaños', emoji: '🎂', tag: 'Cumpleaños' },
  { id: 3, title: 'Cupcakes Decorados', emoji: '🧁', tag: 'Cupcakes' },
  { id: 4, title: 'Postres Especiales', emoji: '🍰', tag: 'Postres' },
  { id: 5, title: 'Tortas Temáticas', emoji: '🎨', tag: 'Temáticas' },
  { id: 6, title: 'Macarons y más', emoji: '🌸', tag: 'Petit Fours' },
]

export default function Gallery() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-brand-gray px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-body text-brand-gold tracking-[0.25em] uppercase text-xs font-semibold mb-3">
            ✦ Nuestra Galería
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            Creaciones con <span className="text-brand-burgundy">Alma</span>
          </h2>
          <div className="section-divider mx-auto mb-4" />
          <p className="font-body text-brand-dark/60 text-base max-w-lg mx-auto">
            Cada torta cuenta una historia. Explora algunas de nuestras creaciones más especiales.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group gallery-placeholder rounded-2xl aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden cursor-pointer hover:border-brand-burgundy transition-all duration-300 hover:shadow-lg"
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-brand-burgundy/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Tag */}
              <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-body font-semibold text-brand-burgundy border border-brand-burgundy-light">
                {item.tag}
              </span>

              {/* Content */}
              <div className="text-center p-6 relative z-10">
                <span className="text-5xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </span>
                <p className="font-heading font-semibold text-brand-dark text-sm">{item.title}</p>
                <p className="font-body text-xs text-brand-muted mt-1">Foto próximamente</p>
              </div>

              {/* Add photo indicator */}
              <div className="absolute bottom-3 right-3 opacity-40 group-hover:opacity-70 transition-opacity">
                <svg className="w-5 h-5 text-brand-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="#contacto" className="btn-primary inline-block">
            Solicitar Cotización
          </a>
        </div>
      </div>
    </section>
  )
}
