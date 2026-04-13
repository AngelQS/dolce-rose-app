export default function Hero() {
  return (
    <section id="inicio" className="hero-bg min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Decorative circles */}
      <div
        className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-20 animate-float"
        style={{
          background: 'radial-gradient(circle, #7D1D2F 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-24 left-8 w-48 h-48 rounded-full opacity-15 animate-float"
        style={{
          background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)',
          animationDelay: '2s',
        }}
      />
      <div
        className="absolute top-1/3 left-1/4 w-32 h-32 rounded-full opacity-10 animate-float"
        style={{
          background: 'radial-gradient(circle, #7D1D2F 0%, transparent 70%)',
          animationDelay: '1s',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Pre-title */}
        <p className="animate-fade-in-up text-brand-gold font-body tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 font-semibold">
          ✦ Pastelería Artesanal ✦
        </p>

        {/* Main title */}
        <h1 className="animate-fade-in-up-delay-1 font-heading font-bold leading-tight mb-4">
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-brand-burgundy">
            Dolce
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gold-gradient">
            Rosé
          </span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in-up-delay-2 font-heading text-lg sm:text-xl md:text-2xl text-brand-dark/70 mb-2 italic">
          Pastelería Creativa
        </p>

        {/* Divider */}
        <div className="animate-fade-in-up-delay-2 flex items-center justify-center gap-4 my-6">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-burgundy" />
          <span className="text-brand-burgundy text-xl">✿</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-burgundy" />
        </div>

        {/* Description */}
        <p className="animate-fade-in-up-delay-2 font-body text-base sm:text-lg text-brand-dark/60 max-w-xl mx-auto mb-10 leading-relaxed">
          Creamos experiencias dulces únicas para tus momentos más especiales.
          Tortas personalizadas, cupcakes y postres artesanales hechos con amor en Perú.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#galeria" className="btn-primary text-base w-full sm:w-auto text-center">
            Ver Catálogo
          </a>
          <a href="#contacto" className="btn-secondary text-base w-full sm:w-auto text-center">
            Cotizar Ahora
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50">
        <span className="font-body text-xs text-brand-dark tracking-widest uppercase">Descubrir</span>
        <div className="w-px h-8 bg-gradient-to-b from-brand-burgundy to-transparent" />
      </div>
    </section>
  )
}
