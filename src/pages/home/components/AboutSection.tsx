
export default function AboutSection() {
  return (
    <section className="bg-zinc-950 py-20 sm:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">

          {/* Image Column */}
          <div className="lg:col-span-5 reveal-left">
            <div className="relative w-full" style={{ height: 'clamp(320px, 50vw, 680px)' }}>
              <img
                src="/images/about-001.webp"
                alt="Detailing Profesional"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-red-600"></div>
              <div className="absolute bottom-6 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8">
                <div className="border border-white/10 bg-black/60 backdrop-blur-sm px-4 sm:px-6 py-3 sm:py-4">
                  <p className="text-white/50 text-[10px] tracking-[0.3em] uppercase mb-1">Produse certificate</p>
                  <p className="text-white text-xs sm:text-sm font-medium tracking-wider">3M · Menzerna · Sonax · Collinite</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 lg:pl-20 py-10 sm:py-12 lg:py-0 flex flex-col justify-center">
            <div className="reveal flex items-center gap-4 mb-8 sm:mb-10">
              <div className="w-12 h-px bg-red-600"></div>
              <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">Despre noi</span>
            </div>

            <h2 className="reveal font-serif text-white leading-tight mb-8 sm:mb-10" style={{ fontSize: 'clamp(2rem, 5vw, 5rem)', fontWeight: 700 }}>
              Profesionalism<br />
              <em style={{ fontStyle: 'italic' }}>fără compromisuri.</em>
            </h2>

            <div className="space-y-5 text-gray-400 leading-relaxed mb-10 sm:mb-14 text-sm sm:text-base">
              <p className="reveal delay-100">
                Oferim servicii profesionale de detailing auto: polish, curățare tapițerii, protecție vopsea și întreținere completă pentru mașini personale sau flote.
              </p>
              <p className="reveal delay-200">
                Ne ocupăm de mașină în detaliu, astfel încât să arate impecabil și să fie protejată pe termen lung.
              </p>
              <p className="reveal delay-300 text-white/70 italic border-l-2 border-red-600/40 pl-5">
                Nu lucrăm superficial. Explicăm clar starea reală a vopselei și ce rezultat poate fi obținut. Fără promisiuni nerealiste.
              </p>
            </div>

            {/* Trust Elements */}
            <div className="reveal delay-200 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5">
              {[
                { title: 'Produse profesionale', sub: '3M, Menzerna, Sonax, Collinite' },
                { title: 'Respectăm programările', sub: 'Timp estimat corect și onest' },
                { title: 'Servicii personalizate', sub: 'Nu pachete standard forțate' },
                { title: 'Experiență cu flote', sub: 'Inclusiv autoutilitare' },
              ].map((item, i) => (
                <div key={i} className="bg-zinc-950 p-5 sm:p-6 group hover:bg-zinc-900 transition-colors duration-300 cursor-default">
                  <div className="w-4 h-px bg-red-600 mb-3 group-hover:w-8 transition-all duration-300"></div>
                  <h3 className="text-white font-semibold text-sm mb-1 tracking-wide">{item.title}</h3>
                  <p className="text-gray-500 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
