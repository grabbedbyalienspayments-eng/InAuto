
export default function WhySection() {
  const benefits = [
    'Rezultate vizibile imediat',
    'Explicații clare, pe înțelesul clientului',
    'Fără riscuri inutile pentru lac sau materiale',
    'Recomandări bazate pe rezultate, nu reclame agresive',
    'Clienți care revin',
  ];

  const testimonials = [
    {
      quote: 'Am fost impresionat de profesionalismul echipei. Mașina arată ca nouă, iar lacul strălucește incredibil. Recomand cu încredere!',
      author: 'Andrei M.',
      rating: 5
    },
    {
      quote: 'Servicii de top! Au explicat fiecare pas și au fost foarte atenți la detalii. Tapițeria arată impecabil după curățare. Mulțumesc!',
      author: 'Elena P.',
      rating: 5
    }
  ];

  return (
    <section className="bg-zinc-950 py-20 sm:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="reveal flex items-center gap-4 mb-6">
          <div className="w-12 h-px bg-red-600"></div>
          <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">De ce InAuto</span>
        </div>
        <h2 className="reveal font-serif text-white mb-16 sm:mb-24" style={{ fontSize: 'clamp(2rem, 5vw, 5rem)', fontWeight: 700, lineHeight: 1.05 }}>
          De ce aleg clienții<br />
          <em style={{ fontStyle: 'italic' }}>InAuto?</em>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-20 items-start">

          {/* Benefits */}
          <div className="space-y-0">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="reveal group flex items-start gap-4 sm:gap-6 py-5 sm:py-6 border-b border-zinc-900 hover:border-red-600/20 transition-colors duration-300 cursor-default"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center border border-red-600/30 group-hover:border-red-600 group-hover:bg-red-600/10 transition-all duration-300">
                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-white text-base sm:text-xl font-medium leading-snug group-hover:text-white/90 transition-colors duration-300">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="space-y-5 sm:space-y-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="reveal reveal-right delay-200 relative p-7 sm:p-10 border border-zinc-800 hover:border-red-600/30 transition-colors duration-300 cursor-default"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute top-4 sm:top-6 right-6 sm:right-8 font-serif text-red-600/10 text-6xl sm:text-8xl leading-none select-none pointer-events-none" style={{ fontFamily: 'Playfair Display, serif' }}>"</div>

                <div className="flex gap-1 mb-5 sm:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-red-600 text-xs w-4 h-4 flex items-center justify-center"></i>
                  ))}
                </div>

                <p className="text-gray-300 text-sm sm:text-base italic leading-relaxed mb-6 sm:mb-8 relative z-10">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-red-600/50"></div>
                  <p className="text-white font-semibold text-sm tracking-wider uppercase">
                    {testimonial.author}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
