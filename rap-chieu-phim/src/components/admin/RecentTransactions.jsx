import React from 'react';

const RecentTransactions = () => {
  return (
    <div className="mt-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-headline text-2xl font-black tracking-tighter">RECENT TRANSACTIONS</h2>
        <button className="text-primary text-xs font-bold tracking-widest uppercase hover:underline">View All Records</button>
      </div>
      <div className="bg-surface-container-low rounded-xl overflow-hidden border border-white/5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead className="bg-surface-container-lowest">
            <tr>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-gray-500 uppercase">Customer</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-gray-500 uppercase">Movie</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-gray-500 uppercase">Seats</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-gray-500 uppercase">Amount</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-gray-500 uppercase">Status</th>
              <th className="px-8 py-4 text-[10px] font-black tracking-widest text-gray-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            <tr className="hover:bg-[#2A2A2A] transition-colors group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs">JD</div>
                  <span className="font-bold text-sm">Julianne Devis</span>
                </div>
              </td>
              <td className="px-8 py-5 text-sm font-medium">The Neon Curator</td>
              <td className="px-8 py-5 text-sm text-gray-400">H12, H13, H14</td>
              <td className="px-8 py-5 text-sm font-bold">$45.00</td>
              <td className="px-8 py-5">
                <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-black uppercase">Confirmed</span>
              </td>
              <td className="px-8 py-5 text-right">
                <button className="material-symbols-outlined text-gray-500 hover:text-white" data-icon="more_vert">more_vert</button>
              </td>
            </tr>
            <tr className="hover:bg-[#2A2A2A] transition-colors group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs">MA</div>
                  <span className="font-bold text-sm">Marcus Aurel</span>
                </div>
              </td>
              <td className="px-8 py-5 text-sm font-medium">Shadow Protocol</td>
              <td className="px-8 py-5 text-sm text-gray-400">A01, A02</td>
              <td className="px-8 py-5 text-sm font-bold">$30.00</td>
              <td className="px-8 py-5">
                <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-black uppercase">Confirmed</span>
              </td>
              <td className="px-8 py-5 text-right">
                <button className="material-symbols-outlined text-gray-500 hover:text-white" data-icon="more_vert">more_vert</button>
              </td>
            </tr>
            <tr className="hover:bg-[#2A2A2A] transition-colors group">
              <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs">SK</div>
                  <span className="font-bold text-sm">Sarah Kim</span>
                </div>
              </td>
              <td className="px-8 py-5 text-sm font-medium">Lost in Reels</td>
              <td className="px-8 py-5 text-sm text-gray-400">C08</td>
              <td className="px-8 py-5 text-sm font-bold">$15.00</td>
              <td className="px-8 py-5">
                <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-[10px] font-black uppercase">Pending</span>
              </td>
              <td className="px-8 py-5 text-right">
                <button className="material-symbols-outlined text-gray-500 hover:text-white" data-icon="more_vert">more_vert</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;
