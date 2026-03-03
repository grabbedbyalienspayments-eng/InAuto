
import { useState, useEffect } from 'react';

interface LegalModalProps {
  type: 'confidentialitate' | 'termeni' | null;
  onClose: () => void;
}

export default function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (type) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [type]);

  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
      <div
        className="relative bg-zinc-950 border border-zinc-800 rounded-lg max-w-3xl w-full max-h-[85vh] overflow-y-auto z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-zinc-950 border-b border-zinc-800 px-8 py-5 flex items-center justify-between">
          <h2 className="text-white font-bold text-xl tracking-wide">
            {type === 'confidentialitate' ? 'Politica de Confidențialitate' : 'Termeni și Condiții'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer w-8 h-8 flex items-center justify-center"
            aria-label="Închide"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>

        {/* Content */}
        <div className="px-8 py-8 text-gray-300 text-sm leading-relaxed space-y-6">
          {type === 'confidentialitate' ? (
            <>
              <p className="text-gray-400 text-xs uppercase tracking-widest">Ultima actualizare: {new Date().getFullYear()}</p>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">1. Date colectate</h3>
                <p>
                  Colectăm exclusiv datele pe care le transmiți voluntar prin formularul de contact de pe acest site: <strong className="text-white">nume, număr de telefon, adresă de email și mesaj</strong>. Nu colectăm date automat, nu folosim cookie-uri de marketing sau analiză și nu urmărim comportamentul vizitatorilor.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">2. Scopul utilizării datelor</h3>
                <p>
                  Datele transmise sunt folosite <strong className="text-white">exclusiv pentru a te contacta</strong> în legătură cu solicitarea ta privind serviciile de detailing auto. Nu utilizăm datele în scopuri comerciale, de marketing sau profilare.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">3. Partajarea datelor</h3>
                <p>
                  <strong className="text-white">Nu vindem, nu închiriem și nu distribuim</strong> datele tale personale către terți, parteneri sau alte entități. Datele rămân strict în cadrul activității InAuto.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">4. Dreptul la ștergere</h3>
                <p>
                  Poți solicita ștergerea datelor tale în orice moment, trimițând un email la{' '}
                  <a href="mailto:contact@inauto.ro" className="text-red-500 hover:text-red-400 transition-colors">
                    contact@inauto.ro
                  </a>
                  . Solicitarea va fi procesată în cel mai scurt timp posibil.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">5. Sisteme de tracking și analiză</h3>
                <p>
                  Acest site <strong className="text-white">nu utilizează</strong> Google Analytics, Meta Pixel, sisteme de remarketing, tracking de comportament sau orice altă formă de monitorizare a vizitatorilor.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">6. Cookie-uri</h3>
                <p>
                  Acest site folosește <strong className="text-white">doar cookie-uri tehnice</strong> necesare funcționării corecte a paginii. Nu folosim cookie-uri de marketing, analiză sau preferințe de utilizator.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">7. Contact GDPR</h3>
                <p>
                  Pentru orice întrebare legată de datele tale personale, ne poți contacta la:{' '}
                  <a href="mailto:contact@inauto.ro" className="text-red-500 hover:text-red-400 transition-colors">
                    contact@inauto.ro
                  </a>
                </p>
              </section>
            </>
          ) : (
            <>
              <p className="text-gray-400 text-xs uppercase tracking-widest">Ultima actualizare: {new Date().getFullYear()}</p>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">1. Caracter informativ</h3>
                <p>
                  Informațiile prezentate pe acest site au <strong className="text-white">rol exclusiv informativ</strong>. Descrierile serviciilor, rezultatele prezentate și orice alte conținuturi nu constituie o ofertă contractuală fermă.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">2. Prețuri orientative</h3>
                <p>
                  Prețurile afișate pe site sunt <strong className="text-white">orientative</strong> și pot varia în funcție de starea reală a vehiculului, dimensiunea acestuia și complexitatea lucrării. Prețul final se stabilește după evaluarea mașinii, înainte de începerea oricărei lucrări.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">3. Confirmarea programărilor</h3>
                <p>
                  Programările transmise prin formularul de contact sau prin WhatsApp sunt <strong className="text-white">confirmate telefonic</strong> de către echipa InAuto. O programare nu este considerată confirmată până la contactul telefonic direct.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">4. Dreptul de refuz</h3>
                <p>
                  InAuto <strong className="text-white">își rezervă dreptul de a refuza</strong> executarea unor lucrări care, în opinia specialiștilor noștri, ar putea afecta integritatea vopselei, a lacului sau a altor componente ale vehiculului. Decizia este luată în interesul clientului și al vehiculului.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">5. Răspundere</h3>
                <p>
                  InAuto nu poate fi ținut responsabil pentru diferențe de rezultat cauzate de starea anterioară a vehiculului, intervenții anterioare necorespunzătoare sau factori externi necontrolabili. Evaluarea inițială transparentă este parte din procesul nostru standard.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">6. Proprietate intelectuală</h3>
                <p>
                  Toate conținuturile acestui site (texte, imagini, design) sunt proprietatea InAuto sau sunt utilizate cu drept de utilizare. Reproducerea fără acordul scris al InAuto este interzisă.
                </p>
              </section>

              <section>
                <h3 className="text-white font-semibold text-base mb-3">7. Contact</h3>
                <p>
                  Pentru orice nelămurire legată de acești termeni, ne poți contacta la:{' '}
                  <a href="mailto:contact@inauto.ro" className="text-red-500 hover:text-red-400 transition-colors">
                    contact@inauto.ro
                  </a>
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-zinc-950 border-t border-zinc-800 px-8 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-8 py-3 rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            Închide
          </button>
        </div>
      </div>
    </div>
  );
}
