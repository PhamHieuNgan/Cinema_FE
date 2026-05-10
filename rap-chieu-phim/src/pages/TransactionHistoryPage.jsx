import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TransactionHistoryPage = () => {
  const transactions = [
    {
      id: 'TXN-102938',
      movie: 'DUNE: HÀNH TINH CÁT',
      date: '10/10/2026',
      time: '19:30',
      cinema: 'Cine Première',
      seats: 'G10, G11',
      total: '240.000đ',
      status: 'Đã hoàn tất',
      statusColor: 'text-tertiary',
    },
    {
      id: 'TXN-102937',
      movie: 'BÓNG ĐÈ',
      date: '05/10/2026',
      time: '20:00',
      cinema: 'Cine Première',
      seats: 'F05',
      total: '105.000đ',
      status: 'Đã hoàn tất',
      statusColor: 'text-tertiary',
    },
    {
      id: 'TXN-102930',
      movie: 'LẬT MẶT 7',
      date: '20/09/2026',
      time: '18:15',
      cinema: 'Cine Première Q1',
      seats: 'H08, H09',
      total: '210.000đ',
      status: 'Đã hủy',
      statusColor: 'text-[#E50914]',
    }
  ];

  return (
    <>
      <Header />
      <main className="pt-28 pb-24 min-h-screen bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-headline text-4xl font-bold tracking-tight mb-2 text-on-surface">LỊCH SỬ GIAO DỊCH</h2>
            <p className="text-secondary opacity-70">Quản lý vé xem phim và các giao dịch của bạn</p>
          </div>

          <div className="flex flex-col gap-6">
            {transactions.map((txn, index) => (
              <div key={index} className="bg-surface-container-low border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-surface-container-high transition-colors">
                
                {/* Info Left */}
                <div className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-xl bg-surface-container-highest flex flex-col items-center justify-center text-on-surface border border-white/10 shrink-0">
                    <span className="text-xs font-bold text-secondary uppercase">{txn.date.split('/')[1]}</span>
                    <span className="text-xl font-black">{txn.date.split('/')[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-xl font-bold mb-1 group-hover:text-primary-container transition-colors">{txn.movie}</h3>
                    <p className="text-sm text-secondary mb-3">{txn.cinema} • {txn.date} • {txn.time}</p>
                    <div className="flex flex-wrap gap-2 text-xs font-bold">
                      <span className="bg-surface-container-highest px-3 py-1 rounded-md text-on-surface">Ghế: {txn.seats}</span>
                      <span className="bg-surface-container-highest px-3 py-1 rounded-md text-on-surface">Mã GD: {txn.id}</span>
                    </div>
                  </div>
                </div>

                {/* Info Right */}
                <div className="flex flex-col md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-white/5 md:border-t-0">
                  <div className="text-2xl font-black text-on-surface">{txn.total}</div>
                  <div className={`text-sm font-bold flex items-center gap-1 ${txn.statusColor}`}>
                    <span className="material-symbols-outlined text-[16px]">
                      {txn.status === 'Đã hoàn tất' ? 'check_circle' : 'cancel'}
                    </span>
                    {txn.status}
                  </div>
                  <button className="mt-2 text-sm text-[#E50914] font-bold hover:underline">Xem chi tiết</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TransactionHistoryPage;
