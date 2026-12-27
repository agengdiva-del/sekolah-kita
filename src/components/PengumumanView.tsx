import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Megaphone,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { AnnouncementCategory, AnnouncementItem, UserProfile } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface PengumumanViewProps {
  user: UserProfile;
  announcements: AnnouncementItem[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenDetail: (item: AnnouncementItem) => void;
  onAddAnnouncement: (newItem: Omit<AnnouncementItem, 'id' | 'dateLabel' | 'author'>) => void;
  onDeleteAnnouncement: (id: string) => void;
}

export const PengumumanView: React.FC<PengumumanViewProps> = ({
  user,
  announcements,
  savedIds,
  onToggleSave,
  onOpenDetail,
  onAddAnnouncement,
  onDeleteAnnouncement,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<AnnouncementCategory | 'Tersimpan'>('Semua');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<AnnouncementCategory, 'Semua'>>('Akademik');
  const [newSummary, setNewSummary] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newImportant, setNewImportant] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!showCreateModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowCreateModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCreateModal]);

  const filtered = useMemo(() => {
    return announcements.filter((item) => {
      if (category === 'Tersimpan' && !savedIds.includes(item.id)) {
        return false;
      }
      if (category !== 'Semua' && category !== 'Tersimpan' && item.category !== category) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [announcements, category, savedIds, searchQuery]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) {
      setFormError('Judul dan ringkasan pengumuman wajib diisi.');
      return;
    }
    const paragraphs = newBody.trim()
      ? newBody
          .split('\n')
          .map((p) => p.trim())
          .filter(Boolean)
      : [newSummary.trim()];
    onAddAnnouncement({
      title: newTitle.trim(),
      summary: newSummary.trim(),
      content: paragraphs,
      category: newCategory,
      isImportant: newImportant,
    });
    setNewTitle('');
    setNewSummary('');
    setNewBody('');
    setNewImportant(false);
    setFormError('');
    setShowCreateModal(false);
  };

  const tabs: (AnnouncementCategory | 'Tersimpan')[] = [
    'Semua',
    'Akademik',
    'Kegiatan',
    'Edaran',
    'Tersimpan',
  ];

  return (
    <div className="space-y-3.5">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">Pengumuman Sekolah</h1>
          <p className="text-xs text-slate-500 truncate">
            Info resmi &amp; edaran SMPN 21 Arjawinangun
          </p>
        </div>

        {user.role === 'guru' && (
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="min-h-[40px] px-3.5 py-1.5 bg-[#1F6FEB] hover:bg-[#195BC4] text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Buat</span>
          </button>
        )}
      </div>

      {/* Compact Search & Filter Row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pengumuman..."
            aria-label="Cari pengumuman"
            className="w-full min-h-[42px] pl-9 pr-3 bg-white border border-slate-200/90 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB]"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`min-h-[38px] px-3 py-1 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1F6FEB] text-white shadow-sm'
                    : 'bg-white border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Announcement List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center">
          <Megaphone className="w-7 h-7 text-slate-300 mx-auto mb-1.5" />
          <p className="text-sm font-semibold text-slate-700">Tidak ada pengumuman ditemukan</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            const isConfirming = confirmDeleteId === item.id;
            return (
              <div
                key={item.id}
                className="p-3.5 flex items-start gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(item)}
                  className="flex-1 min-w-0 flex items-start gap-3 text-left focus:outline-none"
                >
                  {item.imageUrl ? (
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <Megaphone className="w-5 h-5" />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <span className="font-semibold text-[#16467A]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.dateLabel}</span>
                      {item.isImportant && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-amber-700">Penting</span>
                        </>
                      )}
                    </div>

                    <h2 className="text-sm font-bold text-slate-900 leading-snug line-clamp-1 mt-0.5">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                      {item.summary}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  {user.role === 'guru' &&
                    (isConfirming ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteAnnouncement(item.id);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[36px] px-2.5 bg-rose-600 text-white text-[11px] font-semibold rounded-lg"
                        >
                          Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[36px] px-2 bg-slate-100 text-slate-600 text-[11px] font-semibold rounded-lg"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label="Hapus pengumuman"
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ))}
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan pengumuman'}
                    className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl transition-colors ${
                      isSaved
                        ? 'text-[#1F6FEB] bg-blue-50'
                        : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Announcement Modal (Guru Mode) */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-announcement-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCreateModal(false);
          }}
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl p-5 shadow-xl max-h-[88dvh] overflow-y-auto">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />
            <div className="flex items-center justify-between mb-3">
              <h3 id="create-announcement-title" className="text-base font-bold text-slate-900">
                Terbitkan Pengumuman Baru
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                aria-label="Tutup"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label htmlFor="ann-title" className="block text-xs font-semibold text-slate-600 mb-1">
                  Judul Pengumuman
                </label>
                <input
                  id="ann-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Perubahan Jadwal Upacara Senin"
                  className="w-full min-h-[44px] px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-600 mb-1">Kategori</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Akademik', 'Kegiatan', 'Edaran'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewCategory(cat)}
                      className={`min-h-[40px] rounded-xl border text-xs font-semibold transition-colors ${
                        newCategory === cat
                          ? 'bg-blue-50 border-[#1F6FEB] text-[#1F6FEB]'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="ann-summary" className="block text-xs font-semibold text-slate-600 mb-1">
                  Ringkasan Singkat
                </label>
                <input
                  id="ann-summary"
                  type="text"
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Ringkasan informasi utama"
                  className="w-full min-h-[44px] px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="ann-body" className="block text-xs font-semibold text-slate-600 mb-1">
                  Isi Lengkap
                </label>
                <textarea
                  id="ann-body"
                  rows={3}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Detail lengkap pengumuman..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:bg-white"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer min-h-[40px]">
                <input
                  type="checkbox"
                  checked={newImportant}
                  onChange={(e) => setNewImportant(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#1F6FEB] focus:ring-[#1F6FEB]"
                />
                <span>Tandai sebagai pengumuman penting</span>
              </label>

              {formError && <p className="text-xs font-medium text-rose-600">{formError}</p>}

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 min-h-[44px] px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] px-4 bg-[#1F6FEB] hover:bg-[#195BC4] text-white text-xs font-semibold rounded-xl transition-colors"
                >
                  Terbitkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
