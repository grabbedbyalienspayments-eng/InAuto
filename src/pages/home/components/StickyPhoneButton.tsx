
export default function StickyPhoneButton() {
  return (
    <a
      href="tel:0723462886"
      className="fixed bottom-8 right-8 group z-50 cursor-pointer"
      aria-label="Sună acum"
    >
      <div className="relative w-16 h-16 flex items-center justify-center bg-red-600 hover:bg-red-700 transition-colors duration-300 shadow-2xl shadow-red-900/40"
        style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}
      >
        <i className="ri-phone-fill text-white text-2xl w-6 h-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"></i>
      </div>
      {/* Pulse ring */}
      <div className="absolute inset-0 bg-red-600/20 animate-ping rounded-none pointer-events-none"
        style={{ clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)' }}
      ></div>
    </a>
  );
}
