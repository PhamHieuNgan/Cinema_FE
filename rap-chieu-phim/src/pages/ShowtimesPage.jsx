import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const ShowtimesPage = () => {
  const dates = [
    { date: '10', day: 'Hôm nay', active: true },
    { date: '11', day: 'Thứ 3', active: false },
    { date: '12', day: 'Thứ 4', active: false },
    { date: '13', day: 'Thứ 5', active: false },
    { date: '14', day: 'Thứ 6', active: false },
    { date: '15', day: 'Thứ 7', active: false },
    { date: '16', day: 'CN', active: false },
  ];

  const cinemas = [
    {
      name: 'Cine Première',
      address: 'Tầng 5, Vincom Đồng Khởi, Quận 1, TP.HCM',
      movies: [
        {
          title: 'DUNE: HÀNH TINH CÁT',
          tag: 'T18',
          tagClass: 'bg-[#E50914]',
          times: ['09:30', '12:00', '14:45', '18:15', '20:30', '22:45']
        },
        {
          title: 'LẬT MẶT 7',
          tag: 'C13',
          tagClass: 'bg-primary-container',
          times: ['10:00', '13:15', '16:00', '19:45']
        },
        {
          title: 'BÓNG ĐÈ',
          tag: 'T18',
          tagClass: 'bg-surface-container-highest',
          times: ['21:00', '23:15']
        }
      ]
    }
  ];

  return (
    <>
      <Header />
      <main className="pt-28 pb-24 min-h-screen bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-10">
            <h2 className="font-headline text-4xl font-bold tracking-tight mb-2 text-on-surface">LỊCH CHIẾU PHIM</h2>
            <p className="text-secondary opacity-70">Chọn ngày để xem lịch chiếu chi tiết</p>
          </div>

          {/* Date Selector */}
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-6 mb-8 border-b border-white/5">
            {dates.map((d, index) => (
              <button 
                key={index} 
                className={`flex flex-col items-center justify-center min-w-[80px] py-3 rounded-xl transition-all ${
                  d.active 
                    ? 'bg-[#E50914] text-white shadow-lg shadow-red-900/30' 
                    : 'bg-surface-container-low text-secondary hover:bg-surface-container-high border border-white/5'
                }`}
              >
                <span className="text-xs font-bold uppercase mb-1">{d.day}</span>
                <span className="text-2xl font-black">{d.date}</span>
              </button>
            ))}
          </div>

          {/* Showtimes List */}
          <div className="space-y-12">
            {cinemas.map((cinema, cIdx) => (
              <div key={cIdx} className="bg-surface-container-low rounded-2xl border border-white/5 overflow-hidden">

                {/* Movies & Times */}
                <div className="p-6 divide-y divide-white/5">
                  {cinema.movies.map((movie, mIdx) => (
                    <div key={mIdx} className="py-6 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`px-2 py-0.5 text-[10px] font-black rounded ${movie.tagClass} text-white`}>
                          {movie.tag}
                        </span>
                        <h4 className="font-headline text-lg font-bold text-on-surface">{movie.title}</h4>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        {movie.times.map((time, tIdx) => (
                          <Link 
                            to="/seats" 
                            key={tIdx} 
                            className="bg-surface-container-highest border border-white/10 text-on-surface font-bold py-2 px-6 rounded-md hover:border-[#E50914] hover:text-[#E50914] transition-colors"
                          >
                            {time}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default ShowtimesPage;
