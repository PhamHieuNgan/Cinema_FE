import React from 'react';
import Sidebar from '../../components/admin/Sidebar';
import AdminHeader from '../../components/admin/AdminHeader';

const AdminMoviesPage = () => {
  const movies = [
    { id: 1, title: 'DUNE: HÀNH TINH CÁT', genre: 'Hành động, Viễn tưởng', duration: '155 Phút', status: 'Đang chiếu', tag: 'T18', img: '/posterphim/dune.jpg' },
    { id: 2, title: 'LẬT MẶT 7', genre: 'Hành động, Gia đình', duration: '130 Phút', status: 'Đang chiếu', tag: 'C13', img: '/posterphim/latmat7.jpg' },
    { id: 3, title: 'VỆ BINH DẢI NGÂN HÀ', genre: 'Khoa học viễn tưởng', duration: '149 Phút', status: 'Sắp chiếu', tag: 'P', img: '/posterphim/vebinhdainganha.jpg' },
    { id: 4, title: 'BÓNG ĐÈ', genre: 'Kinh dị, Tâm lý', duration: '101 Phút', status: 'Ngừng chiếu', tag: 'T18', img: '/posterphim/bongde.jpg' },
  ];

  return (
    <>
      <Sidebar />
      <main className="ml-64 p-12 min-h-screen bg-[#131313]">
        <AdminHeader />
        
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="font-headline text-3xl font-bold text-white mb-2">Quản lý Phim</h1>
            <p className="text-gray-400">Thêm mới, chỉnh sửa và quản lý danh mục phim</p>
          </div>
          <button className="bg-[#E50914] hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg shadow-red-900/20">
            <span className="material-symbols-outlined">add</span>
            Thêm Phim Mới
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {movies.map(movie => (
            <div key={movie.id} className="bg-[#1C1B1B] rounded-2xl border border-white/5 overflow-hidden group">
              <div className="relative aspect-[2/3] overflow-hidden">
                <img src={movie.img} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1B] via-transparent to-transparent opacity-80"></div>
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                    movie.status === 'Đang chiếu' ? 'bg-[#E50914]/80 text-white border-white/20 shadow-lg' :
                    movie.status === 'Sắp chiếu' ? 'bg-blue-600/80 text-white border-white/20' :
                    'bg-black/80 text-gray-400 border-white/10'
                  }`}>
                    {movie.status}
                  </span>
                </div>
                
                {/* Age Tag */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-black ${
                    movie.tag === 'T18' ? 'bg-[#E50914] text-white' : 
                    movie.tag === 'C13' ? 'bg-yellow-500 text-black' : 
                    'bg-green-500 text-white'
                  }`}>
                    {movie.tag}
                  </span>
                </div>
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                   <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#E50914] text-white flex items-center justify-center transition-colors shadow-lg">
                     <span className="material-symbols-outlined text-[20px]">edit</span>
                   </button>
                   <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shadow-lg">
                     <span className="material-symbols-outlined text-[20px]">delete</span>
                   </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-headline font-bold text-lg text-white mb-2 line-clamp-1" title={movie.title}>{movie.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">movie</span> {movie.genre.split(',')[0]}</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> {movie.duration}</span>
                </div>
                
                <div className="pt-4 border-t border-white/5 flex justify-between items-center text-sm">
                   <span className="text-gray-400">Doanh thu (ước tính)</span>
                   <span className="font-bold text-white text-right">
                     {movie.status === 'Sắp chiếu' ? '---' : '1.2B đ'}
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default AdminMoviesPage;
