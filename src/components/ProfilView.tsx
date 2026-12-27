import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Info,
  LogOut,
  RefreshCw,
  User,
  Users,
} from 'lucide-react';
import { STUDENT_GRADES } from '../data/schoolData';
import { UserProfile, UserRole } from '../types';

interface ProfilViewProps {
  user: UserProfile;
  onSwitchRole: (role: UserRole) => void;
  onLogout: () => void;
}

export const ProfilView: React.FC<ProfilViewProps> = ({
  user,
  onSwitchRole,
  onLogout,
}) => {
  const [openSection, setOpenSection] = useState<'pribadi' | 'wali' | 'sekolah' | null>(null);

  const avgScore = (
    STUDENT_GRADES.reduce((acc, g) => acc + g.score, 0) / STUDENT_GRADES.length
  ).toFixed(1);

  const toggleSection = (sec: 'pribadi' | 'wali' | 'sekolah') => {
    setOpenSection((prev) => (prev === sec ? null : sec));
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900">Profil &amp; Akademik</h1>
          <p className="text-xs text-slate-500">SMPN 21 Arjawinangun</p>
        </div>

        <button
          type="button"
          onClick={() => onSwitchRole(user.role === 'siswa' ? 'guru' : 'siswa')}
          className="min-h-[38px] px-3 py-1.5 bg-white border border-slate-200/80 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5 shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Mode {user.role === 'siswa' ? 'Guru' : 'Siswa'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Left: Compact Profile Card + Accordion + Logout */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-full bg-[#16467A] text-white font-extrabold text-lg flex items-center justify-center shrink-0">
              {user.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                {user.name}
              </h2>
              <p className="text-xs font-mono text-slate-500 tabular-nums truncate mt-0.5">
                {user.role === 'guru' ? 'NIP' : 'NIS'} : {user.nisOrNip}
              </p>
              <p className="text-xs font-semibold text-[#1F6FEB] mt-0.5 truncate">
                {user.className} · SMPN 21 Arjawinangun
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            <div>
              <button
                type="button"
                onClick={() => toggleSection('pribadi')}
                className="w-full min-h-[48px] px-4 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <User className="w-4 h-4 text-[#1F6FEB]" />
                  <span>Data Pribadi</span>
                </span>
                {openSection === 'pribadi' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {openSection === 'pribadi' && (
                <div className="px-4 pb-3 pt-1 text-xs text-slate-600 space-y-1">
                  <p>{user.email}</p>
                  <p className="tabular-nums">{user.phone}</p>
                  <p>{user.address}</p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleSection('wali')}
                className="w-full min-h-[48px] px-4 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <Users className="w-4 h-4 text-[#22A06B]" />
                  <span>{user.role === 'guru' ? 'Tugas Tambahan' : 'Orang Tua / Wali'}</span>
                </span>
                {openSection === 'wali' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {openSection === 'wali' && (
                <div className="px-4 pb-3 pt-1 text-xs text-slate-600 space-y-1">
                  <p className="font-medium text-slate-800">{user.parentName}</p>
                  <p className="tabular-nums">Kontak: {user.phone}</p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleSection('sekolah')}
                className="w-full min-h-[48px] px-4 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <Info className="w-4 h-4 text-amber-600" />
                  <span>Tentang Sekolah</span>
                </span>
                {openSection === 'sekolah' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {openSection === 'sekolah' && (
                <div className="px-4 pb-3 pt-1 text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-800">SMP Negeri 21 Arjawinangun</p>
                  <p>Jl. Pahlawan No. 1, Arjawinangun, Kab. Cirebon 45162</p>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full min-h-[44px] bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>

        {/* Right: Compact Nilai Saya */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2.5 mb-1 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#1F6FEB]" />
                <h2 className="text-sm font-bold text-slate-900">Nilai Saya · Semester 1</h2>
              </div>
              <span className="text-xs font-bold text-[#22A06B] tabular-nums inline-flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                Rata-rata {avgScore.replace('.', ',')}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {STUDENT_GRADES.map((grade) => (
                <div
                  key={grade.subject}
                  className="py-2 flex items-center justify-between gap-3"
                >
                  <p className="text-xs sm:text-sm font-medium text-slate-800 truncate">
                    {grade.subject}
                  </p>
                  <span className="text-xs sm:text-sm font-bold text-[#22A06B] tabular-nums shrink-0">
                    {grade.score} ({grade.predicate})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
