import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { tinhGiaVe, tinhPhuPhiTheoGio, tinhPhuPhiTheoNgay, tinhPhuPhiNgayLe } from '../utils/pricing';

const PaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const suatChieuId = searchParams.get('suatChieuId');
  const gheIdsStr = searchParams.get('gheIds') || '';
  const gheIds = useMemo(() => gheIdsStr ? gheIdsStr.split(',') : [], [gheIdsStr]);
  const total = Number(searchParams.get('total')) || 0;
  const initialHoldUntil = searchParams.get('holdUntil');

  const [paymentMethod, setPaymentMethod] = useState('PAYOS');
  const [submitting, setSubmitting] = useState(false);
  const [bookingInfo, setBookingInfo] = useState(null);
  const [holdUntil, setHoldUntil] = useState(initialHoldUntil ? Number(initialHoldUntil) : null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [expired, setExpired] = useState(false);
  const [reholding, setRekolding] = useState(false);
  const submittingRef = useRef(false);

  const [showPayOSModal, setShowPayOSModal] = useState(false);
  const [payOSData, setPayOSData] = useState(null);
  const pollIntervalRef = useRef(null);

  const startPolling = (orderCode) => {
    if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);

    pollIntervalRef.current = setInterval(async () => {
      try {
        const res = await api.get(`/payments/status/${orderCode}`);
        const status = res.data.data.trangThai;
        if (status === 'THANH_CONG') {
          clearInterval(pollIntervalRef.current);
          setShowPayOSModal(false);
          toast.success('Thanh toán thành công! Đang chuyển hướng...');
          navigate('/history');
        } else if (status === 'THAT_BAI' || status === 'HUY') {
          clearInterval(pollIntervalRef.current);
          setShowPayOSModal(false);
          toast.error('Thanh toán thất bại hoặc đã bị hủy.');
        }
      } catch (err) {
        console.error('Lỗi kiểm tra trạng thái thanh toán:', err);
      }
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (!suatChieuId || gheIds.length === 0) return;
    const fetchInfo = async () => {
      try {
        const res = await api.get(`/ghes/trang-thai/${suatChieuId}`);
        const data = res.data.data;
        const selectedGhes = data.ghes.filter((g) => gheIds.includes(g.id));
        setBookingInfo({
          phim: data.phim,
          suatChieu: data.suatChieu,
          phong: data.phong,
          ghes: selectedGhes,
          ngayLes: data.danhSachNgayLe,
        });
      } catch (err) {
        console.error('Lỗi tải thông tin thanh toán:', err);
      }
    };
    fetchInfo();
  }, [suatChieuId, gheIdsStr]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const checkHoldStatus = useCallback(async () => {
    if (!suatChieuId || !user) return;
    try {
      const res = await api.get(`/ghes/giu/${suatChieuId}`);
      if (res.data.data) {
        setHoldUntil(new Date(res.data.data.hetHanLuc).getTime());
        setExpired(false);
      } else {
        setHoldUntil(null);
        setTimeLeft(0);
        setExpired(true);
      }
    } catch {
      setExpired(true);
    }
  }, [suatChieuId, user]);

  // Sync hold status from server on mount
  useEffect(() => {
    checkHoldStatus();
  }, [checkHoldStatus]);

  // Countdown timer
  useEffect(() => {
    if (!holdUntil) return;

    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((holdUntil - now) / 1000));
      setTimeLeft(diff);
      if (diff <= 0) {
        setExpired(true);
        setHoldUntil(null);
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [holdUntil]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleRehold = async () => {
    setRekolding(true);
    try {
      const res = await api.post('/ghes/giu', { suatChieuId, gheIds });
      setHoldUntil(new Date(res.data.hetHanLuc).getTime());
      setExpired(false);
      toast.success('Đã giữ ghế lại thành công');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể giữ ghế');
    } finally {
      setRekolding(false);
    }
  };

  const handlePayment = async () => {
    if (!suatChieuId || gheIds.length === 0) {
      toast.error('Thiếu thông tin đặt vé');
      return;
    }

    if (expired) {
      toast.error('Phiên giữ ghế đã hết hạn. Vui lòng giữ ghế lại trước khi thanh toán.');
      return;
    }

    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      if (paymentMethod === 'PAYOS') {
        const res = await api.post('/payments/create', {
          suatChieuId,
          gheIds,
        });
        const paymentLinkData = res.data.data.paymentLink;
        setPayOSData({
          checkoutUrl: paymentLinkData.checkoutUrl,
          qrCode: paymentLinkData.qrCode,
          orderCode: paymentLinkData.orderCode,
        });
        setShowPayOSModal(true);
        startPolling(paymentLinkData.orderCode);
      } else {
        await api.post('/dat-ve', {
          suatChieuId,
          gheIds,
          phuongThuc: paymentMethod,
        });
        toast.success('Đặt vé thành công!');
        navigate('/history');
      }
    } catch (error) {
      const message = error.response?.data?.message || error.response?.data?.error || '';
      toast.error(message || 'Thanh toán thất bại');
      if (message.includes('hết hạn') || message.includes('đã được đặt')) {
        setExpired(true);
        setHoldUntil(null);
        setTimeLeft(0);
      }
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const paymentMethods = [
    { id: 'PAYOS', name: 'Ví điện tử PayOS (QR Code / Ngân hàng)', icon: 'payments' },
    { id: 'MOMO', name: 'Ví MoMo', icon: 'account_balance_wallet' },
    { id: 'ZALOPAY', name: 'ZaloPay', icon: 'account_balance_wallet' },
    { id: 'CARD', name: 'Thẻ tín dụng / Ghi nợ', icon: 'credit_card' },
    { id: 'ATM', name: 'Thẻ ATM nội địa', icon: 'payments' },
  ];

  return (
    <>
      <Header />
      <main className="pt-28 pb-24 min-h-screen bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {/* Countdown Timer */}
            {holdUntil && !expired && (
              <div className="bg-surface-container-low rounded-2xl border border-white/5 p-6 flex items-center gap-4">
                <span className="material-symbols-outlined text-[#DC2626] text-3xl">timer</span>
                <div className="flex-1">
                  <p className="text-sm text-secondary">Giữ ghế</p>
                  <p className="text-xs text-gray-500">Hoàn tất thanh toán trước khi hết thời gian giữ ghế</p>
                </div>
                <div className={`text-3xl font-black font-mono ${timeLeft < 60 ? 'text-[#DC2626] animate-pulse' : 'text-on-surface'}`}>
                  {formatTime(timeLeft)}
                </div>
              </div>
            )}

            {expired && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex items-center gap-4">
                <span className="material-symbols-outlined text-red-500 text-3xl">timer_off</span>
                <div className="flex-1">
                  <p className="text-sm font-bold text-red-500">Phiên giữ ghế đã hết hạn</p>
                  <p className="text-xs text-gray-400">Các ghế bạn chọn đã được nhả ra. Hãy giữ lại để tiếp tục thanh toán.</p>
                </div>
                <button
                  onClick={handleRehold}
                  disabled={reholding}
                  className="bg-[#DC2626] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {reholding ? 'Đang giữ...' : 'Giữ lại'}
                </button>
              </div>
            )}

            <section>
              <h3 className="font-headline text-2xl font-bold tracking-tight mb-6 text-on-surface">
                PHƯƠNG THỨC THANH TOÁN
              </h3>
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? 'bg-surface-container-high border-[#DC2626]'
                        : 'bg-surface-container-low border-white/5 hover:bg-surface-container-high'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="hidden"
                    />
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === method.id ? 'border-[#DC2626]' : 'border-secondary'
                      }`}
                    >
                      {paymentMethod === method.id && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#DC2626]"></div>
                      )}
                    </div>
                    <span className="material-symbols-outlined text-secondary">{method.icon}</span>
                    <span className="font-bold text-on-surface">{method.name}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <div>
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-card sticky top-28">
              <h3 className="font-headline text-xl font-bold mb-6 text-[#111827] border-b border-gray-200 pb-4">
                TÓM TẮT ĐƠN HÀNG
              </h3>

              {bookingInfo && (
                <div className="space-y-4 text-sm mb-6 border-b border-gray-200 pb-6">
                  <div className="flex justify-between">
                    <span className="text-secondary">Phim</span>
                    <span className="font-bold text-[#111827] text-right">{bookingInfo.phim?.tenPhim}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Suất</span>
                    <span className="font-bold text-[#111827]">
                      {new Date(bookingInfo.suatChieu?.thoiGianBatDau).toLocaleTimeString('vi-VN', {
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Ghế</span>
                    <span className="font-bold text-[#111827] text-right">
                      {bookingInfo.ghes.map((g) => g.tenGhe).join(', ')}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-3">Chi tiết giá</p>
                    {(() => {
                      const giaCoBan = bookingInfo.suatChieu?.giaSuatChieu || bookingInfo.phim?.giaCoBan || 0;
                      const ngayChieu = new Date(bookingInfo.suatChieu?.thoiGianBatDau);
                      const gioBatDau = ngayChieu.getHours();
                      const dsNgayLe = bookingInfo.ngayLes || [];
                      const apDungCuoiTuan = bookingInfo.suatChieu?.apDungPhuPhiCuoiTuan ?? true;
                      const apDungNgayLe = bookingInfo.suatChieu?.apDungPhuPhiNgayLe ?? true;
                      const apDungTheoGio = bookingInfo.suatChieu?.apDungPhuPhiTheoGio ?? true;
                      const phuPhiTime = apDungTheoGio ? tinhPhuPhiTheoGio(gioBatDau) : 0;

                      // Find holiday name
                      const target = new Date(ngayChieu);
                      target.setHours(0, 0, 0, 0);
                      const holiday = dsNgayLe.find(h => {
                        const hd = new Date(h.ngay);
                        hd.setHours(0, 0, 0, 0);
                        return target.getTime() === hd.getTime();
                      });

                      const phuPhiNgay = apDungNgayLe && holiday
                        ? 25000
                        : apDungCuoiTuan
                          ? tinhPhuPhiTheoNgay(ngayChieu)
                          : 0;
                      const phuPhiNgayLabel = holiday ? holiday.tenNgayLe
                        : phuPhiNgay > 0 ? 'Cuối tuần'
                        : '';
                      return (
                        <>
                          <div className="flex justify-between items-center py-1">
                            <span className="text-secondary text-xs">Giá cơ bản</span>
                            <span className="font-bold text-[#111827] text-xs">{giaCoBan.toLocaleString('vi-VN')}đ</span>
                          </div>
                          {phuPhiTime > 0 && (
                            <div className="flex justify-between items-center py-1">
                              <span className="text-secondary text-xs">Phụ phí giờ chiếu</span>
                              <span className="font-bold text-[#111827] text-xs">+{phuPhiTime.toLocaleString('vi-VN')}đ</span>
                            </div>
                          )}
                          {phuPhiNgay > 0 && (
                            <div className="flex justify-between items-center py-1">
                              <span className="text-secondary text-xs">Phụ phí ngày chiếu ({phuPhiNgayLabel})</span>
                              <span className="font-bold text-[#111827] text-xs">+{phuPhiNgay.toLocaleString('vi-VN')}đ</span>
                            </div>
                          )}
                          {bookingInfo.ghes.map((g) => (
                            <div key={g.id} className="flex justify-between items-center py-1">
                              <span className="text-secondary text-xs">
                                {g.tenGhe}
                                {g.phuPhi > 0 && (
                                  <span className="text-[#DC2626] ml-1">({g.loaiGhe})</span>
                                )}
                              </span>
                              <span className="font-bold text-[#111827] text-xs">
                                {tinhGiaVe(giaCoBan, g.loaiGhe, gioBatDau, ngayChieu, dsNgayLe, apDungCuoiTuan, apDungNgayLe, apDungTheoGio).toLocaleString('vi-VN')}đ
                              </span>
                            </div>
                          ))}
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {!bookingInfo && (
                <div className="space-y-4 text-sm mb-6 border-b border-gray-200 pb-6">
                  <li className="flex justify-between">
                    <span className="text-secondary">Ghế</span>
                    <span className="font-bold text-[#111827]">{gheIds.length} ghế</span>
                  </li>
                </div>
              )}

              <div className="space-y-4 text-sm mb-8">
                <li className="flex justify-between items-center">
                  <span className="text-secondary">Tạm tính</span>
                  <span className="font-bold text-[#111827]">{total.toLocaleString('vi-VN')}đ</span>
                </li>
                <li className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-lg font-bold text-[#111827]">Tổng cộng</span>
                  <span className="font-black text-3xl text-[#DC2626]">
                    {total.toLocaleString('vi-VN')}đ
                  </span>
                </li>
              </div>

              <button
                onClick={handlePayment}
                disabled={submitting || expired}
                className={`w-full text-center font-bold py-4 rounded-xl transition-colors shadow-lg shadow-red-500/10 disabled:opacity-50 ${
                  expired
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-[#DC2626] text-white hover:bg-primary-hover'
                }`}
              >
                {submitting ? 'ĐANG XỬ LÝ...' : expired ? 'HẾT HẠN - GIỮ LẠI' : 'THANH TOÁN'}
              </button>

              <p className="text-center text-[10px] text-secondary mt-4 px-4">
                Bằng việc bấm "Thanh toán", bạn đã đồng ý với các điều khoản sử dụng của Noir Cinema.
              </p>
            </div>
          </div>
        </div>
      </main>
      {showPayOSModal && payOSData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-8 max-w-[420px] w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="text-center mb-6">
              <h4 className="font-headline text-xl font-bold text-[#111827] mb-1">
                Thanh toán qua PayOS
              </h4>
              <p className="text-secondary text-xs">
                Mở ứng dụng Ngân hàng quét mã QR để thanh toán
              </p>
            </div>

            {/* QR Code */}
            <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center border border-gray-100 shadow-sm mb-6 mx-auto w-[240px] h-[240px] relative group">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(payOSData.qrCode)}`}
                alt="PayOS QR Code"
                className="w-[200px] h-[200px] object-contain transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#DC2626]/0 via-[#DC2626]/5 to-[#DC2626]/0 pointer-events-none animate-pulse"></div>
            </div>

            {/* Details */}
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 space-y-3 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary text-xs">Mã đơn hàng</span>
                <span className="font-bold text-[#111827] font-mono text-xs">{payOSData.orderCode}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary text-xs">Số tiền</span>
                <span className="font-black text-lg text-[#DC2626]">{total.toLocaleString('vi-VN')} đ</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-secondary text-xs">Trạng thái</span>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-600">
                  <span className="w-2 h-2 rounded-full bg-yellow-600 animate-ping"></span>
                  <span>Đang chờ thanh toán...</span>
                </div>
              </div>
              {!expired && timeLeft > 0 && (
                <div className="flex justify-between items-center pt-2 border-t border-gray-200 text-xs">
                  <span className="text-secondary">Thời gian giữ ghế còn lại</span>
                  <span className="font-bold font-mono text-[#DC2626]">{formatTime(timeLeft)}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <a
                href={payOSData.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-[#DC2626] text-white font-bold py-3.5 rounded-xl hover:bg-primary-hover transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/10 text-sm"
              >
                <span className="material-symbols-outlined text-sm">open_in_new</span>
                Mở trang thanh toán PayOS
              </a>
              {payOSData.checkoutUrl.includes('/history') && (
                <button
                  type="button"
                  onClick={async () => {
                     try {
                       await api.post(`/payments/mock-success/${payOSData.orderCode}`);
                       toast.success('Giả lập thanh toán thành công!');
                     } catch (err) {
                       toast.error('Lỗi khi giả lập thanh toán');
                     }
                  }}
                  className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all text-sm flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">construction</span>
                  Giả lập thanh toán thành công (MOCK)
                </button>
              )}
              <button
                onClick={() => {
                  if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
                  setShowPayOSModal(false);
                  toast.error('Đã đóng QR thanh toán');
                }}
                className="w-full text-center bg-gray-100 hover:bg-gray-200 text-[#111827] font-bold py-3 rounded-xl transition-all text-sm"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
};

export default PaymentPage;