export type TabId = 'beranda' | 'presensi' | 'jadwal' | 'pengumuman' | 'profil';

export type UserRole = 'siswa' | 'guru';

export interface UserProfile {
  id: string;
  name: string;
  nisOrNip: string;
  className: string;
  role: UserRole;
  email: string;
  parentName: string;
  phone: string;
  address: string;
}

export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa';

export interface AttendanceRecord {
  id: string;
  date: string; // e.g., "2026-12-02"
  dateLabel: string; // e.g., "Rab, 2 Des 2026"
  checkInTime: string; // e.g., "06:54 WIB" or "-"
  status: AttendanceStatus;
  note?: string;
  verifiedBy: string;
}

export interface ClassRosterStudent {
  id: string;
  nis: string;
  name: string;
  gender: 'L' | 'P';
  status: AttendanceStatus;
  time: string;
  note?: string;
}

export interface ScheduleSlot {
  id: string;
  timeStart: string;
  timeEnd: string;
  subject: string;
  room: string;
  teacher: string;
  topic?: string;
  isBreak?: boolean;
}

export interface DaySchedule {
  dayKey: 'senin' | 'selasa' | 'rabu' | 'kamis' | 'jumat' | 'sabtu';
  shortDay: string;
  dateNumber: string;
  fullLabel: string;
  slots: ScheduleSlot[];
}

export type AnnouncementCategory = 'Semua' | 'Akademik' | 'Kegiatan' | 'Edaran';

export interface AnnouncementItem {
  id: string;
  title: string;
  summary: string;
  content: string[];
  category: Exclude<AnnouncementCategory, 'Semua'>;
  dateLabel: string;
  author: string;
  imageUrl?: string;
  isImportant?: boolean;
  attachmentLabel?: string;
}

export interface SubjectGrade {
  subject: string;
  score: number;
  predicate: string;
  teacher: string;
}
