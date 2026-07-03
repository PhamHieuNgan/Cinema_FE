import React from 'react';

const AdminHeader = ({ title, subtitle, children }) => {
  return (
    <header className="flex justify-between items-end mb-16">
      <div>
        <h1 className="text-5xl font-headline font-black tracking-tighter mb-2 text-[#F8FAFC] uppercase">{title || 'TỔNG QUAN'}</h1>
        <p className="text-[#CBD5E1] font-body uppercase tracking-widest text-xs font-semibold">{subtitle || 'Báo cáo chiến lược & Số liệu cốt lõi'}</p>
      </div>
      {children}
    </header>
  );
};

export default AdminHeader;
