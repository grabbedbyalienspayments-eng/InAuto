
interface FooterProps {
  onOpenLegal: (type: 'confidentialitate' | 'termeni') => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: '#0a0a0a' }} className="border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">

        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 items-start mb-12 sm:mb-16">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3
              className="font-serif text-white text-2xl sm:text-3xl font-bold mb-3 tracking-wide"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              InAuto
            </h3>
            <div className="w-8 h-px bg-red-600 mb-5"></div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Detailing auto profesional în București și Ilfov.<br />
              Calea Vitan, Sector 3.
            </p>
          </div>

          {/* Links */}
          <div className="lg:col-span-4 lg:col-start-6">
            <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-5 sm:mb-6">Navigare</p>
            <div className="space-y-3">
              {[
                { label: 'Despre noi', href: '#despre' },
                { label: 'Servicii', href: '#servicii' },
                { label: 'Portofoliu', href: '#portofoliu' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-zinc-400 hover:text-white text-sm transition-colors duration-300 cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social + Legal */}
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-5 sm:mb-6">Social</p>
            <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10">
              <a
                href="https://www.facebook.com/inauto"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-9 h-9 flex items-center justify-center border border-zinc-800 hover:border-red-600 text-zinc-400 hover:text-red-600 transition-all duration-300 cursor-pointer"
                aria-label="Facebook InAuto"
              >
                <i className="ri-facebook-fill text-sm"></i>
              </a>
              <a
                href="https://maps.google.com/?q=InAuto+Detailing+București"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-9 h-9 flex items-center justify-center border border-zinc-800 hover:border-red-600 text-zinc-400 hover:text-red-600 transition-all duration-300 cursor-pointer"
                aria-label="Google Maps InAuto"
              >
                <i className="ri-map-pin-line text-sm"></i>
              </a>
              <a
                href="https://wa.me/40723462886"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-zinc-800 hover:border-red-600 text-zinc-400 hover:text-red-600 transition-all duration-300 cursor-pointer"
                aria-label="WhatsApp InAuto"
              >
                <i className="ri-whatsapp-line text-sm"></i>
              </a>
            </div>

            <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-4">Legal</p>
            <div className="space-y-2">
              <button
                onClick={() => onOpenLegal('confidentialitate')}
                className="block text-zinc-400 hover:text-white text-sm transition-colors duration-300 cursor-pointer bg-transparent border-none outline-none text-left whitespace-nowrap"
              >
                Politica de Confidențialitate
              </button>
              <button
                onClick={() => onOpenLegal('termeni')}
                className="block text-zinc-400 hover:text-white text-sm transition-colors duration-300 cursor-pointer bg-transparent border-none outline-none text-left whitespace-nowrap"
              >
                Termeni și Condiții
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-zinc-900 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-zinc-600 text-xs text-center sm:text-left">
            © {currentYear} InAuto – Detailing Auto Profesional
          </p>
          <p className="text-zinc-700 text-xs">
            Website creat de{' '}
            <a
              href="https://websiteon.ro/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="hover:text-zinc-400 transition-colors duration-300 cursor-pointer"
            >
              WebsiteON
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
