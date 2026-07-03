import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const scrollbarStyles = `
  .thin-scroll::-webkit-scrollbar { width: 4px; }
  .thin-scroll::-webkit-scrollbar-track { background: transparent; }
  .thin-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
  .thin-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }
`;

const RevenueChart = () => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [weeklyRes, hourlyRes] = await Promise.all([
          api.get('/admin/analytics/weekly-revenue'),
          api.get('/admin/analytics/hourly-revenue')
        ]);
        setWeeklyData(weeklyRes.data.data || []);
        setHourlyData(hourlyRes.data.data || []);
      } catch (err) {
        console.error('Lỗi tải dữ liệu doanh thu:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const maxWeekly = weeklyData.length ? Math.max(...weeklyData.map(d => d.revenue), 1) : 1;
  const maxHourly = hourlyData.length ? Math.max(...hourlyData.map(d => d.revenue), 1) : 1;

  // Find peak hour details
  const peakHourItem = hourlyData.length && maxHourly > 1
    ? hourlyData.reduce((prev, current) => (prev.revenue > current.revenue) ? prev : current, hourlyData[0])
    : null;

  const formatCurrency = (value) => {
    return value.toLocaleString('vi-VN') + 'đ';
  };

  const formatShortCurrency = (value) => {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}Tr`;
    if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
    return value.toLocaleString('vi-VN');
  };

  const isToday = (day) => {
    const today = new Date().toLocaleDateString('en-CA');
    return day === today;
  };

  // Sort weekly data descending for detail table
  const sortedWeekly = [...weeklyData].sort((a, b) => b.revenue - a.revenue);
  // Sort hourly data descending for detail table
  const sortedHourly = [...hourlyData].sort((a, b) => b.revenue - a.revenue);

  return (
    <>
      <style>{scrollbarStyles}</style>
      <div className="lg:col-span-2 space-y-8">
        {/* Weekly Revenue Section */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-8 flex flex-col shadow-sm">
          <div className="flex justify-between items-center mb-10 flex-shrink-0">
            <h2 className="font-headline text-lg font-bold tracking-tight text-slate-900 uppercase">Doanh thu chi tiết theo tuần</h2>
            <span className="text-xs text-slate-500 font-semibold">7 ngày trong tuần</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-4 px-2 mb-8 relative">
            <div className="absolute inset-0 border-b border-slate-100 flex flex-col justify-between pointer-events-none">
              <div className="border-b border-slate-100 w-full h-0"></div>
              <div className="border-b border-slate-100 w-full h-0"></div>
            </div>

            {loading ? (
              <div className="w-full text-center text-slate-400 self-center">Đang tải...</div>
            ) : weeklyData.length > 0 ? (
              weeklyData.map((item) => {
                const pct = maxWeekly > 0 ? (item.revenue / maxWeekly) * 100 : 0;
                const today = isToday(item.day);
                return (
                  <div key={item.day} className="flex-1 flex flex-col items-center justify-end gap-1 h-full z-10">
                    <span className={`text-[10px] font-black leading-tight ${
                      today ? 'text-[#DC2626]' : 'text-slate-500'
                    }`}>
                      {formatShortCurrency(item.revenue)}đ
                    </span>
                    <div
                      className={`w-full rounded-t transition-all flex-shrink-0 ${
                        today ? 'bg-[#DC2626] shadow-md shadow-red-500/20' : 'bg-[#DC2626]/20 hover:bg-[#DC2626]/30'
                      }`}
                      style={{ height: `${Math.max(pct * 0.75, 4)}%` }}
                    />
                    <div className="flex flex-col items-center gap-0 mt-1">
                      <span className={`text-[10px] font-bold leading-tight ${
                        today ? 'text-[#DC2626] font-black' : 'text-slate-500'
                      }`}>
                        {item.label}
                      </span>
                      <span className="text-[8px] text-slate-400">{item.date}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="w-full text-center text-slate-400 py-12 self-center">Chưa có dữ liệu</div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-6 max-h-[160px] overflow-y-auto thin-scroll pr-1">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-500 uppercase tracking-widest font-bold">
                <tr>
                  <th className="pb-3 text-[10px]">Ngày</th>
                  <th className="pb-3 text-right text-[10px]">Doanh thu</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 divide-y divide-slate-100">
                {weeklyData.length > 0 ? (
                  sortedWeekly.map((item) => {
                    const today = isToday(item.day);
                    return (
                      <tr key={item.day} className={`hover:bg-slate-50/50 ${today ? 'text-[#DC2626] font-bold' : ''}`}>
                        <td className="py-2.5">
                          {today ? 'Thứ Bảy (Hôm nay)' : item.label === 'CN' ? 'Chủ Nhật' : `Thứ ${item.label.slice(1)}`} {today && '•'}
                        </td>
                        <td className={`py-2.5 text-right font-mono ${today ? 'text-[#DC2626]' : ''}`}>
                          {formatCurrency(item.revenue)}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="2" className="py-4 text-center text-slate-400 italic">Không có dữ liệu</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hourly Revenue Section */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-8 flex flex-col shadow-sm">
          <div className="flex justify-between items-center mb-10 flex-shrink-0">
            <h2 className="font-headline text-lg font-bold tracking-tight text-slate-900 uppercase">Phân tích doanh thu theo giờ</h2>
            <span className="text-xs text-slate-500 font-semibold">Dữ liệu tổng hợp theo khung giờ</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 px-2 mb-8 relative">
            <div className="absolute inset-0 border-b border-slate-100 flex flex-col justify-between pointer-events-none">
              <div className="border-b border-slate-100 w-full h-0"></div>
              <div className="border-b border-slate-100 w-full h-0"></div>
            </div>

            {loading ? (
              <div className="w-full text-center text-slate-400 self-center">Đang tải...</div>
            ) : hourlyData.length > 0 ? (
              hourlyData.map((item) => {
                const pct = maxHourly > 0 ? (item.revenue / maxHourly) * 100 : 0;
                const isPeak = peakHourItem && peakHourItem.hour === item.hour && item.revenue > 0;
                return (
                  <div key={item.hour} className="flex-1 flex flex-col items-center justify-end gap-1 h-full z-10 relative group">
                    {isPeak && (
                      <div className="absolute -top-8 bg-[#DC2626] px-2 py-0.5 rounded text-[8px] text-white font-bold whitespace-nowrap shadow-md shadow-red-500/25">
                        Peak: {item.label}
                      </div>
                    )}
                    <span className={`text-[9px] font-black leading-tight ${
                      isPeak ? 'text-[#DC2626]' : 'text-slate-500'
                    }`}>
                      {formatShortCurrency(item.revenue)}đ
                    </span>
                    <div
                      className={`w-full rounded-t transition-all flex-shrink-0 ${
                        isPeak ? 'bg-[#DC2626] shadow-md shadow-red-500/20' : 'bg-[#DC2626]/10 hover:bg-[#DC2626]/25'
                      }`}
                      style={{ height: `${Math.max(pct * 0.75, 4)}%` }}
                    />
                    <span className={`text-[10px] font-bold mt-1 ${
                      isPeak ? 'text-[#DC2626] font-black' : 'text-slate-400'
                    }`}>
                      {item.label}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="w-full text-center text-slate-400 py-12 self-center">Chưa có dữ liệu</div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-6 max-h-[160px] overflow-y-auto thin-scroll pr-1">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-500 uppercase tracking-widest font-bold">
                <tr>
                  <th className="pb-3 text-[10px]">Khung giờ</th>
                  <th className="pb-3 text-right text-[10px]">Doanh thu</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 divide-y divide-slate-100">
                {hourlyData.length > 0 ? (
                  sortedHourly.filter(item => item.revenue > 0).map((item) => {
                    const isPeak = peakHourItem && peakHourItem.hour === item.hour;
                    const nextHourStr = `${String((item.hour + 2) % 24).padStart(2, '0')}:00`;
                    const currentHourStr = `${String(item.hour).padStart(2, '0')}:00`;
                    return (
                      <tr key={item.hour} className={`hover:bg-slate-50/50 ${isPeak ? 'text-[#DC2626] font-bold' : ''}`}>
                        <td className="py-2.5">
                          {currentHourStr} - {nextHourStr} {isPeak && '• (Giờ cao điểm)'}
                        </td>
                        <td className={`py-2.5 text-right font-mono ${isPeak ? 'text-[#DC2626]' : ''}`}>
                          {formatCurrency(item.revenue)}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="2" className="py-4 text-center text-slate-400 italic">Không có dữ liệu</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default RevenueChart;