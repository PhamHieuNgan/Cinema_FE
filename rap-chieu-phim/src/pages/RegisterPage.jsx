import React from 'react';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative bg-surface overflow-hidden py-12">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/posterphim/harryposter.jpg"
          alt="Cinema Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/40"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6 py-10 bg-surface-container-high/60 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <Link to="/">
            <h1 className="text-3xl font-black italic text-[#E50914] tracking-tighter font-['Epilogue'] mb-2">CINE PREMIÈRE</h1>
          </Link>
          <p className="text-secondary font-body">Tạo tài khoản thành viên mới</p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-on-surface mb-2 font-label">Họ và tên</label>
            <input
              type="text"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="Nguyễn Văn A"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-on-surface mb-2 font-label">Email</label>
            <input
              type="email"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-on-surface mb-2 font-label">Số điện thoại</label>
            <input
              type="tel"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="0912 345 678"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-on-surface mb-2 font-label">Mật khẩu</label>
            <input
              type="password"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-on-surface mb-2 font-label">Xác nhận mật khẩu</label>
            <input
              type="password"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#E50914] text-white font-bold py-4 rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-900/20 mt-4"
          >
            ĐĂNG KÝ
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-secondary">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-[#E50914] font-bold hover:underline">
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
