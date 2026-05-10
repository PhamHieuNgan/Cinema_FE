import React from 'react';

const BottomNav = () => {
  return (
    <>
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#1C1B1B]/90 backdrop-blur-2xl rounded-t-3xl border-t border-white/5 shadow-[0_-10px_40px_rgba(0,0,0,0.6)] flex justify-around items-center px-4 pb-6 pt-3">
        <a className="flex flex-col items-center justify-center text-[#E50914] drop-shadow-[0_0_8px_rgba(229,9,20,0.4)] transition-all" href="#">
          <span className="material-symbols-outlined" data-icon="movie" style={{ fontVariationSettings: "'FILL' 1" }}>movie</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Khám Phá</span>
        </a>
        <a className="flex flex-col items-center justify-center text-neutral-500 hover:text-white transition-all" href="#">
          <span className="material-symbols-outlined" data-icon="confirmation_number">confirmation_number</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Đặt Vé</span>
        </a>
        <a className="flex flex-col items-center justify-center text-neutral-500 hover:text-white transition-all" href="#">
          <span className="material-symbols-outlined" data-icon="receipt_long">receipt_long</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Vé Của Tôi</span>
        </a>
        <a className="flex flex-col items-center justify-center text-neutral-500 hover:text-white transition-all" href="#">
          <span className="material-symbols-outlined" data-icon="person">person</span>
          <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">Cá Nhân</span>
        </a>
      </nav>
      {/* Floating Action Button */}
      <div className="fixed bottom-28 right-6 md:bottom-10 md:right-10 z-40 md:hidden">
        <button className="bg-[#E50914] text-white p-4 rounded-full shadow-2xl shadow-[#E50914]/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
          <span className="material-symbols-outlined">search</span>
        </button>
      </div>
    </>
  );
};

export default BottomNav;
