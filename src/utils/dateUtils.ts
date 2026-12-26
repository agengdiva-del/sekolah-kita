import { DaySchedule } from '../types';

const SHORT_DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const FULL_DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const FULL_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const WEEKDAY_KEYS: DaySchedule['dayKey'][] = [
  'senin', // Sunday fallback to Monday schedule
  'senin',
  'selasa',
  'rabu',
  'kamis',
  'jumat',
  'sabtu',
];

export interface TodayIndoInfo {
  isoDate: string;
  shortLabel: string; // e.g., "Jum, 25 Des 2026"
  fullLabel: string; // e.g., "Jumat, 25 Desember 2026"
  announcementDate: string; // e.g., "25 Des 2026"
  scheduleDayKey: DaySchedule['dayKey'];
  isSunday: boolean;
}

export function getTodayIndoInfo(now: Date = new Date()): TodayIndoInfo {
  const year = now.getFullYear();
  const monthIdx = now.getMonth();
  const dateNum = now.getDate();
  const dayIdx = now.getDay();

  const isoDate = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`;
  const shortLabel = `${SHORT_DAYS[dayIdx]}, ${dateNum} ${SHORT_MONTHS[monthIdx]} ${year}`;
  const fullLabel = `${FULL_DAYS[dayIdx]}, ${dateNum} ${FULL_MONTHS[monthIdx]} ${year}`;
  const announcementDate = `${dateNum} ${SHORT_MONTHS[monthIdx]} ${year}`;

  return {
    isoDate,
    shortLabel,
    fullLabel,
    announcementDate,
    scheduleDayKey: WEEKDAY_KEYS[dayIdx],
    isSunday: dayIdx === 0,
  };
}

export function formatCurrentWibTime(now: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta',
    });
    return `${formatter.format(now).replace('.', ':')} WIB`;
  } catch {
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${mins} WIB`;
  }
}
