import React, { useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const SeatSelectionPage = () => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const toggleSeat = (seatId, status) => {
    if (status === 'occupied') return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  // Generate a mock seat map
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;

  return (
    <div className="bg-surface min-h-screen flex flex-col">
      <Header />
      
      <main className="pt-24 flex-1 flex flex-col pb-32">
        {/* Info Header */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="font-headline text-2xl font-bold text-on-surface">DUNE: HÀNH TINH CÁT</h2>
            <p className="text-secondary text-sm">Cine Première • Rạp 3 • 10/10/2026 - 19:30</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold font-body">
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-white/10 border border-white/5"></div> Thường</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-[#E50914] bg-[#E50914]/20 flex items-center justify-center"><span className="material-symbols-outlined text-[10px] text-[#E50914]">star</span></div> VIP</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-[#E50914] shadow-[0_0_8px_#E50914]"></div> Đang chọn</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-surface-container-lowest opacity-40"></div> Đã bán</div>
          </div>
        </div>

        {/* Screen */}
        <div className="mt-12 mb-16 px-6 max-w-[800px] mx-auto w-full">
          <div className="relative h-12 flex justify-center">
            {/* Curved screen effect */}
            <div className="absolute w-full h-full border-t-[4px] border-[#E50914] rounded-[50%] blur-[2px] opacity-70" style={{ transform: 'rotateX(60deg)' }}></div>
            <div className="absolute w-full h-full bg-gradient-to-b from-[#E50914]/20 to-transparent blur-md" style={{ transform: 'rotateX(60deg)' }}></div>
            <span className="absolute -top-6 text-xs font-bold text-secondary tracking-[0.3em] uppercase">Màn hình</span>
          </div>
        </div>

        {/* Seat Grid */}
        <div className="overflow-x-auto px-6 pb-10 hide-scrollbar flex-1">
          <div className="min-w-[600px] max-w-[800px] mx-auto flex flex-col gap-3">
            {rows.map((row, rIdx) => (
              <div key={rIdx} className="flex items-center justify-center gap-3">
                <div className="w-6 text-center text-sm font-bold text-secondary mr-2">{row}</div>
                
                <div className="flex gap-2">
                  {Array.from({ length: seatsPerRow }).map((_, sIdx) => {
                    const seatId = `${row}${sIdx + 1}`;
                    // Mock some occupied seats
                    const isOccupied = (rIdx === 3 && sIdx === 5) || (rIdx === 4 && sIdx === 6) || (rIdx === 6 && sIdx > 8);
                    const isSelected = selectedSeats.includes(seatId);
                    const isVip = rIdx >= 4 && rIdx <= 6 && sIdx > 1 && sIdx < 10;
                    
                    return (
                      <button
                        key={seatId}
                        onClick={() => toggleSeat(seatId, isOccupied ? 'occupied' : 'available')}
                        className={`w-8 h-8 rounded-sm text-[10px] font-bold transition-all flex items-center justify-center ${
                          isOccupied 
                            ? 'bg-surface-container-lowest opacity-40 cursor-not-allowed' 
                            : isSelected 
                              ? 'bg-[#E50914] text-white shadow-[0_0_10px_rgba(229,9,20,0.6)] border border-[#E50914]' 
                              : isVip
                                ? 'bg-[#E50914]/10 border border-[#E50914]/50 hover:bg-[#E50914]/30 text-[#E50914]'
                                : 'bg-white/10 border border-white/5 hover:bg-white/20 text-transparent hover:text-white/50'
                        }`}
                      >
                        {isSelected ? seatId : (isVip && !isOccupied ? <span className="material-symbols-outlined text-[14px]">star</span> : '')}
                      </button>
                    );
                  })}
                </div>
                
                <div className="w-6 text-center text-sm font-bold text-secondary ml-2">{row}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-surface-container-high/90 backdrop-blur-xl border-t border-white/5 p-6 z-50">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col">
            <span className="text-secondary text-sm">Ghế đã chọn</span>
            <span className="font-bold text-lg text-on-surface">
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Chưa chọn ghế'}
            </span>
          </div>
          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="flex flex-col text-right">
              <span className="text-secondary text-sm">Tạm tính</span>
              <span className="font-black text-2xl text-[#E50914]">
                {(selectedSeats.length * 120000).toLocaleString('vi-VN')} đ
              </span>
            </div>
            <Link 
              to="/payment"
              className={`px-8 py-4 rounded-xl font-bold text-lg transition-all flex-1 md:flex-none text-center ${
                selectedSeats.length > 0 
                  ? 'bg-[#E50914] text-white hover:bg-red-700 shadow-lg shadow-red-900/30' 
                  : 'bg-surface-container-low text-secondary cursor-not-allowed'
              }`}
              onClick={(e) => selectedSeats.length === 0 && e.preventDefault()}
            >
              TIẾP TỤC
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelectionPage;
