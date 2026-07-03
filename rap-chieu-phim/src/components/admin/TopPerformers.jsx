import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const scrollbarStyles = `
  .thin-scroll::-webkit-scrollbar { width: 4px; }
  .thin-scroll::-webkit-scrollbar-track { background: transparent; }
  .thin-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
  .thin-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }
`;

const TopPerformers = ({ days = 7 }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/admin/analytics/top-movies?days=${days}`);
        setMovies(res.data.data || []);
      } catch (err) {
        console.error('Lỗi tải top phim:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [days]);

  return (
    <>
      <style>{scrollbarStyles}</style>
      <div className="bg-white border border-slate-200/80 rounded-2xl p-8 shadow-sm h-full">
        <h2 className="font-headline text-lg font-bold tracking-tight text-slate-900 uppercase mb-8">Phim thịnh hành</h2>
        {loading ? (
          <div className="text-center text-slate-400 py-10">Đang tải...</div>
        ) : movies.length === 0 ? (
          <div className="text-center text-slate-400 py-10 italic text-xs">Chưa có dữ liệu phim thịnh hành</div>
        ) : (
          <div className="space-y-6 max-h-[460px] overflow-y-auto pr-2 thin-scroll">
            {movies.map((movie, idx) => (
              <div key={movie.phimId || idx} className="flex gap-4 items-center group cursor-pointer">
                <div className="w-16 h-24 rounded overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-200">
                  <img
                    alt={movie.tenPhim}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={movie.posterUrl || '/posterphim/dune.jpg'}
                  />
                </div>
                <div>
                  <p className="text-sm font-bold leading-snug uppercase text-slate-800 group-hover:text-[#DC2626] transition-colors">
                    {movie.tenPhim}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{movie.totalTickets} vé đã bán</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TopPerformers;
