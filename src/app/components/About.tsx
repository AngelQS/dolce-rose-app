export default function About() {
  const values = [
    {
      icon: '🎂',
      title: 'Artesanal',
      description: 'Cada pieza es elaborada a mano con ingredientes seleccionados de la más alta calidad.',
    },
    {
      icon: '✨',
      title: 'Personalizado',
      description: 'Diseñamos cada creación adaptándonos a tu visión, gustos y ocasión especial.',
    },
    {
      icon: '💝',
      title: 'Con Amor',
      description: 'Ponemos pasión y dedicación en cada detalle para que tus momentos sean perfectos.',
    },
  ]

  return (
    <section id="nosotros" className="py-20 md:py-28 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image / Decorative side */}
          <div className="relative order-2 lg:order-1">
            {/* Main placeholder */}
            <div
              className="relative w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden gallery-placeholder flex items-center justify-center"
            >
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🎂</div>
                <p className="font-heading text-xl text-brand-burgundy font-semibold">Dolce Rosé</p>
                <p className="font-body text-sm text-brand-muted mt-1">Foto principal aquí</p>
              </div>
              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-brand-gold opacity-50 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-brand-gold opacity-50 rounded-bl-lg" />
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl p-4 md:p-5 border border-brand-burgundy-light max-w-40">
              <p className="font-heading text-3xl font-bold text-brand-burgundy">+5</p>
              <p className="font-body text-xs text-brand-muted leading-tight mt-1">años creando momentos dulces</p>
            </div>

            {/* Floating accent badge */}
            <div className="absolute -top-4 -left-4 md:-left-6 bg-white rounded-2xl shadow-xl p-3 border border-brand-burgundy-light">
              <p className="font-body text-xs text-brand-muted">Elaborado con</p>
              <p className="font-heading text-sm font-semibold text-brand-gold">Amor ✦</p>
            </div>
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <p className="font-body text-brand-gold tracking-[0.25em] uppercase text-xs font-semibold mb-3">
              ✦ Sobre Nosotros
            </p>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-4 leading-tight">
              Endulzamos tus
              <span className="text-brand-burgundy block">momentos especiales</span>
            </h2>

            <div className="section-divider mb-6" />

            <p className="font-body text-brand-dark/70 text-base md:text-lg leading-relaxed mb-4">
              Somos una pastelería creativa con sede en Perú, especializada en la
              elaboración de tortas personalizadas, cupcakes y postres artesanales.
              Cada creación es única, pensada especialmente para ti.
            </p>

            <p className="font-body text-brand-dark/60 text-base leading-relaxed mb-8">
              Trabajamos con ingredientes frescos y de alta calidad para garantizar
              que cada bocado sea una experiencia memorable. Desde cumpleaños hasta
              bodas, hacemos realidad tus sueños dulces.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="text-center p-4 rounded-2xl bg-brand-cream border border-brand-burgundy-light hover:border-brand-burgundy transition-colors duration-200"
                >
                  <span className="text-3xl block mb-2">{value.icon}</span>
                  <h3 className="font-heading font-semibold text-brand-dark text-sm mb-1">{value.title}</h3>
                  <p className="font-body text-xs text-brand-muted leading-snug">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
