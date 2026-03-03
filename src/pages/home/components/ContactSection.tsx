
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    gdpr: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.gdpr) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      const formBody = new URLSearchParams({
        name: formData.name,
        phone: formData.phone,
        message: formData.message
      }).toString();
      const response = await fetch('https://readdy.ai/api/form/d6jjnfngl4s4nd8dm04g', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody
      });
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', phone: '', message: '', gdpr: false });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <section id="contact" className="bg-zinc-950 py-20 sm:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="reveal flex items-center gap-4 mb-8">
          <div className="w-12 h-px bg-red-600"></div>
          <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">Contact</span>
        </div>
        <h2 className="reveal font-serif text-white mb-12 sm:mb-20" style={{ fontSize: 'clamp(2.2rem, 5vw, 5rem)', fontWeight: 700, lineHeight: 1.05 }}>
          Programează<br />
          <em style={{ fontStyle: 'italic' }}>acum.</em>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16 items-start">

          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8 sm:space-y-12">

            {/* Phone */}
            <div className="reveal">
              <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-4">Telefon</p>
              <a href="tel:0723462886" className="group flex items-center gap-3 sm:gap-4 mb-3 cursor-pointer">
                <div className="w-8 h-8 flex items-center justify-center border border-red-600/30 group-hover:border-red-600 group-hover:bg-red-600/10 transition-all duration-300 flex-shrink-0">
                  <i className="ri-phone-line text-red-600 text-sm"></i>
                </div>
                <span className="font-serif text-red-600 text-2xl sm:text-3xl font-bold group-hover:text-red-500 transition-colors duration-300 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                  0723 462 886
                </span>
              </a>
              <a href="tel:0774047966" className="group flex items-center gap-3 sm:gap-4 cursor-pointer">
                <div className="w-8 h-8 flex items-center justify-center border border-red-600/30 group-hover:border-red-600 group-hover:bg-red-600/10 transition-all duration-300 flex-shrink-0">
                  <i className="ri-phone-line text-red-600 text-sm"></i>
                </div>
                <span className="font-serif text-red-600 text-2xl sm:text-3xl font-bold group-hover:text-red-500 transition-colors duration-300 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                  0774 047 966
                </span>
              </a>
            </div>

            {/* Email */}
            <div className="reveal delay-100">
              <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-4">Email</p>
              <a href="mailto:contact@inauto.ro" className="group flex items-center gap-3 sm:gap-4 cursor-pointer">
                <div className="w-8 h-8 flex items-center justify-center border border-zinc-700 group-hover:border-red-600/50 transition-all duration-300 flex-shrink-0">
                  <i className="ri-mail-line text-zinc-400 group-hover:text-red-600 text-sm transition-colors duration-300"></i>
                </div>
                <span className="text-white text-sm sm:text-base group-hover:text-red-500 transition-colors duration-300 break-all">
                  contact@inauto.ro
                </span>
              </a>
            </div>

            {/* Address */}
            <div className="reveal delay-200">
              <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-4">Adresă</p>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-8 h-8 flex items-center justify-center border border-zinc-700 flex-shrink-0 mt-0.5">
                  <i className="ri-map-pin-line text-zinc-400 text-sm"></i>
                </div>
                <p className="text-white text-sm sm:text-base leading-relaxed">
                  Calea Vitan, Sector 3, București
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="reveal delay-300">
              <a
                href="https://wa.me/40723462886"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 sm:gap-4 bg-red-600 text-white font-bold text-sm uppercase tracking-[0.15em] px-8 sm:px-10 py-4 overflow-hidden whitespace-nowrap cursor-pointer transition-all duration-300 w-full sm:w-auto justify-center sm:justify-start"
                style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 100%, 12px 100%)' }}
              >
                <i className="ri-whatsapp-line text-xl w-5 h-5 flex items-center justify-center relative z-10"></i>
                <span className="relative z-10">Trimite mesaj WhatsApp</span>
                <div className="absolute inset-0 bg-red-700 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300"></div>
              </a>
            </div>

            {/* Google Map */}
            <div className="reveal delay-200 overflow-hidden" style={{ height: '220px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2850.5!2d26.1025!3d44.4268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI1JzM2LjUiTiAyNsKwMDYnMDkuMCJF!5e0!3m2!1sen!2sro!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Locația InAuto"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 reveal-right">
            <form
              onSubmit={handleSubmit}
              className="border border-zinc-800 p-6 sm:p-10 lg:p-12"
              data-readdy-form
              id="contact_form"
            >
              <p className="text-zinc-600 text-[10px] tracking-[0.35em] uppercase mb-8 sm:mb-10">Formular de contact</p>

              <div className="space-y-5 sm:space-y-6">
                <div className="relative group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nume"
                    required
                    className="w-full bg-transparent border-b border-zinc-700 focus:border-red-600 text-white text-sm sm:text-base px-0 py-3 sm:py-4 outline-none transition-colors duration-300 placeholder-zinc-600"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-red-600 group-focus-within:w-full transition-all duration-500"></div>
                </div>

                <div className="relative group">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Telefon"
                    required
                    className="w-full bg-transparent border-b border-zinc-700 focus:border-red-600 text-white text-sm sm:text-base px-0 py-3 sm:py-4 outline-none transition-colors duration-300 placeholder-zinc-600"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-red-600 group-focus-within:w-full transition-all duration-500"></div>
                </div>

                <div className="relative group">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Mesaj"
                    rows={5}
                    maxLength={500}
                    required
                    className="w-full bg-transparent border-b border-zinc-700 focus:border-red-600 text-white text-sm sm:text-base px-0 py-3 sm:py-4 outline-none transition-colors duration-300 resize-none placeholder-zinc-600"
                  ></textarea>
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-red-600 group-focus-within:w-full transition-all duration-500"></div>
                  <p className="text-zinc-700 text-xs mt-2 text-right">{formData.message.length}/500</p>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 pt-2">
                  <div className="relative flex-shrink-0 mt-0.5">
                    <input
                      type="checkbox"
                      name="gdpr"
                      id="gdpr"
                      checked={formData.gdpr}
                      onChange={handleChange}
                      required
                      className="sr-only"
                    />
                    <label
                      htmlFor="gdpr"
                      className="flex items-center justify-center w-5 h-5 border border-zinc-600 cursor-pointer transition-all duration-300"
                      style={{ background: formData.gdpr ? '#DC0000' : 'transparent', borderColor: formData.gdpr ? '#DC0000' : undefined }}
                    >
                      {formData.gdpr && <i className="ri-check-line text-white text-xs w-3 h-3 flex items-center justify-center"></i>}
                    </label>
                  </div>
                  <label htmlFor="gdpr" className="text-zinc-500 text-xs leading-relaxed cursor-pointer hover:text-zinc-400 transition-colors duration-300">
                    Sunt de acord cu prelucrarea datelor mele pentru a fi contactat în legătură cu solicitarea mea.
                  </label>
                </div>

                <div className="pt-3 sm:pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full overflow-hidden bg-red-600 disabled:bg-red-800 text-white font-bold text-sm uppercase tracking-[0.2em] py-4 sm:py-5 transition-all duration-300 whitespace-nowrap cursor-pointer"
                  >
                    <span className="relative z-10">
                      {isSubmitting ? 'Se trimite...' : 'Trimite mesaj'}
                    </span>
                    <div className="absolute inset-0 bg-red-700 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300"></div>
                  </button>
                </div>

                {submitStatus === 'success' && (
                  <div className="flex items-center gap-3 border border-green-800/50 bg-green-900/10 px-4 sm:px-5 py-3 sm:py-4">
                    <i className="ri-check-line text-green-500 w-4 h-4 flex items-center justify-center flex-shrink-0"></i>
                    <p className="text-green-500 text-sm">Mesajul a fost trimis cu succes!</p>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="flex items-center gap-3 border border-red-800/50 bg-red-900/10 px-4 sm:px-5 py-3 sm:py-4">
                    <i className="ri-error-warning-line text-red-500 w-4 h-4 flex items-center justify-center flex-shrink-0"></i>
                    <p className="text-red-500 text-sm">A apărut o eroare. Te rugăm să încerci din nou.</p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
