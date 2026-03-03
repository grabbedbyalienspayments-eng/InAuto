
export default function ServicesSection() {
  const services = [
    {
      title: 'Polish Profesional',
      label: '01',
      description: 'Corectarea zgârieturilor fine și a efectului de „pânză de păianjen". Redarea luciului și clarității vopselei.',
      image: '/images/service-polish-001.webp',
      imagePosition: 'left'
    },
    {
      title: 'Protecție Vopsea',
      label: '02',
      description: 'Aplicare protecții dedicate pentru durabilitate și întreținere ușoară.',
      image: '/images/service-protection-002.webp',
      imagePosition: 'right'
    },
    {
      title: 'Curățare Tapițerie',
      label: '03',
      description: 'Eliminare pete, murdărie și mirosuri neplăcute. Interior curat și igienizat.',
      image: '/images/service-upholstery-003.webp',
      imagePosition: 'left'
    },
    {
      title: 'Recondiționare Faruri',
      label: '04',
      description: 'Îndepărtare matuire, îmbunătățire vizibilitate pe timp de noapte.',
      image: '/images/service-headlight-004.webp',
      imagePosition: 'right'
    },
    {
      title: 'Detailing Complet',
      label: '05',
      description: 'Interior + exterior, pentru mașini personale sau pregătire pentru vânzare.',
      image: '/images/service-complete-005.webp',
      imagePosition: 'left'
    },
    {
      title: 'Servicii pentru Flote Auto',
      label: '06',
      description: 'Întreținere constantă, programări recurente, fără bătăi de cap.',
      image: '/images/service-fleet-006.webp',
      imagePosition: 'right'
    }
  ];

  return (
    <section id="services" className="bg-zinc-950 py-20 sm:py-28 lg:py-36 px-0 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-0 pb-12 sm:pb-20">
        <div className="reveal flex items-center gap-4 mb-8">
          <div className="w-12 h-px bg-red-600"></div>
          <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">Ce oferim</span>
        </div>
        <h2 className="reveal font-serif text-white" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 5.5rem)', fontWeight: 700, lineHeight: 1.05 }}>
          Servicii de<br />
          <em style={{ fontStyle: 'italic' }}>Detailing Auto</em>
        </h2>
      </div>

      {/* Services */}
      <div>
        {services.map((service, index) => (
          <div key={index} className="group relative">
            {service.imagePosition === 'left' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 reveal-left overflow-hidden" style={{ height: 'clamp(240px, 40vw, 520px)' }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="lg:col-span-5 reveal-right flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10 lg:py-0 border-l border-white/5">
                  <span className="font-serif text-red-600/30 text-5xl sm:text-7xl font-bold leading-none mb-4 select-none" style={{ fontFamily: 'Playfair Display, serif' }}>{service.label}</span>
                  <h3 className="font-serif text-white text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-5 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {service.title}
                  </h3>
                  <div className="w-10 h-px bg-red-600 mb-5 sm:mb-6"></div>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-zinc-950">
                <div className="lg:col-span-5 reveal-left flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10 lg:py-0 order-2 lg:order-1 border-r border-white/5">
                  <span className="font-serif text-red-600/30 text-5xl sm:text-7xl font-bold leading-none mb-4 select-none" style={{ fontFamily: 'Playfair Display, serif' }}>{service.label}</span>
                  <h3 className="font-serif text-white text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-5 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {service.title}
                  </h3>
                  <div className="w-10 h-px bg-red-600 mb-5 sm:mb-6"></div>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="lg:col-span-7 reveal-right overflow-hidden order-1 lg:order-2" style={{ height: 'clamp(240px, 40vw, 520px)' }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="reveal text-center py-16 sm:py-24 px-4 sm:px-6">
        <p className="text-gray-500 text-xs sm:text-sm tracking-widest uppercase mb-3">
          Calea Vitan, Sector 3 &nbsp;·&nbsp; Mobil în <strong className="text-white/70">București / Ilfov</strong>
        </p>
        <p className="text-gray-400 text-sm sm:text-base mb-8 sm:mb-10">
          Disponibil atât la locația noastră, cât și mobil în București / Ilfov.
        </p>
        <a
          href="#contact"
          className="group relative inline-flex items-center gap-4 bg-red-600 text-white font-bold text-sm uppercase tracking-[0.2em] px-10 sm:px-16 py-5 overflow-hidden whitespace-nowrap cursor-pointer transition-all duration-300"
          style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 100%, 14px 100%)' }}
        >
          <span className="relative z-10">Programează o evaluare</span>
          <i className="ri-arrow-right-line relative z-10 transition-transform duration-300 group-hover:translate-x-1 w-4 h-4 flex items-center justify-center"></i>
          <div className="absolute inset-0 bg-red-700 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300"></div>
        </a>
      </div>
    </section>
  );
}
