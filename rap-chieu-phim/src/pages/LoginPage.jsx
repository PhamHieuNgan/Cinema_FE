import React from 'react';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative bg-surface overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/posterphim/hanhtinhcat2.jpg"
          alt="Cinema Background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/40"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6 py-12 bg-surface-container-high/60 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <Link to="/">
            <h1 className="text-3xl font-black italic text-[#E50914] tracking-tighter font-['Epilogue'] mb-2">CINE PREMIÈRE</h1>
          </Link>
          <p className="text-secondary font-body">Đăng nhập để trải nghiệm điện ảnh</p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-on-surface mb-2 font-label">Email / Số điện thoại</label>
            <input
              type="text"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="Nhập email hoặc số điện thoại..."
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-bold text-on-surface font-label">Mật khẩu</label>
              <a href="#" className="text-xs text-[#E50914] hover:underline">Quên mật khẩu?</a>
            </div>
            <input
              type="password"
              className="w-full bg-surface-container-lowest/50 border border-white/5 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-[#E50914] transition-colors placeholder:text-neutral-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#E50914] text-white font-bold py-4 rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-900/20"
          >
            ĐĂNG NHẬP
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-secondary">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="text-[#E50914] font-bold hover:underline">
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
