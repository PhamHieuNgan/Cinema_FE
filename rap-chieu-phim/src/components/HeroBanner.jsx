import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const HeroBanner = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/phims?trangThai=DANG_CHIEU&limit=1');
        const movies = res.data.data || [];
        if (movies.length > 0) setFeaturedMovie(movies[0]);
      } catch (err) {
        console.error('Lỗi tải featured movie:', err);
      }
    };
    fetchFeatured();
  }, []);

  const posterSrc = featuredMovie?.backdropUrl || featuredMovie?.posterUrl || '/posterphim/dune.jpg';
  const movieTitle = featuredMovie?.tenPhim || 'DUNE: HÀNH TINH CÁT';
  const movieDuration = featuredMovie ? `${featuredMovie.thoiLuong} Phút` : '155 Phút';
  const movieGenre = featuredMovie?.theLoai || 'Hành động, Viễn tưởng';

  return (
    <section className="relative w-full h-[870px] overflow-hidden">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0">
        <img
          alt="Hero Banner"
          className="w-full h-full object-cover transition-opacity duration-700"
          src={posterSrc}
        />
        {/* Lớp phủ tối dần từ dưới lên để nổi bật chữ - sử dụng màu nền tối #0F172A */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-transparent"></div>
        {/* Lớp phủ tối từ trái sang phải để tăng độ tương phản cho nội dung bên trái */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/50 via-transparent to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative h-full flex flex-col justify-end px-6 md:px-16 pb-20 max-w-[1920px] mx-auto">
        {/* Badge: Phim Đang Hot */}
        <div className="inline-flex items-center gap-2 bg-[#DC2626]/20 text-white border border-[#DC2626]/30 px-3 py-1.5 rounded-full w-fit mb-6">
          <span className="material-symbols-outlined text-sm text-[#DC2626]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="text-xs font-bold tracking-widest uppercase text-white">Phim Đang Hot</span>
        </div>

        {/* Title */}
        <h2 className="font-headline text-5xl md:text-8xl font-black tracking-tighter mb-4 leading-[0.9] text-white">
          {movieTitle}
        </h2>

        {/* Movie Info */}
        <div className="flex flex-wrap items-center gap-6 text-gray-300 mb-8 font-body">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#DC2626]">schedule</span> {movieDuration}
          </span>
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#DC2626]">theater_comedy</span> {movieGenre}
          </span>
          {featuredMovie?.phanLoaiTuoi && (
            <span className="bg-[#DC2626] text-white text-xs font-black px-2 py-1 rounded">
              {featuredMovie.phanLoaiTuoi}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <Link
            to={featuredMovie ? `/showtimes?phimId=${featuredMovie.id}` : '/showtimes'}
            className="bg-[#DC2626] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 hover:bg-[#B91C1C] hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/10"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
            ĐẶT VÉ NGAY
          </Link>
          {featuredMovie?.trailerUrl && (
            <a
              href={featuredMovie.trailerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md text-white border border-white/15 px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 hover:bg-white/20 hover:scale-105 transition-all duration-300"
            >
              <span className="material-symbols-outlined">play_circle</span>
              XEM TRAILER
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;