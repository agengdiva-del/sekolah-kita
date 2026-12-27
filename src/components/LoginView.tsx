import React, { useState } from 'react';
import { Eye, EyeOff, Lock, User, ArrowRight, GraduationCap, ShieldCheck } from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';
import { SCHOOL_IMAGES } from '../data/schoolData';
import { ImageWithFallback } from './ImageWithFallback';
import { UserRole } from '../types';

interface LoginViewProps {
  onLogin: (role: UserRole, identifier: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [identifier, setIdentifier] = useState('242508014');
  const [password, setPassword] = useState('smpn21arj2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError('Mohon isi NIS / NIP / Email dan kata sandi terlebih dahulu.');
      return;
    }
    setError('');
    const detectedRole: UserRole =
      identifier.toLowerCase().includes('guru') ||
      identifier.toLowerCase().includes('siti') ||
      identifier.startsWith('1986')
        ? 'guru'
        : 'siswa';
    onLogin(detectedRole, identifier.trim());
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F7FB] flex flex-col lg:grid lg:grid-cols-12">
      {/* Desktop Left Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-7 relative overflow-hidden bg-[#16467A] text-white flex-col justify-between p-10">
        <ImageWithFallback
          src={SCHOOL_IMAGES.campusBanner}
          alt="Gedung SMPN 21 Arjawinangun"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2C52] via-[#16467A]/80 to-[#16467A]/70" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-xl shadow-sm">
            <SchoolLogo size={36} />
          </div>
          <div>
            <p className="text-base font-bold tracking-tight">SMPN 21 Arjawinangun</p>
            <p className="text-xs text-blue-100">Kabupaten Cirebon · Jawa Barat</p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg my-auto">
          <h1 className="text-3xl font-extrabold tracking-tight leading-tight mb-3 text-balance">
            Portal Akademik &amp; Presensi SMPN 21 Arjawinangun
          </h1>
          <p className="text-sm text-blue-100 leading-relaxed mb-6">
            Akses presensi harian, jadwal pelajaran, dan pengumuman resmi sekolah dalam satu tampilan yang ringkas dan cepat.
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
            <div>
              <p className="text-xl font-bold tabular-nums">1.080+</p>
              <p className="text-xs text-blue-100">Siswa Aktif</p>
            </div>
            <div>
              <p className="text-xl font-bold tabular-nums">30</p>
              <p className="text-xs text-blue-100">Rombel</p>
            </div>
            <div>
              <p className="text-xl font-bold">Akreditasi A</p>
              <p className="text-xs text-blue-100">Standar Nasional</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-blue-200">
          SMPN 21 Arjawinangun · Cerdas · Berkarakter · Berprestasi
        </p>
      </div>

      {/* Form Panel */}
      <div className="flex-1 lg:col-span-5 flex flex-col justify-between bg-white lg:bg-[#F4F7FB]">
        <div className="flex-1 flex flex-col justify-center px-5 py-6 sm:px-8 max-w-md w-full mx-auto">
          <div className="flex flex-col items-center text-center mb-5">
            <div className="mb-2.5 p-2 bg-blue-50/80 rounded-2xl border border-blue-100">
              <SchoolLogo size={42} />
            </div>
            <h1 className="text-xl font-extrabold text-[#16467A] tracking-tight">
              SMPN 21 Arjawinangun
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Satu Aplikasi untuk Pendidikan yang Lebih Baik
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor="login-identifier" className="block text-xs font-semibold text-slate-600 mb-1">
                Email / NIS / NIP
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Masukkan NIS, NIP, atau Email"
                  className="w-full min-h-[44px] pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-slate-600 mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full min-h-[44px] pl-10 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            {forgotNotice && (
              <p className="text-xs text-slate-600 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2">
                Hubungi Wali Kelas atau Tata Usaha SMPN 21 Arjawinangun untuk reset kata sandi.
              </p>
            )}

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer min-h-[40px]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#1F6FEB] focus:ring-[#1F6FEB]"
                />
                <span>Ingat saya</span>
              </label>
              <button
                type="button"
                onClick={() => setForgotNotice(!forgotNotice)}
                className="text-xs font-semibold text-[#1F6FEB] hover:underline min-h-[40px] px-1"
              >
                Lupa kata sandi?
              </button>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] bg-[#1F6FEB] hover:bg-[#195BC4] active:scale-[0.99] text-white font-semibold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Masuk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-200">
            <p className="text-[11px] font-medium text-slate-500 text-center mb-2.5">
              Masuk cepat akun demo
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onLogin('siswa', '242508014')}
                className="min-h-[44px] px-3 py-2 bg-white border border-slate-200 hover:border-[#1F6FEB] rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-[#1F6FEB]" />
                <span>Siswa</span>
              </button>
              <button
                type="button"
                onClick={() => onLogin('guru', '19860412 201001 2 014')}
                className="min-h-[44px] px-3 py-2 bg-white border border-slate-200 hover:border-[#22A06B] rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#22A06B]" />
                <span>Wali Kelas</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:hidden relative h-16 overflow-hidden">
          <ImageWithFallback
            src={SCHOOL_IMAGES.campusBanner}
            alt="SMPN 21 Arjawinangun"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16467A]/90 via-[#16467A]/60 to-transparent flex items-end justify-center pb-2 px-4">
            <p className="text-[11px] font-medium text-white text-center">
              Cerdas · Berkarakter · Berprestasi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
