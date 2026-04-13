const testimonials = [
  {
    id: 1,
    name: 'María González',
    role: 'Cumpleaños de 15',
    content:
      '¡La torta de los 15 de mi hija fue absolutamente perfecta! El diseño superó todas nuestras expectativas. Los invitados no podían creer que fuera real. Definitivamente pediremos de nuevo.',
    stars: 5,
    initial: 'M',
  },
  {
    id: 2,
    name: 'Carlos & Sofía Ramírez',
    role: 'Torta de Bodas',
    content:
      'Dolce Rosé hizo nuestra torta de bodas un sueño hecho realidad. Elegante, deliciosa y exactamente como la habíamos imaginado. El sabor era increíble, todos los invitados preguntaron por la pastelería.',
    stars: 5,
    initial: 'S',
  },
  {
    id: 3,
    name: 'Luciana Torres',
    role: 'Cupcakes Corporativos',
    content:
      'Pedimos cupcakes personalizados para el evento de nuestra empresa. Llegaron perfectos, a tiempo y con un packaging hermoso. La presentación fue impresionante. 100% recomendado.',
    stars: 5,
    initial: 'L',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-brand-gold" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-20 md:py-28 bg-white px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-full opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, #7D1D2F 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, #D4AF37 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-body text-brand-gold tracking-[0.25em] uppercase text-xs font-semibold mb-3">
            ✦ Testimonios
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            Lo que dicen <span className="text-brand-burgundy">nuestros clientes</span>
          </h2>
          <div className="section-divider mx-auto" />
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card rounded-2xl p-6 md:p-7 flex flex-col">
              {/* Stars */}
              <StarRating count={t.stars} />

              {/* Quote */}
              <div className="mt-4 mb-6 flex-1">
                <span className="font-heading text-4xl text-brand-burgundy/30 leading-none block -mb-2">&ldquo;</span>
                <p className="font-body text-brand-dark/70 text-sm md:text-base leading-relaxed">
                  {t.content}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-brand-burgundy-light">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-burgundy to-brand-burgundy-dark flex items-center justify-center text-white font-heading font-bold text-sm flex-shrink-0">
                  {t.initial}
                </div>
                <div>
                  <p className="font-heading font-semibold text-brand-dark text-sm">{t.name}</p>
                  <p className="font-body text-xs text-brand-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="font-body text-brand-dark/60 text-sm mb-4">
            ¿Listo para crear tu propio momento dulce?
          </p>
          <a href="#contacto" className="btn-primary inline-block">
            Crear Mi Pedido
          </a>
        </div>
      </div>
    </section>
  )
}
