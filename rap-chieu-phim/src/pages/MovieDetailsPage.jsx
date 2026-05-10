import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const MovieDetailsPage = () => {
  return (
    <>
      <Header />
      <main className="pb-24 bg-surface min-h-screen">
        {/* Hero Section */}
        <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/posterphim/hanhtinhcat2.jpg"
              alt="Movie Backdrop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
          </div>

          <div className="relative h-full flex flex-col justify-end px-6 md:px-16 pb-12 max-w-[1920px] mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-end">
              <div className="hidden md:block w-64 shrink-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black">
                <img src="/posterphim/dune.jpg" alt="Poster" className="w-full object-cover" />
              </div>

              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-[#E50914] text-white px-3 py-1 rounded-sm w-fit mb-4">
                  <span className="text-xs font-bold tracking-widest">T18</span>
                </div>
                <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter mb-4 leading-none text-on-surface">DUNE: HÀNH TINH CÁT</h1>

                <div className="flex flex-wrap items-center gap-6 text-secondary mb-6 font-body text-sm">
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">schedule</span> 155 Phút</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">theater_comedy</span> Hành động, Viễn tưởng</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> 8.9 IMDb</span>
                </div>

                <div className="flex gap-4">
                  <Link to="/showtimes" className="bg-[#E50914] text-white px-8 py-4 rounded-md font-bold text-lg flex items-center gap-3 hover:scale-105 transition-all shadow-lg shadow-red-900/30">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
                    MUA VÉ NGAY
                  </Link>
                  <button className="bg-surface-container-highest/40 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-md font-bold text-lg flex items-center gap-3 hover:bg-white/10 transition-all">
                    <span className="material-symbols-outlined">play_circle</span>
                    TRAILER
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details & Showtimes */}
        <section className="px-6 md:px-16 pt-16 max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">

          <div className="lg:col-span-2">
            {/* Synopsis */}
            <h3 className="font-headline text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#E50914] block"></span> NỘI DUNG PHIM
            </h3>
            <p className="text-secondary leading-relaxed font-body mb-12 text-lg">
              Paul Atreides, một chàng trai trẻ tài năng và xuất chúng, sinh ra để thực hiện một sứ mệnh vượt quá tầm hiểu biết của mình. Cậu phải du hành đến hành tinh nguy hiểm nhất vũ trụ để bảo vệ tương lai của gia đình và người dân. Khi các thế lực tà ác bùng nổ trong cuộc xung đột tranh giành nguồn tài nguyên quý giá nhất tồn tại trên hành tinh này - một loại hương liệu có khả năng giải phóng tiềm năng to lớn của nhân loại, chỉ những ai vượt qua được nỗi sợ hãi mới có thể sống sót.
            </p>

            {/* ĐẠO DIỄN */}
            <h3 className="font-headline text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#E50914] block"></span> ĐẠO DIỄN
            </h3>
            <div className="flex items-center gap-4 mb-12 bg-surface-container-low p-4 rounded-2xl w-fit border border-white/5">
              <div className="w-20 h-20 rounded-full bg-neutral-800 overflow-hidden shadow-lg border border-white/10">
                <img
                  src="/posterphim/daodien.jpg"
                  alt="Denis Villeneuve"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Denis+Villeneuve"; }}
                />
              </div>
              <div>
                <p className="font-bold text-xl text-on-surface">Denis Villeneuve</p>
                <p className="text-sm text-[#E50914] font-medium uppercase tracking-widest">Director</p>
              </div>
            </div>

            {/* DIỄN VIÊN CHÍNH */}
            <h3 className="font-headline text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#E50914] block"></span> DIỄN VIÊN CHÍNH
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "Timothée Chalamet", role: "Paul Atreides", img: "/posterphim/timothee.jpg" },
                { name: "Zendaya", role: "Chani", img: "/posterphim/zendaya.jpg" },
                { name: "Rebecca Ferguson", role: "Lady Jessica", img: "/posterphim/rebecca.jpg" },
                { name: "Oscar Isaac", role: "Duke Leto", img: "/posterphim/oscarissac.jpg" }
              ].map((actor, i) => (
                <div key={i} className="flex flex-col gap-3 group">
                  <div className="w-full aspect-[3/4] rounded-xl bg-surface-container-highest overflow-hidden border border-white/5 group-hover:border-[#E50914]/50 transition-all shadow-lg">
                    <img
                      src={actor.img}
                      alt={actor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface group-hover:text-[#E50914] transition-colors">{actor.name}</p>
                    <p className="text-xs text-secondary">{actor.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="relative">
            <div className="bg-surface-container-low rounded-2xl p-8 border border-white/5 sticky top-24">
              <h4 className="font-headline text-xl font-bold mb-6 border-b border-white/5 pb-4 text-[#E50914]">THÔNG TIN CHI TIẾT</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-secondary">Đạo diễn</span>
                  <span className="font-bold text-on-surface">Denis Villeneuve</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-secondary">Nhà sản xuất</span>
                  <span className="font-bold text-on-surface">Warner Bros</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-secondary">Ngày khởi chiếu</span>
                  <span className="font-bold text-on-surface">10/10/2026</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-secondary">Ngôn ngữ</span>
                  <span className="font-bold text-on-surface">Phụ đề Tiếng Việt</span>
                </li>
              </ul>
            </div>
          </div>

        </section>
      </main>
      <Footer />
    </>
  );
};

export default MovieDetailsPage;