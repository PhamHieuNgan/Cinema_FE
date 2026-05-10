import React from 'react';
import Sidebar from '../../components/admin/Sidebar';
import AdminHeader from '../../components/admin/AdminHeader';

const AdminSchedulesPage = () => {
  const schedules = [
    { id: 1, movie: 'DUNE: HÀNH TINH CÁT', room: 'Rạp 1', date: '10/10/2026', time: '09:30 - 12:05', status: 'Đã chiếu', booked: 120, capacity: 120 },
    { id: 2, movie: 'DUNE: HÀNH TINH CÁT', room: 'Rạp 3 (VIP)', date: '10/10/2026', time: '14:45 - 17:20', status: 'Đang chiếu', booked: 45, capacity: 48 },
    { id: 3, movie: 'LẬT MẶT 7', room: 'Rạp 2', date: '10/10/2026', time: '16:00 - 18:30', status: 'Sắp chiếu', booked: 80, capacity: 96 },
    { id: 4, movie: 'BÓNG ĐÈ', room: 'Rạp 1', date: '10/10/2026', time: '21:00 - 22:45', status: 'Sắp chiếu', booked: 12, capacity: 120 },
  ];

  return (
    <>
      <Sidebar />
      <main className="ml-64 p-12 min-h-screen bg-[#131313]">
        <AdminHeader />
        
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="font-headline text-3xl font-bold text-white mb-2">Lịch chiếu</h1>
            <p className="text-gray-400">Quản lý và sắp xếp suất chiếu cho các phòng</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-[#1C1B1B] flex items-center border border-white/5 rounded-lg px-4 py-2">
               <span className="material-symbols-outlined text-gray-500 mr-2 text-[20px]">calendar_today</span>
               <input type="date" className="bg-transparent text-white outline-none text-sm font-bold [color-scheme:dark]" defaultValue="2026-10-10" />
            </div>
            <button className="bg-[#E50914] hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg shadow-red-900/20">
              <span className="material-symbols-outlined">add</span>
              Tạo suất chiếu
            </button>
          </div>
        </div>

        <div className="bg-[#1C1B1B] rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-400 text-sm border-b border-white/5">
                  <th className="p-6 font-medium">Suất chiếu</th>
                  <th className="p-6 font-medium">Phim</th>
                  <th className="p-6 font-medium">Phòng</th>
                  <th className="p-6 font-medium">Tỷ lệ lấp đầy</th>
                  <th className="p-6 font-medium">Trạng thái</th>
                  <th className="p-6 font-medium text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white">
                {schedules.map((schedule) => {
                  const fillPercentage = Math.round((schedule.booked / schedule.capacity) * 100);
                  return (
                    <tr key={schedule.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-6">
                        <div className="font-bold text-white">{schedule.time}</div>
                        <div className="text-xs text-gray-500 mt-1">{schedule.date}</div>
                      </td>
                      <td className="p-6">
                        <div className="font-bold max-w-[200px] truncate">{schedule.movie}</div>
                      </td>
                      <td className="p-6 text-gray-300">{schedule.room}</td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden w-24">
                            <div 
                              className={`h-full rounded-full ${fillPercentage > 90 ? 'bg-[#E50914]' : fillPercentage > 50 ? 'bg-orange-500' : 'bg-green-500'}`} 
                              style={{ width: `${fillPercentage}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-bold text-gray-400 w-8">{fillPercentage}%</span>
                        </div>
                        <div className="text-[10px] text-gray-500 mt-1">{schedule.booked} / {schedule.capacity} ghế</div>
                      </td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-2 w-fit ${
                          schedule.status === 'Đang chiếu' 
                            ? 'bg-[#E50914]/10 text-[#E50914] border border-[#E50914]/20' 
                            : schedule.status === 'Sắp chiếu'
                              ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                              : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                        }`}>
                          {schedule.status === 'Đang chiếu' && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>}
                          {schedule.status}
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Chi tiết đặt vé">
                            <span className="material-symbols-outlined text-xl">confirmation_number</span>
                          </button>
                          <button className="p-2 text-gray-400 hover:text-[#E50914] hover:bg-[#E50914]/10 rounded-lg transition-colors" title="Hủy suất chiếu" disabled={schedule.status !== 'Sắp chiếu'}>
                            <span className="material-symbols-outlined text-xl">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminSchedulesPage;
