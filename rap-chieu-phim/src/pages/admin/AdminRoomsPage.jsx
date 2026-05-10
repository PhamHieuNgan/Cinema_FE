import React from 'react';
import Sidebar from '../../components/admin/Sidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import { Link } from 'react-router-dom';

const AdminRoomsPage = () => {
  const rooms = [
    { id: 1, name: 'Rạp 1', capacity: 120, type: '2D/3D', status: 'Sẵn sàng' },
    { id: 2, name: 'Rạp 2', capacity: 96, type: '2D', status: 'Sẵn sàng' },
    { id: 3, name: 'Rạp 3 (VIP)', capacity: 48, type: 'IMAX', status: 'Sẵn sàng' },
    { id: 4, name: 'Rạp 4', capacity: 120, type: '2D', status: 'Bảo trì' },
  ];

  return (
    <>
      <Sidebar />
      <main className="ml-64 p-12 min-h-screen bg-[#131313]">
        <AdminHeader />
        
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="font-headline text-3xl font-bold text-white mb-2">Phòng chiếu</h1>
            <p className="text-gray-400">Quản lý danh sách và trạng thái các phòng chiếu</p>
          </div>
          <button className="bg-[#E50914] hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg shadow-red-900/20">
            <span className="material-symbols-outlined">add</span>
            Thêm Phòng Mới
          </button>
        </div>

        <div className="bg-[#1C1B1B] rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-gray-400 text-sm border-b border-white/5">
                  <th className="p-6 font-medium">Tên Phòng</th>
                  <th className="p-6 font-medium">Sức Chứa</th>
                  <th className="p-6 font-medium">Định Dạng</th>
                  <th className="p-6 font-medium">Trạng Thái</th>
                  <th className="p-6 font-medium text-right">Hành Động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white">
                {rooms.map((room) => (
                  <tr key={room.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-6">
                      <div className="font-bold flex items-center gap-3">
                        <span className="material-symbols-outlined text-gray-500">meeting_room</span>
                        {room.name}
                      </div>
                    </td>
                    <td className="p-6 text-gray-300">{room.capacity} ghế</td>
                    <td className="p-6">
                      <span className="bg-surface-container-high px-3 py-1 rounded text-xs font-bold text-gray-300 border border-white/10">
                        {room.type}
                      </span>
                    </td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-2 w-fit ${
                        room.status === 'Sẵn sàng' 
                          ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                          : 'bg-red-500/10 text-red-500 border border-red-500/20'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        {room.status}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/admin/seats?room=${room.id}`} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Sơ đồ ghế">
                          <span className="material-symbols-outlined text-xl">grid_view</span>
                        </Link>
                        <button className="p-2 text-gray-400 hover:text-[#E50914] hover:bg-[#E50914]/10 rounded-lg transition-colors" title="Chỉnh sửa">
                          <span className="material-symbols-outlined text-xl">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminRoomsPage;
