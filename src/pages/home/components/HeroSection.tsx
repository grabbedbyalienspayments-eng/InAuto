import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (lineRef.current) {
        lineRef.current.style.width = '100%';
      }
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '120vh' }}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/cfdc7e59b71f.webp"
          alt="Detailing Auto Profesional"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20"></div>
      </div>

      {/* Logo */}
      <div className="absolute top-6 left-5 sm:left-10 z-20">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer bg-transparent border-none outline-none opacity-90 hover:opacity-100 transition-opacity duration-300"
          aria-label="Înapoi la început"
        >
          <img
            src="/images/f3e77a1de049.webp"
            alt="InAuto Logo"
            className="h-10 sm:h-14 w-auto"
          />
        </button>
      </div>

      {/* Navigation Menu - Desktop */}
      <nav className="absolute top-6 right-10 z-20 hidden lg:block">
        <ul className="flex items-center gap-8">
          {['Servicii', 'Portofoliu', 'Prețuri', 'Contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item === 'Prețuri' ? 'pricing' : item === 'Servicii' ? 'services' : item === 'Portofoliu' ? 'portfolio' : 'contact'}`}
                className="text-white/80 hover:text-white text-sm uppercase tracking-[0.15em] transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Navigation Menu - Mobile Burger */}
      <div className="absolute top-5 right-5 z-30 lg:hidden">
        <button
          onClick={() => {
            const menu = document.getElementById('mobile-menu');
            if (menu) menu.classList.toggle('hidden');
          }}
          className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          aria-label="Meniu"
        >
          <span className="w-6 h-0.5 bg-white block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
        </button>
        <div id="mobile-menu" className="hidden absolute top-12 right-0 bg-black/95 border border-white/10 min-w-[180px]">
          <ul className="flex flex-col">
            {[
              { label: 'Servicii', href: '#services' },
              { label: 'Portofoliu', href: '#portfolio' },
              { label: 'Prețuri', href: '#pricing' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => {
                    const menu = document.getElementById('mobile-menu');
                    if (menu) menu.classList.add('hidden');
                  }}
                  className="block px-6 py-4 text-white/80 hover:text-white hover:bg-white/5 text-sm uppercase tracking-[0.15em] transition-colors duration-300 cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Decorative vertical line left - desktop only */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-24 bg-white/20"></div>
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase rotate-90 whitespace-nowrap my-6">Detailing Auto</span>
        <div className="w-px h-24 bg-white/20"></div>
      </div>

      {/* Content */}
      <div
        className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 w-full"
        style={{ paddingTop: '240px', paddingBottom: '180px' }}
      >
        {/* Eyebrow */}
        <div
          className="flex items-center gap-3 mb-6 sm:mb-8"
          style={{ animation: 'fadeInDown 0.8s 0.3s forwards', opacity: 0 }}
        >
          <div className="w-6 sm:w-8 h-px bg-red-600"></div>
          <span className="text-red-600 text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em] uppercase font-medium text-center">
            București · Sector 3 · Ilfov
          </span>
          <div className="w-6 sm:w-8 h-px bg-red-600"></div>
        </div>

        {/* Main Headline */}
        <h1
          className="font-serif text-center leading-[0.9] mb-5 sm:mb-6 text-white px-2"
          style={{
            fontSize: 'clamp(2.6rem, 9vw, 8.5rem)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            opacity: 0,
            animation: 'fadeInUp 1s 0.5s forwards',
          }}
        >
          Mașina ta,<br />
          <em style={{ fontStyle: 'italic', fontFamily: 'Playfair Display, serif' }}>la standard</em>
          <br />de showroom.
        </h1>

        {/* Animated underline */}
        <div className="mb-8 sm:mb-10 w-full flex justify-center">
          <div
            ref={lineRef}
            className="h-px bg-red-600/60 transition-all duration-[1200ms] ease-out"
            style={{ width: '0%', maxWidth: '320px' }}
          ></div>
        </div>

        {/* Subheadline */}
        <p
          className="text-sm sm:text-base md:text-lg text-gray-300 text-center max-w-xl mb-10 sm:mb-14 font-light leading-relaxed tracking-wide px-4 py-3 rounded-md"
          style={{
            opacity: 0,
            animation: 'fadeInUp 1s 0.8s forwards',
            background: 'rgba(0,0,0,0.45)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
          }}
        >
          Detailing auto profesional în București. Rezultate vizibile, protecție reală, fără promisiuni exagerate.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto px-4 sm:px-0"
          style={{ opacity: 0, animation: 'fadeInUp 1s 1s forwards' }}
        >
          <a
            href="tel:0723462886"
            className="group relative overflow-hidden bg-red-600 text-white font-bold text-sm uppercase tracking-[0.15em] px-10 sm:px-14 py-4 transition-all duration-300 whitespace-nowrap cursor-pointer w-full sm:w-auto text-center"
            style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 100%, 12px 100%)' }}
          >
            <span className="relative z-10">SUNĂ ACUM</span>
            <div className="absolute inset-0 bg-red-700 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300"></div>
          </a>
          <a
            href="https://wa.me/40723462886"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-white/50 hover:border-white text-white font-medium text-sm uppercase tracking-[0.15em] px-10 sm:px-14 py-4 transition-all duration-300 whitespace-nowrap cursor-pointer hover:bg-white/5 w-full sm:w-auto text-center"
          >
            Trimite mesaj pe WhatsApp
          </a>
        </div>

        {/* Sub info */}
        <p
          className="text-[10px] sm:text-xs text-white/40 tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-8 sm:mb-10 text-center px-4"
          style={{ opacity: 0, animation: 'fadeInUp 1s 1.1s forwards' }}
        >
          Programări rapide · Servicii la locație sau la domiciliu
        </p>

        {/* Phone Numbers */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
          style={{ opacity: 0, animation: 'fadeInUp 1s 1.2s forwards' }}
        >
          <a href="tel:0723462886" className="group flex items-center gap-3 cursor-pointer">
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-red-600/50 group-hover:border-red-600 transition-colors duration-300 flex-shrink-0">
              <i className="ri-phone-line text-red-600 text-sm"></i>
            </div>
            <span className="text-xl sm:text-2xl font-bold text-white group-hover:text-red-500 transition-colors duration-300 tracking-wider">
              0723 462 886
            </span>
          </a>
          <div className="w-px h-5 bg-white/20 hidden sm:block"></div>
          <a href="tel:0774047966" className="group flex items-center gap-3 cursor-pointer">
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-red-600/50 group-hover:border-red-600 transition-colors duration-300 flex-shrink-0">
              <i className="ri-phone-line text-red-600 text-sm"></i>
            </div>
            <span className="text-xl sm:text-2xl font-bold text-white group-hover:text-red-500 transition-colors duration-300 tracking-wider">
              0774 047 966
            </span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
