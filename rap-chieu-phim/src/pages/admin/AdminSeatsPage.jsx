import React, { useState } from 'react';
import Sidebar from '../../components/admin/Sidebar';
import AdminHeader from '../../components/admin/AdminHeader';

const AdminSeatsPage = () => {
  // Mock data for a 8x12 room
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const columns = 12;

  const [selectedSeatType, setSelectedSeatType] = useState('normal');

  return (
    <>
      <Sidebar />
      <main className="ml-64 p-12 min-h-screen bg-[#131313] flex flex-col">
        <AdminHeader />

        <div className="mb-8 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-headline text-3xl font-bold text-white">Quản lý sơ đồ ghế</h1>
              <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10">Rạp 1</span>
            </div>
            <p className="text-gray-400">Thiết lập cấu trúc ghế ngồi, phân loại ghế và bảo trì</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-[#1C1B1B] text-white border border-white/10 hover:bg-white/5 px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors">
              Hủy thay đổi
            </button>
            <button className="bg-[#E50914] hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg shadow-red-900/20">
              <span className="material-symbols-outlined">save</span>
              Lưu cấu trúc
            </button>
          </div>
        </div>

        <div className="flex gap-8 flex-1 min-h-0">
          {/* Main Seat Map Area */}
          <div className="flex-1 bg-[#1C1B1B] rounded-2xl border border-white/5 overflow-hidden flex flex-col p-8">
            {/* Screen indicator */}
            <div className="w-full max-w-[600px] mx-auto mb-16 relative">
              <div className="h-2 w-full bg-gradient-to-r from-transparent via-[#E50914] to-transparent rounded-[50%] blur-[2px] opacity-70"></div>
              <div className="h-8 w-full bg-gradient-to-b from-[#E50914]/20 to-transparent blur-md"></div>
              <div className="absolute -top-4 w-full text-center text-xs font-bold text-gray-500 uppercase tracking-[0.3em]">Màn hình</div>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-auto hide-scrollbar flex items-center justify-center">
              <div className="flex flex-col gap-3">
                {rows.map((row, rIdx) => (
                  <div key={rIdx} className="flex items-center justify-center gap-3">
                    <div className="w-8 text-center font-bold text-gray-500">{row}</div>
                    <div className="flex gap-2">
                      {Array.from({ length: columns }).map((_, cIdx) => {
                        // Mock different seat types
                        let seatType = 'normal';
                        if (rIdx >= 4 && rIdx <= 6 && cIdx > 1 && cIdx < 10) seatType = 'vip';
                        if (rIdx === 2 && cIdx === 5) seatType = 'broken';

                        const typeStyles = {
                          normal: 'bg-white/10 hover:bg-white/20 text-transparent',
                          vip: 'bg-[#E50914]/20 border border-[#E50914]/50 hover:bg-[#E50914]/40 text-[#E50914]',
                          broken: 'bg-black/50 border border-red-900 text-gray-600',
                        };

                        return (
                          <button
                            key={cIdx}
                            className={`w-8 h-8 rounded text-[10px] font-bold flex items-center justify-center transition-colors cursor-pointer ${typeStyles[seatType]}`}
                            title={`Ghế ${row}${cIdx + 1}`}
                          >
                            {seatType === 'broken' && <span className="material-symbols-outlined text-[16px]">close</span>}
                            {seatType === 'vip' && <span className="material-symbols-outlined text-[14px]">star</span>}
                          </button>
                        );
                      })}
                    </div>
                    <div className="w-8 text-center font-bold text-gray-500">{row}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-4">
              <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
                <span className="material-symbols-outlined text-[18px]">add_row_top</span> Thêm hàng
              </button>
              <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
                <span className="material-symbols-outlined text-[18px]">add_column_right</span> Thêm cột
              </button>
            </div>
          </div>

          {/* Right Toolbar */}
          <div className="w-80 flex flex-col gap-6">
            <div className="bg-[#1C1B1B] rounded-2xl border border-white/5 p-6">
              <h3 className="font-headline font-bold text-lg text-white mb-4">Công cụ chọn</h3>
              <div className="space-y-3">
                {[
                  { id: 'normal', name: 'Ghế Thường', icon: 'event_seat', color: 'bg-white/10 text-white' },
                  { id: 'vip', name: 'Ghế VIP', icon: 'star', color: 'bg-[#E50914]/20 border border-[#E50914]/50 text-[#E50914]' },
                  { id: 'broken', name: 'Đánh dấu hỏng', icon: 'build', color: 'bg-black/50 border border-red-900 text-gray-600' },
                  { id: 'remove', name: 'Xóa ghế (Lối đi)', icon: 'delete', color: 'bg-transparent border border-dashed border-white/20 text-gray-500' }
                ].map(tool => (
                  <label key={tool.id} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-all ${selectedSeatType === tool.id ? 'border-white/30 bg-white/5' : 'border-transparent hover:bg-white/[0.02]'
                    }`}>
                    <input type="radio" name="seatTool" className="hidden" checked={selectedSeatType === tool.id} onChange={() => setSelectedSeatType(tool.id)} />
                    <div className={`w-8 h-8 rounded flex items-center justify-center ${tool.color}`}>
                      <span className="material-symbols-outlined text-[16px]">{tool.icon}</span>
                    </div>
                    <span className="font-bold text-sm text-gray-300">{tool.name}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-6 leading-relaxed">
                <span className="text-[#E50914] font-bold">Mẹo:</span> Chọn một công cụ ở trên, sau đó click hoặc kéo thả trên sơ đồ để áp dụng thay đổi cho nhiều ghế cùng lúc.
              </p>
            </div>

            <div className="bg-[#1C1B1B] rounded-2xl border border-white/5 p-6 flex-1">
              <h3 className="font-headline font-bold text-lg text-white mb-4">Thông số phòng</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/5 pb-3">
                  <span className="text-gray-500">Tổng số ghế</span>
                  <span className="font-bold text-white">96</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-3">
                  <span className="text-gray-500">Ghế Thường</span>
                  <span className="font-bold text-white">68</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-3">
                  <span className="text-gray-500">Ghế VIP</span>
                  <span className="font-bold text-[#E50914]">24</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500">Đang bảo trì</span>
                  <span className="font-bold text-gray-600">1</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminSeatsPage;
