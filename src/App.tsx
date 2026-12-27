import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Home,
  Megaphone,
  User,
  X,
} from 'lucide-react';
import {
  DEMO_USERS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ATTENDANCE_HISTORY,
  INITIAL_CLASS_ROSTER,
  SCHEDULES_BY_CLASS,
} from './data/schoolData';
import {
  AnnouncementItem,
  AttendanceRecord,
  AttendanceStatus,
  ClassRosterStudent,
  TabId,
  UserProfile,
  UserRole,
} from './types';
import { formatCurrentWibTime, getTodayIndoInfo } from './utils/dateUtils';
import { SchoolLogo } from './components/SchoolLogo';
import { LoginView } from './components/LoginView';
import { BerandaView } from './components/BerandaView';
import { PresensiView } from './components/PresensiView';
import { JadwalView } from './components/JadwalView';
import { PengumumanView } from './components/PengumumanView';
import { ProfilView } from './components/ProfilView';
import { ImageWithFallback } from './components/ImageWithFallback';

const STORAGE_KEYS = {
  todayAttendance: 'smpn21_today_attendance_v1',
  history: 'smpn21_attendance_history_v1',
  roster: 'smpn21_class_roster_v1',
  announcements: 'smpn21_announcements_v1',
  savedIds: 'smpn21_saved_announcements_v1',
  role: 'smpn21_user_role_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const todayInfo = useMemo(() => getTodayIndoInfo(), []);

  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>(() =>
    readStorage<UserRole>(STORAGE_KEYS.role, 'siswa')
  );
  const [activeTab, setActiveTab] = useState<TabId>('beranda');

  const [todayRecord, setTodayRecord] = useState<AttendanceRecord | undefined>(() => {
    const stored = readStorage<AttendanceRecord | undefined>(
      STORAGE_KEYS.todayAttendance,
      undefined
    );
    return stored && stored.date === todayInfo.isoDate ? stored : undefined;
  });
  const [history] = useState<AttendanceRecord[]>(() =>
    readStorage<AttendanceRecord[]>(STORAGE_KEYS.history, INITIAL_ATTENDANCE_HISTORY)
  );
  const [roster, setRoster] = useState<ClassRosterStudent[]>(() =>
    readStorage<ClassRosterStudent[]>(STORAGE_KEYS.roster, INITIAL_CLASS_ROSTER)
  );
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() =>
    readStorage<AnnouncementItem[]>(STORAGE_KEYS.announcements, INITIAL_ANNOUNCEMENTS)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedIds, ['ann-1'])
  );

  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementItem | null>(null);
  const [showNotifSheet, setShowNotifSheet] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentUser: UserProfile = DEMO_USERS[userRole];

  useEffect(() => {
    try {
      if (todayRecord) {
        localStorage.setItem(STORAGE_KEYS.todayAttendance, JSON.stringify(todayRecord));
      } else {
        localStorage.removeItem(STORAGE_KEYS.todayAttendance);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [todayRecord]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.roster, JSON.stringify(roster));
    } catch {
      // Ignore storage quota issues
    }
  }, [roster]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.announcements, JSON.stringify(announcements));
    } catch {
      // Ignore storage quota issues
    }
  }, [announcements]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedIds, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.role, JSON.stringify(userRole));
    } catch {
      // Ignore storage quota issues
    }
  }, [userRole]);

  // Keyboard Escape handler for top-level modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedAnnouncement) setSelectedAnnouncement(null);
        else if (showNotifSheet) setShowNotifSheet(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAnnouncement, showNotifSheet]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleCheckIn = () => {
    const timeStr = formatCurrentWibTime();
    const newRec: AttendanceRecord = {
      id: `att-${todayInfo.isoDate}`,
      date: todayInfo.isoDate,
      dateLabel: todayInfo.shortLabel,
      checkInTime: timeStr,
      status: 'Hadir',
      verifiedBy: 'Presensi Mandiri Aplikasi',
    };
    setTodayRecord(newRec);
    setRoster((prev) =>
      prev.map((s) =>
        s.nis === '242508014' ? { ...s, status: 'Hadir', time: timeStr, note: undefined } : s
      )
    );
    showToast(`Presensi hadir dicatat (${timeStr}).`);
  };

  const handleSubmitLeave = (status: 'Izin' | 'Sakit', note: string) => {
    const newRec: AttendanceRecord = {
      id: `att-${todayInfo.isoDate}`,
      date: todayInfo.isoDate,
      dateLabel: todayInfo.shortLabel,
      checkInTime: '-',
      status,
      note,
      verifiedBy: 'Menunggu Verifikasi Wali Kelas',
    };
    setTodayRecord(newRec);
    setRoster((prev) =>
      prev.map((s) =>
        s.nis === '242508014' ? { ...s, status, time: '-', note } : s
      )
    );
    showToast(`Pengajuan ${status} dikirim ke Wali Kelas 8A.`);
  };

  const handleUpdateRosterStatus = (studentId: string, status: AttendanceStatus) => {
    const timeStr = status === 'Hadir' ? formatCurrentWibTime() : '-';
    setRoster((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, status, time: timeStr } : s))
    );
    showToast('Kehadiran kelas 8A diperbarui.');
  };

  const handleExportRosterCsv = () => {
    try {
      const header = 'No,NIS,Nama Siswa,Jenis Kelamin,Status,Waktu,Catatan';
      const rows = roster.map((s, idx) =>
        [
          idx + 1,
          s.nis,
          `"${s.name.replace(/"/g, '""')}"`,
          s.gender,
          s.status,
          s.time,
          `"${(s.note || '').replace(/"/g, '""')}"`,
        ].join(',')
      );
      const csv = [header, ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `rekap-presensi-8a-${todayInfo.isoDate}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Rekap presensi Kelas 8A diunduh (CSV).');
    } catch {
      showToast('Ekspor CSV tidak didukung pada perangkat ini.');
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddAnnouncement = (
    item: Omit<AnnouncementItem, 'id' | 'dateLabel' | 'author'>
  ) => {
    const created: AnnouncementItem = {
      ...item,
      id: `ann-${Date.now()}`,
      dateLabel: todayInfo.announcementDate,
      author: currentUser.name,
    };
    setAnnouncements((prev) => [created, ...prev]);
    showToast('Pengumuman baru diterbitkan.');
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((item) => item.id !== id));
    setSavedIds((prev) => prev.filter((saved) => saved !== id));
    if (selectedAnnouncement?.id === id) setSelectedAnnouncement(null);
    showToast('Pengumuman dihapus.');
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setActiveTab('beranda');
    showToast(`Selamat datang, ${DEMO_USERS[role].name}`);
  };

  const handleSwitchRole = (role: UserRole) => {
    setUserRole(role);
    showToast(`Mode ${role === 'guru' ? 'Wali Kelas' : 'Siswa'} aktif.`);
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={(role) => handleLogin(role)} />;
  }

  const todaySchedule =
    SCHEDULES_BY_CLASS['8A'].find((d) => d.dayKey === todayInfo.scheduleDayKey)?.slots || [];

  const navItems: {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'presensi', label: 'Presensi', icon: ClipboardCheck },
    { id: 'jadwal', label: 'Jadwal', icon: CalendarDays },
    { id: 'pengumuman', label: 'Info', icon: Megaphone },
    { id: 'profil', label: 'Profil', icon: User },
  ];

  const importantAnnouncements = announcements.filter((a) => a.isImportant);

  return (
    <div className="min-h-[100dvh] bg-[#F4F7FB] text-slate-900 flex flex-col lg:flex-row">
      {/* Compact Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-56 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200/80 z-30">
        <div className="px-4 py-4 border-b border-slate-100 flex items-center gap-2.5">
          <SchoolLogo size={32} />
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#16467A] leading-tight truncate">
              SMPN 21 Arjawinangun
            </p>
            <p className="text-[11px] text-slate-500 truncate">Portal Sekolah</p>
          </div>
        </div>

        <nav className="flex-1 p-2.5 space-y-1" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const desktopLabel = item.id === 'pengumuman' ? 'Pengumuman' : item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full min-h-[42px] px-3 py-2 rounded-xl flex items-center gap-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-blue-50 text-[#1F6FEB]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#1F6FEB]' : 'text-slate-400'}`} />
                <span>{desktopLabel}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab('profil')}
            className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 text-left transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#16467A] text-white text-xs font-bold flex items-center justify-center shrink-0">
              {currentUser.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('')}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{currentUser.className}</p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area — Safe Area Aware for Android APK */}
      <main className="flex-1 lg:pl-56 pt-safe pb-20 lg:pb-6">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-5 lg:px-7 py-3.5 sm:py-5">
          {activeTab === 'beranda' && (
            <BerandaView
              user={currentUser}
              todayInfo={todayInfo}
              todayAttendance={todayRecord}
              roster={roster}
              todaySchedule={todaySchedule}
              announcements={announcements}
              unreadCount={importantAnnouncements.length}
              onNavigate={setActiveTab}
              onQuickCheckIn={handleCheckIn}
              onOpenAnnouncement={(item) => setSelectedAnnouncement(item)}
              onOpenNotifications={() => setShowNotifSheet(true)}
            />
          )}

          {activeTab === 'presensi' && (
            <PresensiView
              user={currentUser}
              todayInfo={todayInfo}
              todayRecord={todayRecord}
              history={history}
              roster={roster}
              onCheckIn={handleCheckIn}
              onSubmitLeave={handleSubmitLeave}
              onUpdateRosterStatus={handleUpdateRosterStatus}
              onExportCsv={handleExportRosterCsv}
            />
          )}

          {activeTab === 'jadwal' && <JadwalView todayInfo={todayInfo} />}

          {activeTab === 'pengumuman' && (
            <PengumumanView
              user={currentUser}
              announcements={announcements}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onOpenDetail={(item) => setSelectedAnnouncement(item)}
              onAddAnnouncement={handleAddAnnouncement}
              onDeleteAnnouncement={handleDeleteAnnouncement}
            />
          )}

          {activeTab === 'profil' && (
            <ProfilView
              user={currentUser}
              onSwitchRole={handleSwitchRole}
              onLogout={() => setIsAuthenticated(false)}
            />
          )}
        </div>
      </main>

      {/* Compact Mobile Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 pb-safe"
        aria-label="Navigasi Bawah"
      >
        <div className="grid grid-cols-5 h-14 items-center max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[44px] h-full flex flex-col items-center justify-center transition-colors ${
                  active ? 'text-[#1F6FEB]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
                <span className={`text-[10px] mt-0.5 tracking-tight ${active ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 lg:bottom-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 max-w-[90vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Announcement Detail Reader Modal / Bottom Sheet */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ann-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedAnnouncement(null);
          }}
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-xl max-h-[88dvh] flex flex-col overflow-hidden">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-2.5 mb-1 sm:hidden shrink-0" />

            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
              <span className="text-xs font-semibold text-[#16467A]">
                {selectedAnnouncement.category} · {selectedAnnouncement.dateLabel}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleToggleSave(selectedAnnouncement.id)}
                  aria-label="Simpan pengumuman"
                  className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors ${
                    savedIds.includes(selectedAnnouncement.id)
                      ? 'text-[#1F6FEB] bg-blue-50'
                      : 'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${
                      savedIds.includes(selectedAnnouncement.id) ? 'fill-current' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAnnouncement(null)}
                  aria-label="Tutup pengumuman"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-5 space-y-3.5">
              {selectedAnnouncement.imageUrl && (
                <ImageWithFallback
                  src={selectedAnnouncement.imageUrl}
                  alt={selectedAnnouncement.title}
                  className="w-full h-40 sm:h-48 object-cover rounded-xl"
                />
              )}

              <div>
                <h2 id="ann-detail-title" className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {selectedAnnouncement.title}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  {selectedAnnouncement.author}
                </p>
              </div>

              <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {selectedAnnouncement.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {selectedAnnouncement.attachmentLabel && (
                <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3 flex items-center gap-2.5 text-xs text-[#16467A] font-medium">
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>{selectedAnnouncement.attachmentLabel}</span>
                </div>
              )}
            </div>

            <div className="p-3.5 border-t border-slate-100 shrink-0 pb-safe">
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                className="w-full min-h-[44px] bg-[#1F6FEB] hover:bg-[#195BC4] text-white text-sm font-semibold rounded-xl transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Important Notifications Sheet */}
      {showNotifSheet && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notif-sheet-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNotifSheet(false);
          }}
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-5 shadow-xl pb-safe">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />
            <div className="flex items-center justify-between mb-3">
              <h3 id="notif-sheet-title" className="text-base font-bold text-slate-900">
                Pengumuman Penting
              </h3>
              <button
                type="button"
                onClick={() => setShowNotifSheet(false)}
                aria-label="Tutup notifikasi"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {importantAnnouncements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setShowNotifSheet(false);
                    setSelectedAnnouncement(item);
                  }}
                  className="w-full py-3 text-left hover:bg-slate-50 rounded-xl px-2 -mx-2 transition-colors"
                >
                  <p className="text-[11px] font-semibold text-amber-700">
                    {item.category} · {item.dateLabel}
                  </p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{item.summary}</p>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowNotifSheet(false);
                setActiveTab('pengumuman');
              }}
              className="mt-3 w-full min-h-[44px] bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
            >
              Lihat Semua Pengumuman
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
