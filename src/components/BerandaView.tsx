import React from 'react';
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Megaphone,
  Users,
} from 'lucide-react';
import {
  AnnouncementItem,
  AttendanceRecord,
  ClassRosterStudent,
  ScheduleSlot,
  TabId,
  UserProfile,
} from '../types';
import { SCHOOL_IMAGES } from '../data/schoolData';
import { ImageWithFallback } from './ImageWithFallback';
import { TodayIndoInfo } from '../utils/dateUtils';

interface BerandaViewProps {
  user: UserProfile;
  todayInfo: TodayIndoInfo;
  todayAttendance?: AttendanceRecord;
  roster: ClassRosterStudent[];
  todaySchedule: ScheduleSlot[];
  announcements: AnnouncementItem[];
  unreadCount: number;
  onNavigate: (tab: TabId) => void;
  onQuickCheckIn: () => void;
  onOpenAnnouncement: (item: AnnouncementItem) => void;
  onOpenNotifications: () => void;
}

export const BerandaView: React.FC<BerandaViewProps> = ({
  user,
  todayInfo,
  todayAttendance,
  roster,
  todaySchedule,
  announcements,
  unreadCount,
  onNavigate,
  onQuickCheckIn,
  onOpenAnnouncement,
  onOpenNotifications,
}) => {
  const firstName = user.name.split(' ')[0];
  const activeLessons = todaySchedule.filter((s) => !s.isBreak);

  const rosterStats = roster.reduce(
    (acc, s) => {
      acc[s.status] += 1;
      return acc;
    },
    { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 }
  );

  const quickActions = [
    {
      label: 'Presensi',
      icon: ClipboardCheck,
      iconColor: 'text-[#22A06B]',
      bgColor: 'bg-emerald-50',
      action: () => onNavigate('presensi'),
    },
    {
      label: 'Jadwal',
      icon: CalendarDays,
      iconColor: 'text-[#1F6FEB]',
      bgColor: 'bg-blue-50',
      action: () => onNavigate('jadwal'),
    },
    {
      label: 'Pengumuman',
      icon: Megaphone,
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      action: () => onNavigate('pengumuman'),
    },
    {
      label: 'Nilai & Profil',
      icon: GraduationCap,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      action: () => onNavigate('profil'),
    },
  ];

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="w-10 h-10 rounded-full bg-[#16467A] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm"
            aria-label="Lihat profil"
          >
            {user.name
              .split(' ')
              .slice(0, 2)
              .map((n) => n[0])
              .join('')}
          </button>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate leading-tight">
              Halo, {firstName}
            </h1>
            <p className="text-xs text-slate-500 truncate">
              {user.className} · SMPN 21 Arjawinangun
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Buka pengumuman penting"
          className="relative min-w-[44px] min-h-[44px] rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#1F6FEB] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Top Row: Compact Campus Hero + Role-Aware Status Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#16467A] h-28 sm:h-32">
          <ImageWithFallback
            src={SCHOOL_IMAGES.campusBanner}
            alt="Gedung SMPN 21 Arjawinangun"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2F57]/90 via-[#16467A]/65 to-transparent flex flex-col justify-end p-4">
            <p className="text-[11px] font-medium text-blue-100">
              {todayInfo.fullLabel}
            </p>
            <h2 className="text-sm sm:text-base font-extrabold text-white leading-snug">
              SMPN 21 Arjawinangun · Cerdas &amp; Berkarakter
            </h2>
          </div>
        </div>

        {user.role === 'guru' ? (
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#22A06B] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500">Rekap Kelas 8A Hari Ini</p>
                <p className="text-xs sm:text-sm font-bold text-slate-900 tabular-nums truncate">
                  <span className="text-[#22A06B]">H:{rosterStats.Hadir}</span>
                  {' · '}
                  <span className="text-amber-600">I:{rosterStats.Izin}</span>
                  {' · '}
                  <span className="text-sky-600">S:{rosterStats.Sakit}</span>
                  {' · '}
                  <span className="text-rose-600">A:{rosterStats.Alpa}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('presensi')}
              className="min-h-[44px] px-3.5 py-2 bg-[#1F6FEB] hover:bg-[#195BC4] active:scale-[0.98] text-white text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <span>Kelola</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  todayAttendance
                    ? 'bg-emerald-50 text-[#22A06B]'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                {todayAttendance ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Clock className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500">Presensi Hari Ini</p>
                <p className="text-sm font-bold text-slate-900 truncate">
                  {todayAttendance
                    ? `${todayAttendance.status} · ${todayAttendance.checkInTime}`
                    : 'Belum Tercatat'}
                </p>
              </div>
            </div>

            {todayAttendance ? (
              <button
                type="button"
                onClick={() => onNavigate('presensi')}
                className="min-h-[44px] px-3.5 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
              >
                <span>Detail</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onQuickCheckIn}
                className="min-h-[44px] px-4 py-2 bg-[#1F6FEB] hover:bg-[#195BC4] active:scale-[0.98] text-white text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0"
              >
                Catat Hadir
              </button>
            )}
          </div>
        )}
      </div>

      {/* Minimalist 4-Item Menu Strip */}
      <div className="grid grid-cols-4 gap-2.5">
        {quickActions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="bg-white hover:bg-blue-50/30 border border-slate-200/80 rounded-xl py-2.5 px-1.5 min-h-[68px] flex flex-col items-center justify-center text-center transition-colors active:scale-[0.98]"
            >
              <div className={`w-8 h-8 rounded-lg ${item.bgColor} ${item.iconColor} flex items-center justify-center mb-1.5`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-slate-800 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Compact 2-Column Overview: Jadwal Hari Ini & Pengumuman Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Jadwal Hari Ini */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-bold text-slate-900">
              {todayInfo.isSunday ? 'Jadwal Senin Mendatang' : 'Jadwal Hari Ini'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('jadwal')}
              className="text-xs font-semibold text-[#1F6FEB] hover:underline min-h-[36px] px-1 flex items-center"
            >
              Semua
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {activeLessons.slice(0, 4).map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => onNavigate('jadwal')}
                className="w-full py-2 flex items-center justify-between gap-2.5 text-left hover:bg-slate-50/70 rounded-lg px-1.5 -mx-1.5 transition-colors min-h-[44px]"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                    {slot.subject}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {slot.room} · {slot.teacher}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1F6FEB] tabular-nums whitespace-nowrap shrink-0">
                  {slot.timeStart}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Pengumuman Terbaru */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-bold text-slate-900">Pengumuman Terbaru</h2>
            <button
              type="button"
              onClick={() => onNavigate('pengumuman')}
              className="text-xs font-semibold text-[#1F6FEB] hover:underline min-h-[36px] px-1 flex items-center"
            >
              Semua
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {announcements.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenAnnouncement(item)}
                className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 rounded-lg px-1.5 -mx-1.5 transition-colors min-h-[52px]"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-slate-500">
                    {item.category} · {item.dateLabel}
                  </p>
                  <h3 className="text-xs sm:text-sm font-semibold text-slate-900 truncate mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
