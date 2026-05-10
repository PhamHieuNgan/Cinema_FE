import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState('momo');

  return (
    <>
      <Header />
      <main className="pt-28 pb-24 min-h-screen bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Combo & Payment Methods */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Combo Selection */}
            <section>
              <h3 className="font-headline text-2xl font-bold tracking-tight mb-6 text-on-surface">CHỌN COMBO</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Combo Solo', desc: '1 Bắp lớn + 1 Nước ngọt', price: '85.000đ' },
                  { name: 'Combo Couple', desc: '1 Bắp lớn + 2 Nước ngọt', price: '105.000đ' }
                ].map((combo, idx) => (
                  <div key={idx} className="bg-surface-container-low border border-white/5 rounded-2xl p-6 flex justify-between items-center hover:bg-surface-container-high transition-colors cursor-pointer">
                    <div>
                      <h4 className="font-bold text-on-surface mb-1">{combo.name}</h4>
                      <p className="text-xs text-secondary">{combo.desc}</p>
                      <p className="text-[#E50914] font-bold mt-2">{combo.price}</p>
                    </div>
                    <button className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-secondary hover:text-white hover:bg-primary-container transition-all">
                      <span className="material-symbols-outlined text-[20px]">add</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Payment Methods */}
            <section>
              <h3 className="font-headline text-2xl font-bold tracking-tight mb-6 text-on-surface">PHƯƠNG THỨC THANH TOÁN</h3>
              <div className="space-y-4">
                {[
                  { id: 'momo', name: 'Ví MoMo', icon: 'account_balance_wallet' },
                  { id: 'zalopay', name: 'ZaloPay', icon: 'account_balance_wallet' },
                  { id: 'card', name: 'Thẻ tín dụng / Ghi nợ', icon: 'credit_card' },
                  { id: 'atm', name: 'Thẻ ATM nội địa', icon: 'payments' }
                ].map(method => (
                  <label 
                    key={method.id} 
                    className={`flex items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === method.id 
                        ? 'bg-surface-container-high border-[#E50914]' 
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
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === method.id ? 'border-[#E50914]' : 'border-secondary'
                    }`}>
                      {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-[#E50914]"></div>}
                    </div>
                    <span className="material-symbols-outlined text-secondary">{method.icon}</span>
                    <span className="font-bold text-on-surface">{method.name}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div>
            <div className="bg-surface-container-low rounded-3xl p-8 border border-white/5 sticky top-28">
              <h3 className="font-headline text-xl font-bold mb-6 text-on-surface border-b border-white/5 pb-4">TÓM TẮT ĐƠN HÀNG</h3>
              
              <div className="flex gap-4 mb-6">
                <div className="w-24 aspect-[2/3] rounded-lg overflow-hidden shrink-0">
                  <img src="/posterphim/dune.jpg" alt="Poster" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-lg leading-tight mb-2">DUNE: HÀNH TINH CÁT</h4>
                  <p className="text-xs text-secondary mb-1">Cine Première</p>
                  <p className="text-xs text-secondary">Rạp 3</p>
                </div>
              </div>

              <ul className="space-y-4 text-sm mb-6 border-b border-white/5 pb-6">
                <li className="flex justify-between">
                  <span className="text-secondary">Thời gian</span>
                  <span className="font-bold text-on-surface">19:30 - 10/10/2026</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-secondary">Ghế</span>
                  <span className="font-bold text-on-surface">G10, G11</span>
                </li>
              </ul>

              <ul className="space-y-4 text-sm mb-8">
                <li className="flex justify-between items-center">
                  <span className="text-secondary">Vé (2x)</span>
                  <span className="font-bold text-on-surface">240.000đ</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-secondary">Combo Couple</span>
                  <span className="font-bold text-on-surface">105.000đ</span>
                </li>
                <li className="flex justify-between items-center pt-4 border-t border-white/5">
                  <span className="text-lg font-bold text-on-surface">Tổng cộng</span>
                  <span className="font-black text-3xl text-[#E50914]">345.000đ</span>
                </li>
              </ul>

              <Link 
                to="/history" 
                className="block w-full text-center bg-[#E50914] text-white font-bold py-4 rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-900/30"
              >
                THANH TOÁN
              </Link>
              
              <p className="text-center text-[10px] text-secondary mt-4 px-4">
                Bằng việc bấm "Thanh toán", bạn đã đồng ý với các điều khoản sử dụng của Cine Première.
              </p>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
};

export default PaymentPage;
