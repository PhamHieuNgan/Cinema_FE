import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#131313] dark:bg-neutral-950/80 backdrop-blur-xl shadow-2xl shadow-black/50">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-12">
          <h1 className="text-2xl font-black italic text-[#E50914] tracking-tighter font-headline">CINE PREMIÈRE</h1>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-[#E50914] font-bold border-b-2 border-[#E50914] pb-1 font-headline tracking-tighter" href="#">Phim</a>
            <a className="text-neutral-400 hover:text-white transition-colors font-headline tracking-tighter hover:scale-105 duration-300" href="#">Rạp</a>
            <a className="text-neutral-400 hover:text-white transition-colors font-headline tracking-tighter hover:scale-105 duration-300" href="#">Ưu Đãi</a>
            <a className="text-neutral-400 hover:text-white transition-colors font-headline tracking-tighter hover:scale-105 duration-300" href="#">Thành Viên</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-surface-container-high rounded-full px-4 py-2 gap-2 border border-white/5">
            <span className="material-symbols-outlined text-secondary opacity-70">search</span>
            <input className="bg-transparent border-none focus:outline-none text-sm w-64 placeholder:text-neutral-500" placeholder="Tìm tên phim, diễn viên..." type="text" />
          </div>
          <div className="flex items-center gap-4 text-on-surface">
            <button className="hover:scale-105 transition-transform duration-300">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
            </button>
            <button className="hover:scale-105 transition-transform duration-300">
              <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
