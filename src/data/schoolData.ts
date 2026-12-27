import campusBannerImg from '../assets/images/smpn1_campus_banner_1796201473678.jpg';
import literacyPhotoImg from '../assets/images/literacy_activity_photo_1796201474282.jpg';
import ceremonyPhotoImg from '../assets/images/flag_ceremony_photo_1796201473670.jpg';
import {
  AnnouncementItem,
  AttendanceRecord,
  ClassRosterStudent,
  DaySchedule,
  SubjectGrade,
  UserProfile,
} from '../types';

export const SCHOOL_IMAGES = {
  campusBanner: campusBannerImg,
  literacyPhoto: literacyPhotoImg,
  ceremonyPhoto: ceremonyPhotoImg,
};

export const DEMO_USERS: Record<'siswa' | 'guru', UserProfile> = {
  siswa: {
    id: 'std-8a-01',
    name: 'Ahmad Rizky Pratama',
    nisOrNip: '242508014',
    className: 'Kelas 8A',
    role: 'siswa',
    email: 'ahmad.rizky@smpn21arjawinangun.sch.id',
    parentName: 'Bapak Hendra Wijaya',
    phone: '0812-2345-6789',
    address: 'Jl. Pahlawan No. 18, Arjawinangun, Kab. Cirebon',
  },
  guru: {
    id: 'tch-01',
    name: 'Ibu Siti Nurhaliza, M.Pd',
    nisOrNip: '19860412 201001 2 014',
    className: 'Wali Kelas 8A',
    role: 'guru',
    email: 'siti.nurhaliza@smpn21arjawinangun.sch.id',
    parentName: 'Koordinator Kurikulum & Wali Kelas',
    phone: '0813-9876-5432',
    address: 'Jl. Sutan Syahrir No. 42, Arjawinangun, Kab. Cirebon',
  },
};

export const INITIAL_ATTENDANCE_HISTORY: AttendanceRecord[] = [
  {
    id: 'att-2026-12-01',
    date: '2026-12-01',
    dateLabel: 'Sel, 1 Des 2026',
    checkInTime: '06:52 WIB',
    status: 'Hadir',
    verifiedBy: 'Presensi Gerbang Digital',
  },
  {
    id: 'att-2026-11-30',
    date: '2026-11-30',
    dateLabel: 'Sen, 30 Nov 2026',
    checkInTime: '06:48 WIB',
    status: 'Hadir',
    verifiedBy: 'Presensi Gerbang Digital',
  },
  {
    id: 'att-2026-11-28',
    date: '2026-11-28',
    dateLabel: 'Sab, 28 Nov 2026',
    checkInTime: '06:57 WIB',
    status: 'Hadir',
    verifiedBy: 'Wali Kelas 8A',
  },
  {
    id: 'att-2026-11-27',
    date: '2026-11-27',
    dateLabel: 'Jum, 27 Nov 2026',
    checkInTime: '-',
    status: 'Sakit',
    note: 'Demam ringan, surat keterangan orang tua telah diterima.',
    verifiedBy: 'Ibu Siti Nurhaliza, M.Pd',
  },
  {
    id: 'att-2026-11-26',
    date: '2026-11-26',
    dateLabel: 'Kam, 26 Nov 2026',
    checkInTime: '06:55 WIB',
    status: 'Hadir',
    verifiedBy: 'Presensi Gerbang Digital',
  },
  {
    id: 'att-2026-11-25',
    date: '2026-11-25',
    dateLabel: 'Rab, 25 Nov 2026',
    checkInTime: '06:50 WIB',
    status: 'Hadir',
    verifiedBy: 'Presensi Gerbang Digital',
  },
  {
    id: 'att-2026-11-24',
    date: '2026-11-24',
    dateLabel: 'Sel, 24 Nov 2026',
    checkInTime: '-',
    status: 'Izin',
    note: 'Mengikuti lomba Olimpiade Sains tingkat kabupaten.',
    verifiedBy: 'Waka Kesiswaan',
  },
];

export const INITIAL_CLASS_ROSTER: ClassRosterStudent[] = [
  { id: 'r1', nis: '242508001', name: 'Adinda Putri Lestari', gender: 'P', status: 'Hadir', time: '06:46 WIB' },
  { id: 'r2', nis: '242508014', name: 'Ahmad Rizky Pratama', gender: 'L', status: 'Hadir', time: '06:54 WIB' },
  { id: 'r3', nis: '242508019', name: 'Bagas Adi Nugroho', gender: 'L', status: 'Hadir', time: '06:51 WIB' },
  { id: 'r4', nis: '242508023', name: 'Citra Ayu Maharani', gender: 'P', status: 'Izin', time: '-', note: 'Acara keluarga di Bandung' },
  { id: 'r5', nis: '242508027', name: 'Dimas Wahyu Saputra', gender: 'L', status: 'Hadir', time: '06:58 WIB' },
  { id: 'r6', nis: '242508031', name: 'Fadhila Zahra Aulia', gender: 'P', status: 'Hadir', time: '06:44 WIB' },
  { id: 'r7', nis: '242508035', name: 'Gilang Ramadhan', gender: 'L', status: 'Sakit', time: '-', note: 'Surat izin dokter terlampir' },
  { id: 'r8', nis: '242508040', name: 'Nadia Khairunnisa', gender: 'P', status: 'Hadir', time: '06:50 WIB' },
];

export const SCHEDULES_BY_CLASS: Record<'7A' | '8A' | '9A', DaySchedule[]> = {
  '8A': [
    {
      dayKey: 'senin',
      shortDay: 'Sen',
      dateNumber: '30 Nov',
      fullLabel: 'Senin, 30 November 2026',
      slots: [
        { id: '8a-sen-0', timeStart: '07:00', timeEnd: '07:40', subject: 'Upacara Bendera & Pembinaan', room: 'Lapangan Utama', teacher: 'Pembina Upacara & Wali Kelas' },
        { id: '8a-sen-1', timeStart: '07:40', timeEnd: '09:00', subject: 'Matematika', room: 'Ruang 8A', teacher: 'Bapak Ahmad Fauzi, S.Pd', topic: 'Sistem Persamaan Linear Dua Variabel' },
        { id: '8a-sen-b1', timeStart: '09:00', timeEnd: '09:20', subject: 'Istirahat Pertama', room: 'Area Kantin & Perpustakaan', teacher: 'Waktu Istirahat', isBreak: true },
        { id: '8a-sen-2', timeStart: '09:20', timeEnd: '10:40', subject: 'Bahasa Indonesia', room: 'Ruang 8A', teacher: 'Ibu Siti Nurhaliza, M.Pd', topic: 'Menulis Teks Eksplanasi Ilmiah' },
        { id: '8a-sen-3', timeStart: '10:40', timeEnd: '12:00', subject: 'IPA Terpadu', room: 'Lab IPA', teacher: 'Bapak Deden Kurniawan, M.Pd', topic: 'Sistem Pencernaan Manusia' },
      ],
    },
    {
      dayKey: 'selasa',
      shortDay: 'Sel',
      dateNumber: '1 Des',
      fullLabel: 'Selasa, 1 Desember 2026',
      slots: [
        { id: '8a-sel-1', timeStart: '07:00', timeEnd: '08:20', subject: 'Bahasa Inggris', room: 'Ruang 8A', teacher: 'Bapak Andi Wijaya, S.Pd', topic: 'Recount Text & Past Tense' },
        { id: '8a-sel-2', timeStart: '08:20', timeEnd: '09:40', subject: 'IPS Terpadu', room: 'Ruang 8A', teacher: 'Ibu Rina Kartika, S.Pd', topic: 'Mobilitas Sosial Masyarakat' },
        { id: '8a-sel-b1', timeStart: '09:40', timeEnd: '10:00', subject: 'Istirahat & Literasi Pagi', room: 'Perpustakaan Sekolah', teacher: 'Waktu Istirahat', isBreak: true },
        { id: '8a-sel-3', timeStart: '10:00', timeEnd: '11:20', subject: 'Informatika', room: 'Lab Komputer 1', teacher: 'Bapak Yoga Pratama, S.Kom', topic: 'Algoritma & Pemrograman Visual' },
        { id: '8a-sel-4', timeStart: '11:20', timeEnd: '12:40', subject: 'Pendidikan Pancasila', room: 'Ruang 8A', teacher: 'Ibu Lestari Dewi, S.Pd', topic: 'Tata Urutan Peraturan Perundang-undangan' },
      ],
    },
    {
      dayKey: 'rabu',
      shortDay: 'Rab',
      dateNumber: '2 Des',
      fullLabel: 'Rabu, 2 Desember 2026',
      slots: [
        { id: '8a-rab-1', timeStart: '07:00', timeEnd: '08:20', subject: 'Matematika', room: 'Ruang 8A', teacher: 'Bapak Ahmad Fauzi, S.Pd', topic: 'Latihan Soal Terapan SPLDV' },
        { id: '8a-rab-2', timeStart: '08:20', timeEnd: '09:40', subject: 'PJOK', room: 'Lapangan Olahraga', teacher: 'Bapak Teguh Santoso, S.Or', topic: 'Kebugaran Jasmani & Permainan Bola Voli' },
        { id: '8a-rab-b1', timeStart: '09:40', timeEnd: '10:00', subject: 'Istirahat', room: 'Lingkungan Sekolah', teacher: 'Waktu Istirahat', isBreak: true },
        { id: '8a-rab-3', timeStart: '10:00', timeEnd: '11:20', subject: 'IPA Terpadu', room: 'Ruang 8A', teacher: 'Bapak Deden Kurniawan, M.Pd', topic: 'Zat Aditif & Adiktif pada Makanan' },
        { id: '8a-rab-4', timeStart: '11:20', timeEnd: '12:40', subject: 'Pendidikan Agama Islam', room: 'Ruang 8A / Mushola', teacher: 'Bapak Ust. Hasanudin, S.Ag', topic: 'Adab Terhadap Orang Tua & Guru' },
      ],
    },
    {
      dayKey: 'kamis',
      shortDay: 'Kam',
      dateNumber: '3 Des',
      fullLabel: 'Kamis, 3 Desember 2026',
      slots: [
        { id: '8a-kam-1', timeStart: '07:00', timeEnd: '08:20', subject: 'Bahasa Indonesia', room: 'Ruang 8A', teacher: 'Ibu Siti Nurhaliza, M.Pd', topic: 'Menyunting Kalimat Efektif & Ejaan' },
        { id: '8a-kam-2', timeStart: '08:20', timeEnd: '09:40', subject: 'Seni Budaya', room: 'Ruang Seni', teacher: 'Ibu Ratna Sari, S.Sn', topic: 'Menggambar Ilustrasi & Poster Sekolah' },
        { id: '8a-kam-b1', timeStart: '09:40', timeEnd: '10:00', subject: 'Istirahat', room: 'Area Kantin', teacher: 'Waktu Istirahat', isBreak: true },
        { id: '8a-kam-3', timeStart: '10:00', timeEnd: '11:20', subject: 'Bahasa Inggris', room: 'Lab Bahasa', teacher: 'Bapak Andi Wijaya, S.Pd', topic: 'Listening Comprehension & Speaking' },
        { id: '8a-kam-4', timeStart: '11:20', timeEnd: '12:40', subject: 'Bahasa Cirebon (Mulok)', room: 'Ruang 8A', teacher: 'Ibu Ningsih Rahayu, S.Pd', topic: 'Aksara & Unggah-Ungguh Basa Cirebon' },
      ],
    },
    {
      dayKey: 'jumat',
      shortDay: 'Jum',
      dateNumber: '4 Des',
      fullLabel: 'Jumat, 4 Desember 2026',
      slots: [
        { id: '8a-jum-1', timeStart: '07:00', timeEnd: '07:45', subject: 'Pembiasaan Jumat Bersih & Literasi', room: 'Halaman & Kelas 8A', teacher: 'Wali Kelas 8A', topic: 'Membaca Buku Non-Pelajaran & Kebersihan Kelas' },
        { id: '8a-jum-2', timeStart: '07:45', timeEnd: '09:05', subject: 'IPS Terpadu', room: 'Ruang 8A', teacher: 'Ibu Rina Kartika, S.Pd', topic: 'Pluralitas Masyarakat Indonesia' },
        { id: '8a-jum-3', timeStart: '09:20', timeEnd: '10:40', subject: 'Prakarya', room: 'Ruang Keterampilan', teacher: 'Ibu Dewi Anggraini, S.Pd', topic: 'Kerajinan Bahan Lunak Ramah Lingkungan' },
      ],
    },
    {
      dayKey: 'sabtu',
      shortDay: 'Sab',
      dateNumber: '5 Des',
      fullLabel: 'Sabtu, 5 Desember 2026',
      slots: [
        { id: '8a-sab-1', timeStart: '07:30', timeEnd: '09:00', subject: 'Bimbingan Konseling & Proyek P5', room: 'Ruang 8A', teacher: 'Ibu Maya Puspita, S.Pd', topic: 'Gaya Hidup Berkelanjutan: Bank Sampah' },
        { id: '8a-sab-2', timeStart: '09:15', timeEnd: '11:00', subject: 'Ekstrakurikuler Pilihan (Pramuka / PMR / Futsal)', room: 'Lapangan & Aula', teacher: 'Pembina Ekstrakurikuler', topic: 'Latihan Mingguan & Persiapan Lomba' },
      ],
    },
  ],
  '7A': [
    {
      dayKey: 'senin',
      shortDay: 'Sen',
      dateNumber: '30 Nov',
      fullLabel: 'Senin, 30 November 2026',
      slots: [
        { id: '7a-sen-0', timeStart: '07:00', timeEnd: '07:40', subject: 'Upacara Bendera', room: 'Lapangan Utama', teacher: 'Pembina Upacara' },
        { id: '7a-sen-1', timeStart: '07:40', timeEnd: '09:00', subject: 'Bahasa Indonesia', room: 'Ruang 7A', teacher: 'Ibu Siti Nurhaliza, M.Pd', topic: 'Teks Deskripsi Lingkungan Sekitar' },
        { id: '7a-sen-2', timeStart: '09:20', timeEnd: '10:40', subject: 'Matematika', room: 'Ruang 7A', teacher: 'Ibu Wahyu Lestari, S.Pd', topic: 'Operasi Hitung Bilangan Bulat & Pecahan' },
        { id: '7a-sen-3', timeStart: '10:40', timeEnd: '12:00', subject: 'Pendidikan Pancasila', room: 'Ruang 7A', teacher: 'Ibu Lestari Dewi, S.Pd', topic: 'Sejarah Perumusan Pancasila' },
      ],
    },
    {
      dayKey: 'selasa',
      shortDay: 'Sel',
      dateNumber: '1 Des',
      fullLabel: 'Selasa, 1 Desember 2026',
      slots: [
        { id: '7a-sel-1', timeStart: '07:00', timeEnd: '08:20', subject: 'IPA Terpadu', room: 'Lab IPA', teacher: 'Bapak Deden Kurniawan, M.Pd', topic: 'Pengukuran & Besaran Pokok' },
        { id: '7a-sel-2', timeStart: '08:20', timeEnd: '09:40', subject: 'Bahasa Inggris', room: 'Ruang 7A', teacher: 'Bapak Andi Wijaya, S.Pd', topic: 'Greeting, Introduction & Daily Habits' },
        { id: '7a-sel-3', timeStart: '10:00', timeEnd: '11:20', subject: 'IPS Terpadu', room: 'Ruang 7A', teacher: 'Ibu Rina Kartika, S.Pd', topic: 'Interaksi Sosial & Lembaga Sosial' },
      ],
    },
    {
      dayKey: 'rabu',
      shortDay: 'Rab',
      dateNumber: '2 Des',
      fullLabel: 'Rabu, 2 Desember 2026',
      slots: [
        { id: '7a-rab-1', timeStart: '07:00', timeEnd: '08:20', subject: 'PJOK', room: 'Lapangan Olahraga', teacher: 'Bapak Teguh Santoso, S.Or', topic: 'Atletik Dasar & Senam Lantai' },
        { id: '7a-rab-2', timeStart: '08:20', timeEnd: '09:40', subject: 'Matematika', room: 'Ruang 7A', teacher: 'Ibu Wahyu Lestari, S.Pd', topic: 'Bentuk Aljabar Sederhana' },
        { id: '7a-rab-3', timeStart: '10:00', timeEnd: '11:20', subject: 'Informatika', room: 'Lab Komputer 2', teacher: 'Bapak Yoga Pratama, S.Kom', topic: 'Berpikir Komputasional' },
        { id: '7a-rab-4', timeStart: '11:20', timeEnd: '12:40', subject: 'Seni Budaya', room: 'Ruang Seni', teacher: 'Ibu Ratna Sari, S.Sn', topic: 'Seni Musik Daerah Nusantara' },
      ],
    },
    {
      dayKey: 'kamis',
      shortDay: 'Kam',
      dateNumber: '3 Des',
      fullLabel: 'Kamis, 3 Desember 2026',
      slots: [
        { id: '7a-kam-1', timeStart: '07:00', timeEnd: '08:20', subject: 'Bahasa Inggris', room: 'Ruang 7A', teacher: 'Bapak Andi Wijaya, S.Pd', topic: 'Descriptive Text: My School' },
        { id: '7a-kam-2', timeStart: '08:20', timeEnd: '09:40', subject: 'Pendidikan Agama Islam', room: 'Ruang 7A', teacher: 'Bapak Ust. Hasanudin, S.Ag', topic: 'Thaharah & Tata Cara Shalat Berjamaah' },
        { id: '7a-kam-3', timeStart: '10:00', timeEnd: '11:20', subject: 'Bahasa Cirebon (Mulok)', room: 'Ruang 7A', teacher: 'Ibu Ningsih Rahayu, S.Pd', topic: 'Cerita Rakyat Cirebon' },
      ],
    },
    {
      dayKey: 'jumat',
      shortDay: 'Jum',
      dateNumber: '4 Des',
      fullLabel: 'Jumat, 4 Desember 2026',
      slots: [
        { id: '7a-jum-1', timeStart: '07:00', timeEnd: '07:45', subject: 'Jumat Literasi & Senam Pagi', room: 'Lapangan Utama', teacher: 'Wali Kelas 7A' },
        { id: '7a-jum-2', timeStart: '07:45', timeEnd: '09:05', subject: 'IPA Terpadu', room: 'Ruang 7A', teacher: 'Bapak Deden Kurniawan, M.Pd', topic: 'Klasifikasi Makhluk Hidup' },
      ],
    },
    {
      dayKey: 'sabtu',
      shortDay: 'Sab',
      dateNumber: '5 Des',
      fullLabel: 'Sabtu, 5 Desember 2026',
      slots: [
        { id: '7a-sab-1', timeStart: '07:30', timeEnd: '09:30', subject: 'Pramuka Wajib Kelas VII', room: 'Lapangan Utama', teacher: 'Kakak Pembina Pramuka' },
      ],
    },
  ],
  '9A': [
    {
      dayKey: 'senin',
      shortDay: 'Sen',
      dateNumber: '30 Nov',
      fullLabel: 'Senin, 30 November 2026',
      slots: [
        { id: '9a-sen-0', timeStart: '07:00', timeEnd: '07:40', subject: 'Upacara Bendera', room: 'Lapangan Utama', teacher: 'Pembina Upacara' },
        { id: '9a-sen-1', timeStart: '07:40', timeEnd: '09:00', subject: 'Matematika', room: 'Ruang 9A', teacher: 'Bapak Ahmad Fauzi, S.Pd', topic: 'Transformasi Geometri & Kesebangunan' },
        { id: '9a-sen-2', timeStart: '09:20', timeEnd: '10:40', subject: 'IPA Terpadu', room: 'Lab IPA', teacher: 'Ibu Sri Mulyani, M.Pd', topic: 'Listrik Dinamis & Rangkaian Sederhana' },
      ],
    },
    {
      dayKey: 'selasa',
      shortDay: 'Sel',
      dateNumber: '1 Des',
      fullLabel: 'Selasa, 1 Desember 2026',
      slots: [
        { id: '9a-sel-1', timeStart: '07:00', timeEnd: '08:20', subject: 'Bahasa Indonesia', room: 'Ruang 9A', teacher: 'Ibu Siti Nurhaliza, M.Pd', topic: 'Pidato Persuasif & Teks Tanggapan' },
        { id: '9a-sel-2', timeStart: '08:20', timeEnd: '09:40', subject: 'Bahasa Inggris', room: 'Ruang 9A', teacher: 'Bapak Andi Wijaya, S.Pd', topic: 'Narrative Text & Passive Voice' },
      ],
    },
    {
      dayKey: 'rabu',
      shortDay: 'Rab',
      dateNumber: '2 Des',
      fullLabel: 'Rabu, 2 Desember 2026',
      slots: [
        { id: '9a-rab-1', timeStart: '07:00', timeEnd: '08:20', subject: 'Matematika', room: 'Ruang 9A', teacher: 'Bapak Ahmad Fauzi, S.Pd', topic: 'Latihan Pemantapan Persiapan PAS' },
        { id: '9a-rab-2', timeStart: '08:20', timeEnd: '09:40', subject: 'IPS Terpadu', room: 'Ruang 9A', teacher: 'Ibu Rina Kartika, S.Pd', topic: 'Perubahan Sosial Budaya & Globalisasi' },
        { id: '9a-rab-3', timeStart: '10:00', timeEnd: '11:20', subject: 'Pendidikan Pancasila', room: 'Ruang 9A', teacher: 'Ibu Lestari Dewi, S.Pd', topic: 'Kedaulatan Negara Kesatuan RI' },
        { id: '9a-rab-4', timeStart: '11:20', timeEnd: '12:40', subject: 'Informatika', room: 'Lab Komputer 1', teacher: 'Bapak Yoga Pratama, S.Kom', topic: 'Pengolahan Data & Etika Digital' },
      ],
    },
    {
      dayKey: 'kamis',
      shortDay: 'Kam',
      dateNumber: '3 Des',
      fullLabel: 'Kamis, 3 Desember 2026',
      slots: [
        { id: '9a-kam-1', timeStart: '07:00', timeEnd: '08:20', subject: 'PJOK', room: 'Lapangan Olahraga', teacher: 'Bapak Teguh Santoso, S.Or', topic: 'Permainan Bola Basket & Uji Kebugaran' },
        { id: '9a-kam-2', timeStart: '08:20', timeEnd: '09:40', subject: 'IPA Terpadu', room: 'Ruang 9A', teacher: 'Ibu Sri Mulyani, M.Pd', topic: 'Pewarisan Sifat pada Makhluk Hidup' },
      ],
    },
    {
      dayKey: 'jumat',
      shortDay: 'Jum',
      dateNumber: '4 Des',
      fullLabel: 'Jumat, 4 Desember 2026',
      slots: [
        { id: '9a-jum-1', timeStart: '07:00', timeEnd: '08:00', subject: 'Doa Bersama & Motivasi Kelas IX', room: 'Aula Sekolah', teacher: 'Bimbingan Konseling' },
        { id: '9a-jum-2', timeStart: '08:15', timeEnd: '09:35', subject: 'Bahasa Indonesia', room: 'Ruang 9A', teacher: 'Ibu Siti Nurhaliza, M.Pd', topic: 'Bedah Kisi-Kisi Asesmen Semester Ganjil' },
      ],
    },
    {
      dayKey: 'sabtu',
      shortDay: 'Sab',
      dateNumber: '5 Des',
      fullLabel: 'Sabtu, 5 Desember 2026',
      slots: [
        { id: '9a-sab-1', timeStart: '07:30', timeEnd: '09:30', subject: 'Klinik Akademik Matematika & IPA', room: 'Ruang 9A', teacher: 'Tim Pengajar Kelas IX' },
      ],
    },
  ],
};

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Jadwal Penilaian Akhir Semester (PAS) Ganjil Tahun Ajaran 2026/2027',
    summary: 'Pelaksanaan PAS Ganjil untuk seluruh siswa kelas VII, VIII, dan IX dimulai Senin, 7 Desember 2026 pukul 07:30 WIB.',
    content: [
      'Diberitahukan kepada seluruh siswa dan orang tua/wali murid SMPN 21 Arjawinangun bahwa Penilaian Akhir Semester (PAS) Ganjil akan dilaksanakan pada tanggal 7 s.d. 12 Desember 2026.',
      'Siswa diwajibkan hadir di sekolah paling lambat pukul 07:10 WIB dengan mengenakan seragam lengkap sesuai hari dan membawa Kartu Peserta Ujian yang telah dibagikan oleh wali kelas masing-masing.',
      'Selama pekan ujian berlangsung, kegiatan ekstrakurikuler diliburkan sementara agar siswa dapat fokus mempersiapkan diri dan menjaga kesehatan.',
    ],
    category: 'Akademik',
    dateLabel: '2 Des 2026',
    author: 'Waka Kurikulum SMPN 21 Arjawinangun',
    isImportant: true,
    attachmentLabel: 'Surat Edaran PAS Ganjil 2026 (PDF · 420 KB)',
  },
  {
    id: 'ann-2',
    title: 'Kegiatan Pekan Literasi Sekolah & Pojok Baca Kelas',
    summary: 'Dalam rangka meningkatkan minat baca siswa, perpustakaan sekolah mengadakan lomba resensi buku dan pojok baca.',
    content: [
      'Menyambut bulan Desember, Perpustakaan Widya Pustaka SMPN 21 Arjawinangun menyelenggarakan Pekan Literasi Sekolah mulai tanggal 2 hingga 5 Desember 2026.',
      'Setiap kelas diharapkan menata pojok baca kelas dengan koleksi minimal 25 buku fiksi dan non-fiksi yang layak baca. Penilaian kerapian dan kreativitas pojok baca akan dilakukan pada hari Jumat setelah pembiasaan pagi.',
      'Siswa juga dapat mengikuti lomba menulis resensi buku pendek untuk memperebutkan piala Kepala Sekolah dan piagam penghargaan.',
    ],
    category: 'Kegiatan',
    dateLabel: '2 Des 2026',
    author: 'Tim Perpustakaan & OSIS',
    imageUrl: SCHOOL_IMAGES.literacyPhoto,
  },
  {
    id: 'ann-3',
    title: 'Ketentuan Presensi Pagi & Gerbang Sekolah Mulai Desember',
    summary: 'Gerbang utama sekolah ditutup pukul 07:05 WIB. Siswa yang berhalangan hadir wajib melapor melalui menu Presensi.',
    content: [
      'Untuk meningkatkan kedisiplinan siswa SMPN 21 Arjawinangun, mulai awal Desember 2026 presensi kedatangan siswa dicatat sebelum bel masuk pukul 07:00 WIB.',
      'Bagi siswa yang berhalangan hadir karena sakit atau keperluan keluarga mendesak, orang tua/wali atau siswa dapat mengajukan keterangan Izin/Sakit langsung melalui menu Presensi di aplikasi ini sebelum pukul 08:00 WIB.',
      'Apabila sakit lebih dari 2 hari berturut-turut, harap menyertakan foto atau salinan surat keterangan dari fasilitas kesehatan kepada wali kelas.',
    ],
    category: 'Edaran',
    dateLabel: '1 Des 2026',
    author: 'Tata Tertib & Kesiswaan',
    isImportant: true,
  },
  {
    id: 'ann-4',
    title: 'Gladi Bersih Upacara Peringatan Hari Guru & Penyerahan Penghargaan Siswa Berprestasi',
    summary: 'Petugas upacara kelas 8A dan penerima penghargaan OSN/O2SN diminta berkumpul di lapangan utama pukul 06:45 WIB.',
    content: [
      'Seluruh petugas upacara dari perwakilan kelas 8A serta anggota Paskibra SMPN 21 Arjawinangun dimohon mengikuti gladi bersih dan pembinaan di lapangan utama.',
      'Pada upacara bendera Senin pekan ini juga akan diserahkan piagam penghargaan bagi siswa yang meraih juara pada ajang Olimpiade Sains dan Seni tingkat Kabupaten Cirebon.',
    ],
    category: 'Kegiatan',
    dateLabel: '29 Nov 2026',
    author: 'Pembina OSIS',
    imageUrl: SCHOOL_IMAGES.ceremonyPhoto,
  },
  {
    id: 'ann-5',
    title: 'Pembagian Rapor Semester Ganjil & Pertemuan Orang Tua/Wali',
    summary: 'Penyerahan buku laporan hasil belajar semester ganjil dijadwalkan pada hari Sabtu, 19 Desember 2026 secara bertahap.',
    content: [
      'Orang tua/wali murid kelas VII, VIII, dan IX diundang hadir ke ruang kelas masing-masing pada hari Sabtu, 19 Desember 2026 sesuai jadwal sesi yang ditentukan oleh wali kelas.',
      'Pastikan seluruh tugas proyek P5 dan peminjaman buku paket perpustakaan telah diselesaikan sebelum tanggal 16 Desember 2026.',
    ],
    category: 'Edaran',
    dateLabel: '27 Nov 2026',
    author: 'Kepala SMPN 21 Arjawinangun',
  },
];

export const STUDENT_GRADES: SubjectGrade[] = [
  { subject: 'Matematika', score: 89, predicate: 'A', teacher: 'Bapak Ahmad Fauzi, S.Pd' },
  { subject: 'Bahasa Indonesia', score: 87, predicate: 'A', teacher: 'Ibu Siti Nurhaliza, M.Pd' },
  { subject: 'IPA Terpadu', score: 91, predicate: 'A', teacher: 'Bapak Deden Kurniawan, M.Pd' },
  { subject: 'IPS Terpadu', score: 84, predicate: 'B+', teacher: 'Ibu Rina Kartika, S.Pd' },
  { subject: 'Bahasa Inggris', score: 88, predicate: 'A', teacher: 'Bapak Andi Wijaya, S.Pd' },
  { subject: 'Pendidikan Pancasila', score: 90, predicate: 'A', teacher: 'Ibu Lestari Dewi, S.Pd' },
  { subject: 'Informatika', score: 92, predicate: 'A', teacher: 'Bapak Yoga Pratama, S.Kom' },
  { subject: 'PJOK', score: 86, predicate: 'A', teacher: 'Bapak Teguh Santoso, S.Or' },
];
