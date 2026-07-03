import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Skeleton from '../components/Skeleton';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { tinhGiaVe, tinhPhuPhiLoaiGhe } from '../utils/pricing';

const SeatSelectionPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const suatChieuId = searchParams.get('suatChieuId');

  const [seatData, setSeatData] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [heldSeats, setHeldSeats] = useState(null);
  const [holdUntil, setHoldUntil] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!suatChieuId) return;
    const fetchSeats = async () => {
      try {
        const res = await api.get(`/ghes/trang-thai/${suatChieuId}`);
        setSeatData(res.data.data);
      } catch (error) {
        toast.error('Lỗi tải sơ đồ ghế');
      } finally {
        setLoading(false);
      }
    };
    fetchSeats();
  }, [suatChieuId]);

  // Check held seats on mount (when coming back from payment)
  useEffect(() => {
    if (!suatChieuId || !user) return;
    const checkHeldSeats = async () => {
      try {
        const res = await api.get(`/ghes/giu/${suatChieuId}`);
        if (res.data.data) {
          const { gheIds, hetHanLuc } = res.data.data;
          setHeldSeats(gheIds);
          setSelectedSeats(gheIds);
          setHoldUntil(new Date(hetHanLuc).getTime());
        }
      } catch {
        // No held seats
      }
    };
    checkHeldSeats();
  }, [suatChieuId, user]);

  // Countdown timer for held seats
  useEffect(() => {
    if (!holdUntil) return;
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((holdUntil - now) / 1000));
      setTimeLeft(diff);
      if (diff <= 0) {
        setHoldUntil(null);
        setHeldSeats(null);
        setTimeLeft(0);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [holdUntil]);

  const toggleSeat = (seatId, status) => {
    if (status !== 'TRONG') return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleContinue = async () => {
    if (selectedSeats.length === 0) return;

    if (!user) {
      toast.error('Vui lòng đăng nhập để đặt vé');
      navigate('/login');
      return;
    }

    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);

    // If seats are already held, go straight to payment
    if (heldSeats) {
      submittingRef.current = false;
      setSubmitting(false);
      navigateToPayment(selectedSeats, holdUntil);
      return;
    }

    try {
      // Lock seats
      const res = await api.post('/ghes/giu', {
        suatChieuId,
        gheIds: selectedSeats,
      });

      const holdUntilTime = new Date(res.data.hetHanLuc).getTime();

      navigateToPayment(selectedSeats, holdUntilTime);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Lỗi giữ ghế');
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const navigateToPayment = (gheIds, holdUntilTime) => {
    const giaCoBan = seatData?.suatChieu?.giaSuatChieu || seatData?.phim?.giaCoBan || 0;
    const ngayChieu = new Date(seatData?.suatChieu?.thoiGianBatDau);
    const gioBatDau = ngayChieu.getHours();
    const selectedGhes = seatData?.ghes?.filter((g) => gheIds.includes(g.id)) || [];
    const dsNgayLe = seatData?.danhSachNgayLe || [];
    const apDungCuoiTuan = seatData?.suatChieu?.apDungPhuPhiCuoiTuan ?? true;
    const apDungNgayLe = seatData?.suatChieu?.apDungPhuPhiNgayLe ?? true;
    const apDungTheoGio = seatData?.suatChieu?.apDungPhuPhiTheoGio ?? true;
    const total = selectedGhes.reduce((sum, g) => {
      return sum + tinhGiaVe(giaCoBan, g.loaiGhe, gioBatDau, ngayChieu, dsNgayLe, apDungCuoiTuan, apDungNgayLe, apDungTheoGio);
    }, 0);
    navigate(
      `/payment?suatChieuId=${suatChieuId}&gheIds=${gheIds.join(',')}&total=${total}&holdUntil=${holdUntilTime}`
    );
  };

  const handleCancelSeats = async () => {
    try {
      await api.post('/ghes/huy-giu', { suatChieuId });
      setHeldSeats(null);
      setHoldUntil(null);
      setSelectedSeats([]);
      // Refresh seat data to update status from DANG_GIU → TRONG
      const res = await api.get(`/ghes/trang-thai/${suatChieuId}`);
      setSeatData(res.data.data);
      toast.success('Đã hủy giữ ghế');
    } catch (err) {
      toast.error('Lỗi hủy giữ ghế');
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Group seats by row
  const groupedByRow = seatData?.ghes?.reduce((acc, ghe) => {
    if (!acc[ghe.hang]) acc[ghe.hang] = [];
    acc[ghe.hang].push(ghe);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="bg-surface min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
          <Skeleton variant="rectangular" className="w-full max-w-[600px] h-12 rounded-lg" />
          <Skeleton variant="rectangular" className="w-full max-w-[600px] h-[400px] rounded-2xl" />
          <div className="flex gap-4">
            {[1,2,3,4,5].map(i => <Skeleton key={i} variant="circular" className="w-8 h-8" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!seatData) {
    return (
      <div className="bg-surface min-h-screen flex items-center justify-center">
        <div className="text-on-surface text-xl">Không tìm thấy dữ liệu</div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen flex flex-col">
      <Header />

      <main className="pt-24 flex-1 flex flex-col pb-32">
        {/* Info Header */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="font-headline text-2xl font-bold text-on-surface">{seatData.suatChieu?.id ? 'Chọn ghế' : ''}</h2>
            <p className="text-secondary text-sm">
              {seatData.phong?.tenPhong || ''} • {new Date(seatData.suatChieu?.thoiGianBatDau).toLocaleString('vi-VN')}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold font-body flex-wrap">
            {[...new Set(seatData.ghes.map(g => g.loaiGhe))].map(loai => {
              const ghe = seatData.ghes.find(g => g.loaiGhe === loai);
              const phuPhi = ghe?.phuPhi || 0;
              const isVip = loai === 'VIP';
              const isSweetbox = loai === 'SWEETBOX';
              return (
                <div key={loai} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded ${isVip ? 'border border-[#8B5CF6] bg-[#8B5CF6]/20 flex items-center justify-center' : isSweetbox ? 'border border-[#EC4899] bg-[#EC4899]/20 flex items-center justify-center' : 'border border-[#22C55E] bg-[#22C55E]/20 flex items-center justify-center'}`}>
                    {(isVip || isSweetbox) && <span className={`material-symbols-outlined text-[10px] ${isVip ? 'text-[#8B5CF6]' : 'text-[#EC4899]'}`}>{isVip ? 'star' : 'favorite'}</span>}
                  </div>
                  <span>{loai === 'SWEETBOX' ? 'Ghế Đôi' : loai === 'VIP' ? 'Ghế VIP' : 'Ghế Thường'}</span>
                  {phuPhi > 0 && <span className="text-[#F59E0B]">+{phuPhi.toLocaleString('vi-VN')}đ</span>}
                </div>
              );
            })}
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]"></div> Đang chọn</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-[#DC2626] opacity-60"></div> Đã bán</div>
          </div>
        </div>

        {/* Held Seats Banner */}
        {heldSeats && holdUntil && timeLeft > 0 && (
          <div className="mx-6 mt-4 bg-white rounded-2xl border border-[#DC2626]/30 p-5 flex flex-col md:flex-row items-center gap-4 shadow-card">
            <div className="flex items-center gap-3 flex-1">
              <span className="material-symbols-outlined text-[#DC2626] text-3xl">timer</span>
              <div>
                <p className="font-bold text-[#111827] text-sm">Bạn đang giữ ghế</p>
                <p className="text-secondary text-xs">
                  {heldSeats.map((id) => seatData?.ghes?.find((g) => g.id === id)?.tenGhe).join(', ')}
                </p>
              </div>
            </div>
            <div className={`text-2xl font-black font-mono ${timeLeft < 60 ? 'text-[#DC2626] animate-pulse' : 'text-[#111827]'}`}>
              {formatTime(timeLeft)}
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={() => navigateToPayment(selectedSeats, holdUntil)}
                className="flex-1 md:flex-none bg-[#DC2626] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-primary-hover hover:scale-105 transition-all duration-300 shadow-md shadow-red-500/10"
              >
                Tiếp tục thanh toán
              </button>
              <button
                onClick={handleCancelSeats}
                className="flex-1 md:flex-none bg-gray-100 text-[#111827] px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors border border-gray-200"
              >
                Bỏ ghế đã chọn
              </button>
            </div>
          </div>
        )}

        {/* Screen */}
        <div className="mt-12 mb-16 px-6 max-w-[800px] mx-auto w-full">
          <div className="relative h-12 flex justify-center">
            <div className="absolute w-full h-full border-t-[4px] border-[#DC2626] rounded-[50%] blur-[2px] opacity-70" style={{ transform: 'rotateX(60deg)' }}></div>
            <div className="absolute w-full h-full bg-gradient-to-b from-[#DC2626]/20 to-transparent blur-md" style={{ transform: 'rotateX(60deg)' }}></div>
            <span className="absolute -top-6 text-xs font-bold text-secondary tracking-[0.3em] uppercase">Màn hình</span>
          </div>
        </div>

        {/* Seat Grid */}
        <div className="overflow-x-auto px-6 pb-10 hide-scrollbar flex-1">
          <div className="min-w-[600px] max-w-[800px] mx-auto flex flex-col gap-3">
            {groupedByRow &&
              Object.entries(groupedByRow).map(([hang, ghes]) => (
                <div key={hang} className="flex items-center justify-center gap-3">
                  <div className="w-6 text-center text-sm font-bold text-secondary mr-2">{hang}</div>

                  <div className="flex gap-2">
                    {ghes.map((ghe) => {
                      const isOccupied = ghe.trangThai === 'DA_BAN';
                      const isHeldByMe = heldSeats?.includes(ghe.id);
                      const isBeingHeld = ghe.trangThai === 'DANG_GIU' && !isHeldByMe;
                      const isSelected = selectedSeats.includes(ghe.id);
                      const isVip = ghe.loaiGhe === 'VIP';
                      const isDisabled = isOccupied || isBeingHeld;

                      const isSweetbox = ghe.loaiGhe === 'SWEETBOX';

                      return (
                        <button
                          key={ghe.id}
                          onClick={() => toggleSeat(ghe.id, ghe.trangThai)}
                          disabled={isDisabled}
                          className={`w-8 h-8 rounded text-[10px] font-bold transition-all flex items-center justify-center relative group ${
                            isOccupied
                              ? 'bg-[#DC2626] text-white opacity-40 cursor-not-allowed border border-[#DC2626]/50'
                              : isBeingHeld
                                ? 'bg-[#64748B] text-white opacity-50 cursor-not-allowed border border-[#64748B]'
                                : isSelected
                                  ? 'bg-[#F59E0B] text-white shadow-[0_0_10px_rgba(245,158,11,0.6)] border border-[#F59E0B]'
                                  : isVip
                                    ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white text-[#8B5CF6]'
                                    : isSweetbox
                                      ? 'bg-[#EC4899]/20 border border-[#EC4899] hover:bg-[#EC4899] hover:text-white text-[#EC4899]'
                                      : 'bg-[#22C55E]/20 border border-[#22C55E] hover:bg-[#22C55E] hover:text-white text-[#22C55E]'
                          }`}
                          title={`${ghe.tenGhe} - ${ghe.loaiGhe}${ghe.phuPhi > 0 ? ` (+${ghe.phuPhi.toLocaleString('vi-VN')}đ)` : ''}`}
                        >
                          {isSelected ? ghe.tenGhe : (
                            isVip && !isDisabled ? <span className="material-symbols-outlined text-[14px]">star</span> :
                            isSweetbox && !isDisabled ? <span className="material-symbols-outlined text-[14px]">favorite</span> :
                            ''
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="w-6 text-center text-sm font-bold text-secondary ml-2">{hang}</div>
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
              {selectedSeats.length > 0
                ? selectedSeats.map((id) => seatData.ghes.find((g) => g.id === id)?.tenGhe).join(', ')
                : 'Chưa chọn ghế'}
            </span>
            {selectedSeats.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {[...new Set(selectedSeats.map((id) => {
                  const g = seatData.ghes.find((g) => g.id === id);
                  return g?.loaiGhe;
                }))].map(loai => {
                  const count = selectedSeats.filter((id) => {
                    const g = seatData.ghes.find((g) => g.id === id);
                    return g?.loaiGhe === loai;
                  }).length;
                  const ghe = seatData.ghes.find((g) => g.loaiGhe === loai);
                  const phuPhi = ghe?.phuPhi || 0;
                  return (
                    <span key={loai} className="text-[10px] text-secondary bg-white/5 px-2 py-0.5 rounded-full">
                      {count} {loai === 'SWEETBOX' ? 'đôi' : loai.toLowerCase()}
                      {phuPhi > 0 && <span className="text-[#DC2626]"> (+{phuPhi.toLocaleString('vi-VN')}đ)</span>}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="flex flex-col text-right">
              <span className="text-secondary text-sm">Tạm tính</span>
              <span className="font-black text-2xl text-[#DC2626]">
                {(selectedSeats
                  .reduce((sum, id) => {
                    const giaCoBan = seatData?.suatChieu?.giaSuatChieu || seatData?.phim?.giaCoBan || 0;
                    const ghe = seatData.ghes.find((g) => g.id === id);
                    const ngayChieu = new Date(seatData?.suatChieu?.thoiGianBatDau);
                    const gioBatDau = ngayChieu.getHours();
    const dsNgayLe = seatData?.danhSachNgayLe || [];
                    const apDungCuoiTuan = seatData?.suatChieu?.apDungPhuPhiCuoiTuan ?? true;
                    const apDungNgayLe = seatData?.suatChieu?.apDungPhuPhiNgayLe ?? true;
                    const apDungTheoGio = seatData?.suatChieu?.apDungPhuPhiTheoGio ?? true;
                    return sum + tinhGiaVe(giaCoBan, ghe?.loaiGhe, gioBatDau, ngayChieu, dsNgayLe, apDungCuoiTuan, apDungNgayLe, apDungTheoGio);
                  }, 0)
                ).toLocaleString('vi-VN')}{' '}
                đ
              </span>
            </div>
            <button
              onClick={handleContinue}
              disabled={selectedSeats.length === 0 || submitting}
              className={`px-8 py-4 rounded-xl font-bold text-lg transition-all flex-1 md:flex-none text-center ${
                selectedSeats.length > 0
                  ? 'bg-[#DC2626] text-white hover:bg-red-700 shadow-lg shadow-red-900/30'
                  : 'bg-surface-container-low text-secondary cursor-not-allowed'
              }`}
            >
              {submitting ? 'Đang xử lý...' : heldSeats ? 'TIẾP TỤC THANH TOÁN' : 'TIẾP TỤC'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelectionPage;