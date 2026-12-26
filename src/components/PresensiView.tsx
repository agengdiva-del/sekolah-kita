import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  Search,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import {
  AttendanceRecord,
  AttendanceStatus,
  ClassRosterStudent,
  UserProfile,
} from '../types';
import { TodayIndoInfo } from '../utils/dateUtils';

interface PresensiViewProps {
  user: UserProfile;
  todayInfo: TodayIndoInfo;
  todayRecord?: AttendanceRecord;
  history: AttendanceRecord[];
  roster: ClassRosterStudent[];
  onCheckIn: () => void;
  onSubmitLeave: (status: 'Izin' | 'Sakit', note: string) => void;
  onUpdateRosterStatus: (studentId: string, status: AttendanceStatus) => void;
  onExportCsv: () => void;
}

const STATUS_META: Record<
  AttendanceStatus,
  { color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Hadir: { color: 'text-[#22A06B]', icon: CheckCircle2 },
  Izin: { color: 'text-amber-600', icon: FileCheck2 },
  Sakit: { color: 'text-sky-600', icon: Stethoscope },
  Alpa: { color: 'text-rose-600', icon: AlertCircle },
};

export const PresensiView: React.FC<PresensiViewProps> = ({
  user,
  todayInfo,
  todayRecord,
  history,
  roster,
  onCheckIn,
  onSubmitLeave,
  onUpdateRosterStatus,
  onExportCsv,
}) => {
  const [subTab, setSubTab] = useState<'pribadi' | 'kelas'>(
    user.role === 'guru' ? 'kelas' : 'pribadi'
  );
  const [historyFilter, setHistoryFilter] = useState<'Semua' | AttendanceStatus>('Semua');
  const [rosterSearch, setRosterSearch] = useState('');
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [leaveType, setLeaveType] = useState<'Izin' | 'Sakit'>('Izin');
  const [leaveNote, setLeaveNote] = useState('');
  const [leaveError, setLeaveError] = useState('');

  useEffect(() => {
    setSubTab(user.role === 'guru' ? 'kelas' : 'pribadi');
  }, [user.role]);

  useEffect(() => {
    if (!showLeaveModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowLeaveModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLeaveModal]);

  const allRecords = useMemo(() => {
    return todayRecord ? [todayRecord, ...history] : history;
  }, [todayRecord, history]);

  const stats = useMemo(() => {
    const counts = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 };
    allRecords.forEach((rec) => {
      counts[rec.status] += 1;
    });
    const total = allRecords.length || 1;
    const rate = Math.round((counts.Hadir / total) * 100);
    return { ...counts, total: allRecords.length, rate };
  }, [allRecords]);

  const filteredHistory = useMemo(() => {
    if (historyFilter === 'Semua') return allRecords;
    return allRecords.filter((item) => item.status === historyFilter);
  }, [allRecords, historyFilter]);

  const filteredRoster = useMemo(() => {
    if (!rosterSearch.trim()) return roster;
    const q = rosterSearch.toLowerCase();
    return roster.filter(
      (s) => s.name.toLowerCase().includes(q) || s.nis.toLowerCase().includes(q)
    );
  }, [roster, rosterSearch]);

  const rosterSummary = useMemo(() => {
    const summary = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 };
    roster.forEach((s) => {
      summary[s.status] += 1;
    });
    return summary;
  }, [roster]);

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveNote.trim()) {
      setLeaveError('Mohon tuliskan keterangan ketidakhadiran.');
      return;
    }
    setLeaveError('');
    onSubmitLeave(leaveType, leaveNote.trim());
    setLeaveNote('');
    setShowLeaveModal(false);
  };

  return (
    <div className="space-y-3.5">
      {/* Compact Header & Mode Switcher */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">Presensi Siswa</h1>
          <p className="text-xs text-slate-500 truncate">
            {todayInfo.shortLabel} · {user.className}
          </p>
        </div>

        <div className="inline-flex p-1 bg-slate-200/70 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setSubTab('pribadi')}
            className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              subTab === 'pribadi'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pribadi
          </button>
          <button
            type="button"
            onClick={() => setSubTab('kelas')}
            className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-1 ${
              subTab === 'kelas'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Kelas 8A</span>
          </button>
        </div>
      </div>

      {subTab === 'pribadi' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {/* Left Column: Unified Daily Check-In + Compact Recap */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      todayRecord
                        ? todayRecord.status === 'Hadir'
                          ? 'bg-emerald-50 text-[#22A06B]'
                          : 'bg-amber-50 text-amber-600'
                        : 'bg-blue-50 text-[#1F6FEB]'
                    }`}
                  >
                    {todayRecord ? (
                      React.createElement(STATUS_META[todayRecord.status].icon, {
                        className: 'w-5 h-5',
                      })
                    ) : (
                      <Clock className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {todayRecord ? `Status: ${todayRecord.status}` : 'Belum Mengisi Presensi'}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate tabular-nums">
                      {todayRecord
                        ? `${todayRecord.checkInTime} · ${todayRecord.verifiedBy}`
                        : 'Jam masuk sekolah 07:00 WIB'}
                    </p>
                  </div>
                </div>
              </div>

              {todayRecord?.note && (
                <p className="mt-2.5 text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                  Catatan: {todayRecord.note}
                </p>
              )}

              <div className="mt-3">
                {todayRecord ? (
                  todayRecord.status !== 'Hadir' && (
                    <button
                      type="button"
                      onClick={() => setShowLeaveModal(true)}
                      className="w-full min-h-[44px] px-4 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
                    >
                      Ubah Keterangan Izin / Sakit
                    </button>
                  )
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={onCheckIn}
                      className="min-h-[44px] px-3 py-2 bg-[#1F6FEB] hover:bg-[#195BC4] active:scale-[0.98] text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Catat Hadir</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowLeaveModal(true)}
                      className="min-h-[44px] px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      <FileCheck2 className="w-4 h-4 text-amber-600" />
                      <span>Izin / Sakit</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Compact Attendance Summary Strip */}
            <div className="pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-700">Rekap Kehadiran</span>
                <span className="text-xs font-bold text-[#22A06B] tabular-nums">
                  {stats.rate}% Hadir
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 bg-slate-50/80 rounded-xl p-2.5 text-center border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-[#22A06B] tabular-nums">{stats.Hadir}</p>
                  <p className="text-[11px] text-slate-500">Hadir</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-amber-600 tabular-nums">{stats.Izin}</p>
                  <p className="text-[11px] text-slate-500">Izin</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-sky-600 tabular-nums">{stats.Sakit}</p>
                  <p className="text-[11px] text-slate-500">Sakit</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-rose-600 tabular-nums">{stats.Alpa}</p>
                  <p className="text-[11px] text-slate-500">Alpa</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Attendance History List */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-bold text-slate-900">Riwayat Presensi</h2>
              <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar">
                {(['Semua', 'Hadir', 'Izin', 'Sakit'] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setHistoryFilter(filter)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      historyFilter === filter
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredHistory.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Belum ada catatan untuk kategori {historyFilter}.
                </p>
              ) : (
                filteredHistory.map((item) => {
                  const meta = STATUS_META[item.status];
                  const StatusIcon = meta.icon;
                  return (
                    <div
                      key={item.id}
                      className="py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <StatusIcon className={`w-4 h-4 shrink-0 ${meta.color}`} />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                            {item.dateLabel}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {item.note || item.verifiedBy}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`text-xs font-bold ${meta.color}`}>{item.status}</span>
                        <p className="text-[11px] text-slate-400 tabular-nums">{item.checkInTime}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Compact Class Roster Attendance View */
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Daftar Hadir Kelas 8A · {todayInfo.shortLabel}
              </h2>
              <p className="text-[11px] text-slate-500">
                Wali Kelas: Ibu Siti Nurhaliza, M.Pd
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 text-xs font-semibold tabular-nums">
                <span className="text-[#22A06B]">H: {rosterSummary.Hadir}</span>
                <span className="text-amber-600">I: {rosterSummary.Izin}</span>
                <span className="text-sky-600">S: {rosterSummary.Sakit}</span>
                <span className="text-rose-600">A: {rosterSummary.Alpa}</span>
              </div>
              <button
                type="button"
                onClick={onExportCsv}
                className="min-h-[36px] px-2.5 py-1 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold rounded-lg inline-flex items-center gap-1 transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={rosterSearch}
              onChange={(e) => setRosterSearch(e.target.value)}
              placeholder="Cari nama atau NIS siswa..."
              aria-label="Cari siswa"
              className="w-full min-h-[40px] pl-9 pr-3 bg-slate-50 border border-slate-200/90 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white"
            />
          </div>

          <div className="divide-y divide-slate-100">
            {filteredRoster.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                Siswa tidak ditemukan.
              </p>
            ) : (
              filteredRoster.map((student, idx) => (
                <div
                  key={student.id}
                  className="py-2 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 text-[11px] font-semibold text-slate-400 tabular-nums shrink-0">
                      {idx + 1}.
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                        {student.name}
                      </p>
                      <p className="text-[11px] text-slate-400 tabular-nums truncate">
                        {student.nis} ·{' '}
                        {student.time !== '-' ? student.time : student.note || 'Belum hadir'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg shrink-0">
                    {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AttendanceStatus[]).map(
                      (statusOption) => {
                        const isSelected = student.status === statusOption;
                        const activeStyles: Record<AttendanceStatus, string> = {
                          Hadir: 'bg-[#22A06B] text-white',
                          Izin: 'bg-amber-500 text-white',
                          Sakit: 'bg-sky-600 text-white',
                          Alpa: 'bg-rose-600 text-white',
                        };
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            aria-label={`${student.name}: ${statusOption}`}
                            onClick={() => onUpdateRosterStatus(student.id, statusOption)}
                            className={`min-h-[34px] min-w-[34px] sm:px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                              isSelected
                                ? activeStyles[statusOption]
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            <span className="sm:hidden">{statusOption[0]}</span>
                            <span className="hidden sm:inline">{statusOption}</span>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Bottom Sheet / Modal for Leave Submission */}
      {showLeaveModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="leave-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLeaveModal(false);
          }}
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-5 shadow-xl">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />
            <div className="flex items-center justify-between mb-3">
              <h3 id="leave-modal-title" className="text-base font-bold text-slate-900">
                Pengajuan Izin / Sakit
              </h3>
              <button
                type="button"
                onClick={() => setShowLeaveModal(false)}
                aria-label="Tutup"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLeaveSubmit} className="space-y-3.5">
              <div>
                <p className="text-xs font-semibold text-slate-600 mb-1.5">Jenis Keterangan</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['Izin', 'Sakit'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setLeaveType(type)}
                      className={`min-h-[44px] rounded-xl border text-xs font-semibold transition-colors ${
                        leaveType === type
                          ? 'bg-blue-50 border-[#1F6FEB] text-[#1F6FEB]'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="leave-note" className="block text-xs font-semibold text-slate-600 mb-1">
                  Alasan / Keterangan
                </label>
                <textarea
                  id="leave-note"
                  rows={3}
                  value={leaveNote}
                  onChange={(e) => setLeaveNote(e.target.value)}
                  placeholder="Contoh: Demam sejak semalam, beristirahat di rumah."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white"
                />
              </div>

              {leaveError && (
                <p className="text-xs font-medium text-rose-600">{leaveError}</p>
              )}

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowLeaveModal(false)}
                  className="flex-1 min-h-[44px] px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] px-4 bg-[#1F6FEB] hover:bg-[#195BC4] text-white text-xs font-semibold rounded-xl transition-colors"
                >
                  Kirim Keterangan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
