import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const KpiGrid = ({ days = 7 }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/admin/analytics?days=${days}`);
        setData(res.data.data);
      } catch (err) {
        console.error('Lỗi tải KPI:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [days]);

  const formatCurrency = (value) => {
    if (!value) return '0';
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}Tr`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toLocaleString('vi-VN');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
      {/* Total Revenue */}
      <div className="bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-sm shadow-slate-100 hover:shadow-md">
        <div className="mb-6 flex justify-between items-center">
          <div className="p-3 bg-slate-100/80 rounded-xl border border-slate-200">
            <span className="material-symbols-outlined text-2xl text-slate-800">payments</span>
          </div>
        </div>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Tổng doanh thu</p>
        <h3 className="text-3xl font-headline font-black text-slate-900">
          {loading ? '...' : `${formatCurrency(data?.totalRevenue)}`}
        </h3>
      </div>

      {/* Tickets Sold */}
      <div className="bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-sm shadow-slate-100 hover:shadow-md">
        <div className="mb-6 flex justify-between items-center">
          <div className="p-3 bg-slate-100/80 rounded-xl border border-slate-200">
            <span className="material-symbols-outlined text-2xl text-slate-800">confirmation_number</span>
          </div>
        </div>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Tổng số vé</p>
        <h3 className="text-3xl font-headline font-black text-slate-900">
          {loading ? '...' : (data?.totalTickets ?? 0).toLocaleString('vi-VN')}
        </h3>
      </div>

      {/* Movies Showing */}
      <div className="bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-sm shadow-slate-100 hover:shadow-md">
        <div className="mb-6 flex justify-between items-center">
          <div className="p-3 bg-slate-100/80 rounded-xl border border-slate-200">
            <span className="material-symbols-outlined text-2xl text-slate-800">movie</span>
          </div>
        </div>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Phim đang chiếu</p>
        <h3 className="text-3xl font-headline font-black text-slate-900">
          {loading ? '...' : (data?.totalMovies ?? 0)}
        </h3>
      </div>

      {/* Occupancy Rate */}
      <div className="bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-sm shadow-slate-100 hover:shadow-md">
        <div className="mb-6 flex justify-between items-center">
          <div className="p-3 bg-slate-100/80 rounded-xl border border-slate-200">
            <span className="material-symbols-outlined text-2xl text-slate-800">chair</span>
          </div>
        </div>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Tỷ lệ lấp đầy</p>
        <h3 className="text-3xl font-headline font-black text-slate-900">
          {loading ? '...' : `${data?.occupancyRate ?? 0}%`}
        </h3>
      </div>
    </div>
  );
};

export default KpiGrid;
