import React from 'react';

const RecentTransactions = () => {
  return (
    <div className="mt-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-headline text-2xl font-black tracking-tighter text-slate-900">GIAO DỊCH GẦN ĐÂY</h2>
        <button className="text-[#DC2626] text-xs font-bold tracking-widest uppercase hover:underline">Xem tất cả</button>
      </div>
      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-slate-500 uppercase">Khách hàng</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-slate-500 uppercase">Phim</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-slate-500 uppercase">Ghế</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-slate-500 uppercase">Tổng tiền</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-slate-500 uppercase">Trạng thái</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-slate-500 uppercase text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* Row 1 */}
            <tr className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-800">JD</div>
                  <span className="font-bold text-sm text-slate-800">Julianne Devis</span>
                </div>
              </td>
              <td className="px-8 py-5 text-sm font-medium text-slate-800">Mắt Biếc</td>
              <td className="px-8 py-5 text-sm text-slate-500">H12, H13, H14</td>
              <td className="px-8 py-5 text-sm font-bold text-slate-900">450.000đ</td>
              <td className="px-8 py-5">
                <span className="bg-green-50 text-green-700 border border-green-200/60 px-3 py-1 rounded-full text-[9px] font-black uppercase">Đã xác nhận</span>
              </td>
              <td className="px-8 py-5 text-right">
                <button className="material-symbols-outlined text-slate-400 hover:text-slate-700" data-icon="more_vert">more_vert</button>
              </td>
            </tr>
            {/* Row 2 */}
            <tr className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-800">MA</div>
                  <span className="font-bold text-sm text-slate-800">Marcus Aurel</span>
                </div>
              </td>
              <td className="px-8 py-5 text-sm font-medium text-slate-800">Mai</td>
              <td className="px-8 py-5 text-sm text-slate-500">A01, A02</td>
              <td className="px-8 py-5 text-sm font-bold text-slate-900">300.000đ</td>
              <td className="px-8 py-5">
                <span className="bg-green-50 text-green-700 border border-green-200/60 px-3 py-1 rounded-full text-[9px] font-black uppercase">Đã xác nhận</span>
              </td>
              <td className="px-8 py-5 text-right">
                <button className="material-symbols-outlined text-slate-400 hover:text-slate-700" data-icon="more_vert">more_vert</button>
              </td>
            </tr>
            {/* Row 3 */}
            <tr className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-800">SK</div>
                  <span className="font-bold text-sm text-slate-800">Sarah Kim</span>
                </div>
              </td>
              <td className="px-8 py-5 text-sm font-medium text-slate-800">Đào, Phở và Piano</td>
              <td className="px-8 py-5 text-sm text-slate-500">C08</td>
              <td className="px-8 py-5 text-sm font-bold text-slate-900">150.000đ</td>
              <td className="px-8 py-5">
                <span className="bg-amber-50 text-amber-700 border border-amber-200/60 px-3 py-1 rounded-full text-[9px] font-black uppercase">Chờ xử lý</span>
              </td>
              <td className="px-8 py-5 text-right">
                <button className="material-symbols-outlined text-slate-400 hover:text-slate-700" data-icon="more_vert">more_vert</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;
