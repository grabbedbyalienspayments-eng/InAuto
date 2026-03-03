
import { useState } from 'react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Cât durează un detailing complet?',
      answer: 'Un detailing complet durează între 4-8 ore, în funcție de starea mașinii și dimensiunea acesteia. Oferim o estimare precisă după evaluarea inițială.'
    },
    {
      question: 'Pot veni fără programare?',
      answer: 'Recomandăm programare în avans pentru a ne asigura că avem timpul necesar pentru mașina ta. Totuși, poți suna pentru a verifica disponibilitatea imediată.'
    },
    {
      question: 'Cât rezistă protecția aplicată?',
      answer: 'Protecția vopselei rezistă între 3-6 luni, în funcție de condițiile de utilizare și întreținere. Oferim recomandări pentru menținerea protecției pe termen lung.'
    },
    {
      question: 'Oferiți servicii la domiciliu?',
      answer: 'Da, oferim servicii mobile în București și Ilfov. Venim la locația ta cu echipamentul profesional necesar pentru majoritatea serviciilor.'
    },
    {
      question: 'Lucrați și cu flote auto?',
      answer: 'Da, avem experiență cu flote auto și autoutilitare. Oferim programe de întreținere recurentă și prețuri speciale pentru flote.'
    }
  ];

  return (
    <section className="bg-black py-20 sm:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 sm:mb-20 items-end">
          <div className="lg:col-span-8">
            <div className="reveal flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-red-600"></div>
              <span className="text-red-600 text-[10px] tracking-[0.35em] uppercase">FAQ</span>
            </div>
            <h2 className="reveal font-serif text-white" style={{ fontSize: 'clamp(2rem, 5vw, 5rem)', fontWeight: 700, lineHeight: 1.05 }}>
              Întrebări<br />
              <em style={{ fontStyle: 'italic' }}>frecvente</em>
            </h2>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="reveal border-b border-zinc-900"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-6 sm:py-8 flex justify-between items-center text-left group cursor-pointer"
              >
                <div className="flex items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
                  <span
                    className="font-serif text-red-600/20 text-sm font-bold select-none flex-shrink-0 transition-colors duration-300 group-hover:text-red-600/50"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-white text-base sm:text-lg font-medium tracking-wide group-hover:text-white/90 transition-colors duration-300">
                    {faq.question}
                  </span>
                </div>
                <div
                  className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border transition-all duration-300 ${
                    openIndex === index
                      ? 'border-red-600 bg-red-600/10 rotate-45'
                      : 'border-zinc-700 group-hover:border-red-600/50'
                  }`}
                >
                  <i className="ri-add-line text-red-600 text-base w-4 h-4 flex items-center justify-center"></i>
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-64 pb-6 sm:pb-8' : 'max-h-0'
                }`}
              >
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed pl-10 sm:pl-14">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
