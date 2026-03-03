
export default function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-black py-20 sm:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 sm:mb-20 items-end">
          <div className="lg:col-span-7">
            <div className="reveal flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-red-600"></div>
              <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">Portofoliu</span>
            </div>
            <h2 className="reveal font-serif text-white" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 5.5rem)', fontWeight: 700, lineHeight: 1.05 }}>
              Rezultate<br />
              <em style={{ fontStyle: 'italic' }}>reale.</em>
            </h2>
          </div>
          <div className="lg:col-span-5 reveal delay-200">
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed border-l-2 border-red-600/30 pl-6">
              Diferența este vizibilă imediat.<br />
              Rezultatul final este vizibil imediat.<br />
              <span className="text-white/60">Majoritatea clienților revin pentru întreținere periodică.</span>
            </p>
          </div>
        </div>

        {/* Gallery Grid - Desktop */}
        <div className="hidden lg:grid grid-cols-12 gap-3 mb-3">
          {/* Tall left */}
          <div className="col-span-5 reveal-left overflow-hidden group cursor-pointer" style={{ height: '620px' }}>
            <div className="relative w-full h-full">
              <img
                src="/images/portfolio-001.webp"
                alt="Before After 1"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase">Before / After</span>
                <p className="text-white font-serif text-xl font-bold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>Corecție Vopsea</p>
              </div>
              <div className="absolute top-6 left-6 border border-white/20 px-3 py-1">
                <span className="text-white/60 text-[9px] tracking-[0.25em] uppercase">01</span>
              </div>
            </div>
          </div>

          {/* Right column stacked */}
          <div className="col-span-7 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3" style={{ height: '300px' }}>
              <div className="reveal overflow-hidden group cursor-pointer">
                <div className="relative w-full h-full">
                  <img
                    src="/images/portfolio-002.webp"
                    alt="Before After 2"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase">Before / After</span>
                    <p className="text-white font-serif text-base font-bold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>Recondiționare Faruri</p>
                  </div>
                  <div className="absolute top-4 left-4 border border-white/20 px-2 py-1">
                    <span className="text-white/60 text-[9px] tracking-[0.25em] uppercase">02</span>
                  </div>
                </div>
              </div>
              <div className="reveal delay-100 overflow-hidden group cursor-pointer">
                <div className="relative w-full h-full">
                  <img
                    src="/images/portfolio-003.webp"
                    alt="Before After 3"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase">Before / After</span>
                    <p className="text-white font-serif text-base font-bold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>Curățare Tapițerie</p>
                  </div>
                  <div className="absolute top-4 left-4 border border-white/20 px-2 py-1">
                    <span className="text-white/60 text-[9px] tracking-[0.25em] uppercase">03</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal delay-200 overflow-hidden group cursor-pointer" style={{ height: '314px' }}>
              <div className="relative w-full h-full">
                <img
                  src="/images/portfolio-004.webp"
                  alt="Before After 4"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase">Before / After</span>
                  <p className="text-white font-serif text-xl font-bold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>Detailing Complet</p>
                </div>
                <div className="absolute top-5 left-5 border border-white/20 px-2 py-1">
                  <span className="text-white/60 text-[9px] tracking-[0.25em] uppercase">04</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid - Mobile (single column) */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          {[
            { seq: 'portfolio-001', label: '01', title: 'Corecție Vopsea', query: 'Dramatic before and after car paint correction, swirl marks removal comparison, glossy mirror-like black car finish, professional detailing results, clear reflection improvement, dark atmospheric background', orientation: 'landscape' },
            { seq: 'portfolio-002', label: '02', title: 'Recondiționare Faruri', query: 'Car headlight restoration before after comparison, foggy to crystal clear headlights, professional reconditioning results, improved visibility, dark background, dramatic lighting showing clarity improvement', orientation: 'landscape' },
            { seq: 'portfolio-003', label: '03', title: 'Curățare Tapițerie', query: 'Car interior upholstery cleaning before after, dirty to pristine leather seats comparison, stain removal results, professional interior detailing transformation, dramatic lighting showing cleanliness improvement', orientation: 'landscape' },
            { seq: 'portfolio-004', label: '04', title: 'Detailing Complet', query: 'Complete car detailing before after transformation, dull to showroom shine comparison, full vehicle restoration results, professional complete detailing service, dark dramatic background, mirror-like glossy finish', orientation: 'landscape' },
          ].map((item, i) => (
            <div key={i} className="reveal overflow-hidden group cursor-pointer" style={{ height: '220px' }}>
              <div className="relative w-full h-full">
                <img
                  src={`/images/--item-seq-.webp
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase">Before / After</span>
                  <p className="text-white font-serif text-sm font-bold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>{item.title}</p>
                </div>
                <div className="absolute top-3 left-3 border border-white/20 px-2 py-0.5">
                  <span className="text-white/60 text-[9px] tracking-[0.25em] uppercase">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12 sm:mb-20">
          {[
            { seq: 'portfolio-005', label: '05', title: 'Polish Profesional', query: 'Wide panoramic before after car paint correction, oxidized to glossy finish comparison, professional polish results, ultra-wide composition, dramatic side-by-side transformation, dark atmospheric background, premium automotive detailing' },
            { seq: 'portfolio-006', label: '06', title: 'Protecție Vopsea', query: 'Wide panoramic car protection coating application before after, unprotected to protected paint comparison, water beading effect, ultra-wide composition, professional paint protection results, dark background, premium coating service' },
          ].map((item, i) => (
            <div key={i} className={`reveal ${i === 1 ? 'delay-200' : ''} overflow-hidden group cursor-pointer`} style={{ height: 'clamp(180px, 25vw, 280px)' }}>
              <div className="relative w-full h-full">
                <img
                  src={`/images/--item-seq-.webp
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase">Before / After</span>
                  <p className="text-white font-serif text-base sm:text-lg font-bold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>{item.title}</p>
                </div>
                <div className="absolute top-4 sm:top-5 left-4 sm:left-5 border border-white/20 px-2 py-1">
                  <span className="text-white/60 text-[9px] tracking-[0.25em] uppercase">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-4 border border-red-600/60 hover:border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold text-sm uppercase tracking-[0.2em] px-10 sm:px-16 py-5 transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            <span>Vreau și eu acest rezultat</span>
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
