import React, { useState } from 'react';
import Sidebar from '../../components/admin/Sidebar';
import AdminHeader from '../../components/admin/AdminHeader';

const AdminBookingsPage = () => {
  const [filter, setFilter] = useState('all');

  const bookings = [
    { id: '#BK-8472', user: 'Nguyen Van A', email: 'nva@example.com', movie: 'DUNE: HÀNH TINH CÁT', time: '10/10/2026 19:30', total: '240.000đ', status: 'Thành công', method: 'MoMo' },
    { id: '#BK-8473', user: 'Tran Thi B', email: 'ttb@example.com', movie: 'LẬT MẶT 7', time: '10/10/2026 20:00', total: '120.000đ', status: 'Thành công', method: 'ZaloPay' },
    { id: '#BK-8474', user: 'Le Van C', email: 'lvc@example.com', movie: 'DUNE: HÀNH TINH CÁT', time: '10/10/2026 19:30', total: '360.000đ', status: 'Hủy', method: 'Thẻ tín dụng' },
    { id: '#BK-8475', user: 'Pham D', email: 'pd@example.com', movie: 'BÓNG ĐÈ', time: '11/10/2026 21:00', total: '225.000đ', status: 'Đang xử lý', method: 'MoMo' },
  ];

  return (
    <>
      <Sidebar />
      <main className="ml-64 p-12 min-h-screen bg-[#131313]">
        <AdminHeader />
        
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="font-headline text-3xl font-bold text-white mb-2">Quản lý Đặt vé</h1>
            <p className="text-gray-400">Theo dõi toàn bộ giao dịch đặt vé trên hệ thống</p>
          </div>
          
          <div className="flex bg-[#1C1B1B] rounded-lg border border-white/5 overflow-hidden">
            <button 
              className={`px-4 py-2 text-sm font-bold transition-colors ${filter === 'all' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              onClick={() => setFilter('all')}
            >Tất cả</button>
            <button 
              className={`px-4 py-2 text-sm font-bold transition-colors border-l border-white/5 ${filter === 'success' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              onClick={() => setFilter('success')}
            >Thành công</button>
            <button 
              className={`px-4 py-2 text-sm font-bold transition-colors border-l border-white/5 ${filter === 'cancel' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
              onClick={() => setFilter('cancel')}
            >Đã hủy</button>
          </div>
        </div>

        <div className="bg-[#1C1B1B] rounded-2xl border border-white/5 overflow-hidden">
          {/* Search bar inside table container */}
          <div className="p-6 border-b border-white/5 flex gap-4">
             <div className="flex-1 bg-black/30 border border-white/10 rounded-lg flex items-center px-4 py-2">
               <span className="material-symbols-outlined text-gray-500 mr-2">search</span>
               <input type="text" placeholder="Tìm kiếm theo mã vé, tên khách hàng hoặc email..." className="bg-transparent border-none outline-none text-white w-full text-sm" />
             </div>
             <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors text-sm">
                <span className="material-symbols-outlined text-[18px]">download</span> Xuất CSV
             </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-400 text-sm border-b border-white/5">
                  <th className="p-6 font-medium">Mã Vé</th>
                  <th className="p-6 font-medium">Khách Hàng</th>
                  <th className="p-6 font-medium">Phim & Suất Chiếu</th>
                  <th className="p-6 font-medium">Thanh Toán</th>
                  <th className="p-6 font-medium">Tổng Tiền</th>
                  <th className="p-6 font-medium">Trạng Thái</th>
                  <th className="p-6 font-medium text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white text-sm">
                {bookings.map((booking, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-6 font-bold text-gray-300">{booking.id}</td>
                    <td className="p-6">
                      <div className="font-bold text-white">{booking.user}</div>
                      <div className="text-xs text-gray-500 mt-1">{booking.email}</div>
                    </td>
                    <td className="p-6">
                      <div className="font-bold text-white max-w-[200px] truncate">{booking.movie}</div>
                      <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">schedule</span> {booking.time}
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-gray-300">
                        <span className="material-symbols-outlined text-gray-500 text-[18px]">account_balance_wallet</span>
                        {booking.method}
                      </div>
                    </td>
                    <td className="p-6 font-bold text-[#E50914]">{booking.total}</td>
                    <td className="p-6">
                       <span className={`px-3 py-1 rounded-full text-xs font-bold w-fit inline-block ${
                          booking.status === 'Thành công' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                          booking.status === 'Hủy' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                          'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                       }`}>
                         {booking.status}
                       </span>
                    </td>
                    <td className="p-6 text-right">
                       <button className="text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                         <span className="material-symbols-outlined">more_vert</span>
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="p-6 border-t border-white/5 flex justify-between items-center text-sm text-gray-500">
             <span>Hiển thị 1-4 trong số 120 giao dịch</span>
             <div className="flex gap-1">
               <button className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 transition-colors disabled:opacity-50" disabled><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
               <button className="w-8 h-8 rounded flex items-center justify-center bg-[#E50914] text-white font-bold">1</button>
               <button className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 transition-colors text-white">2</button>
               <button className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 transition-colors text-white">3</button>
               <button className="w-8 h-8 rounded flex items-center justify-center hover:bg-white/5 transition-colors"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
             </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminBookingsPage;
