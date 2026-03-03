
export default function PricingSection() {
  return (
    <section id="pricing" className="bg-zinc-950 py-20 sm:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal flex items-center gap-4 mb-8">
          <div className="w-12 h-px bg-red-600"></div>
          <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">Prețuri</span>
        </div>
        <h2 className="reveal font-serif text-white mb-12 sm:mb-20" style={{ fontSize: 'clamp(2.2rem, 5vw, 5rem)', fontWeight: 700, lineHeight: 1.05 }}>
          Prețuri clare.<br />
          <em style={{ fontStyle: 'italic' }}>Fără costuri ascunse.</em>
        </h2>

        {/* Pricing List */}
        <div className="max-w-4xl space-y-6 sm:space-y-8 mb-12 sm:mb-16">
          {[
            { title: 'Polish profesional', sub: 'Corectarea zgârieturilor fine și redarea luciului vopselei', price: 'de la 400 lei' },
            { title: 'Curățare tapițerie', sub: 'Eliminare pete, murdărie și mirosuri neplăcute', price: 'de la 250 lei' },
            { title: 'Detailing complet', sub: 'Interior + exterior, pentru mașini personale sau pregătire pentru vânzare', price: 'de la 600 lei' },
            { title: 'Recondiționare faruri', sub: 'Îndepărtare matuire, îmbunătățire vizibilitate pe timp de noapte', price: 'de la 200 lei' },
          ].map((item, i) => (
            <div key={i} className={`reveal${i > 0 ? ` delay-${i}00` : ''} flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-800 pb-5 sm:pb-6 gap-3 sm:gap-6`}>
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-xl sm:text-2xl font-serif mb-1 sm:mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{item.title}</h3>
                <p className="text-zinc-500 text-xs sm:text-sm">{item.sub}</p>
              </div>
              <span className="text-red-600 text-2xl sm:text-3xl font-bold whitespace-nowrap flex-shrink-0">{item.price}</span>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="reveal delay-400 max-w-4xl">
          <div className="border-l-2 border-red-600 pl-6 sm:pl-8 py-2">
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Prețul final depinde de starea reală a mașinii și dimensiune. Oferim evaluare clară înainte de începerea lucrării.
            </p>
          </div>
        </div>

        {/* Full Price List CTA */}
        <div className="reveal delay-500 max-w-4xl mt-12 sm:mt-20 text-center">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 bg-red-600 text-white font-bold text-sm uppercase tracking-[0.15em] px-8 sm:px-12 py-5 overflow-hidden whitespace-nowrap cursor-pointer transition-all duration-300"
            style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 100%, 12px 100%)' }}
          >
            <span className="relative z-10">Vezi lista completă de prețuri și servicii</span>
            <div className="absolute inset-0 bg-red-700 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300"></div>
          </a>
        </div>

        {/* CTA Phone */}
        <div className="reveal delay-600 text-center mt-8 sm:mt-20">
          <a
            href="tel:0723462886"
            className="group relative inline-flex items-center gap-3 bg-transparent border border-red-600 text-red-600 hover:text-white font-bold text-sm uppercase tracking-[0.15em] px-8 sm:px-12 py-5 overflow-hidden whitespace-nowrap cursor-pointer transition-all duration-300"
          >
            <i className="ri-phone-line text-lg w-5 h-5 flex items-center justify-center relative z-10"></i>
            <span className="relative z-10">Sună pentru estimare rapidă</span>
            <div className="absolute inset-0 bg-red-600 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>
        </div>
      </div>
    </section>
  );
}
