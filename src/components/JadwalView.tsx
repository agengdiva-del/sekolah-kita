import React, { useEffect, useState } from 'react';
import { BookOpen, Clock, Coffee, MapPin, User, X } from 'lucide-react';
import { SCHEDULES_BY_CLASS } from '../data/schoolData';
import { DaySchedule, ScheduleSlot } from '../types';
import { TodayIndoInfo } from '../utils/dateUtils';

interface JadwalViewProps {
  todayInfo: TodayIndoInfo;
}

export const JadwalView: React.FC<JadwalViewProps> = ({ todayInfo }) => {
  const [selectedClass, setSelectedClass] = useState<'7A' | '8A' | '9A'>('8A');
  const [selectedDayKey, setSelectedDayKey] = useState<DaySchedule['dayKey']>(
    todayInfo.scheduleDayKey
  );
  const [activeSlot, setActiveSlot] = useState<ScheduleSlot | null>(null);

  useEffect(() => {
    if (!activeSlot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSlot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSlot]);

  const classDays = SCHEDULES_BY_CLASS[selectedClass];
  const currentDay = classDays.find((d) => d.dayKey === selectedDayKey) || classDays[0];

  return (
    <div className="space-y-3.5">
      {/* Compact Header + Class Selector */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">Jadwal Pelajaran</h1>
          <p className="text-xs text-slate-500 truncate">
            {currentDay.dayKey === todayInfo.scheduleDayKey && !todayInfo.isSunday
              ? `Hari ini · ${currentDay.fullLabel.split(',')[0]}`
              : currentDay.fullLabel.split(',')[0]}{' '}
            · Kelas {selectedClass}
          </p>
        </div>

        <div className="inline-flex p-1 bg-slate-200/70 rounded-xl shrink-0">
          {(['7A', '8A', '9A'] as const).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setSelectedClass(cls)}
              className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedClass === cls
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Compact Day Scroller */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-1.5">
        <div className="grid grid-cols-6 gap-1">
          {classDays.map((day) => {
            const isSelected = day.dayKey === currentDay.dayKey;
            const isToday = day.dayKey === todayInfo.scheduleDayKey && !todayInfo.isSunday;
            return (
              <button
                key={day.dayKey}
                type="button"
                onClick={() => setSelectedDayKey(day.dayKey)}
                className={`min-h-[46px] py-1.5 px-1 rounded-xl flex flex-col items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-[#1F6FEB] text-white shadow-sm'
                    : isToday
                    ? 'bg-blue-50/70 text-[#1F6FEB]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="text-xs font-bold leading-none">{day.shortDay}</span>
                <span
                  className={`text-[10px] mt-1 whitespace-nowrap ${
                    isSelected ? 'text-blue-100' : isToday ? 'text-[#1F6FEB]/80' : 'text-slate-400'
                  }`}
                >
                  {isToday ? 'Hari ini' : `${day.slots.filter((s) => !s.isBreak).length} jam`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Schedule Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
        {currentDay.slots.map((slot) => {
          if (slot.isBreak) {
            return (
              <div
                key={slot.id}
                className="px-4 py-2 bg-slate-50/80 flex items-center gap-3.5"
              >
                <span className="text-[11px] font-semibold text-slate-400 tabular-nums w-24 shrink-0">
                  {slot.timeStart} – {slot.timeEnd}
                </span>
                <div className="flex items-center gap-1.5 min-w-0">
                  <Coffee className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-xs font-medium text-slate-500 truncate">
                    {slot.subject}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => setActiveSlot(slot)}
              className="w-full px-4 py-3 flex items-center gap-3.5 text-left hover:bg-blue-50/30 transition-colors min-h-[56px]"
            >
              <div className="w-24 shrink-0">
                <p className="text-xs font-bold text-[#16467A] tabular-nums">
                  {slot.timeStart} – {slot.timeEnd}
                </p>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 truncate leading-tight">
                  {slot.subject}
                </h3>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {slot.room} · {slot.teacher}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subject Detail Sheet */}
      {activeSlot && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="slot-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSlot(null);
          }}
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-5 shadow-xl">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="text-xs font-semibold text-[#1F6FEB]">
                  Kelas {selectedClass} · {currentDay.fullLabel.split(',')[0]}
                </p>
                <h3 id="slot-detail-title" className="text-base font-bold text-slate-900 mt-0.5">
                  {activeSlot.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlot(null)}
                aria-label="Tutup"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-xl p-3.5 border border-slate-100">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="tabular-nums font-medium">
                  {activeSlot.timeStart} – {activeSlot.timeEnd} WIB
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{activeSlot.room}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{activeSlot.teacher}</span>
              </div>
              {activeSlot.topic && (
                <div className="flex items-start gap-2.5 pt-2 border-t border-slate-200/70">
                  <BookOpen className="w-4 h-4 text-[#1F6FEB] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500">Materi</p>
                    <p className="text-xs sm:text-sm font-medium text-slate-900">
                      {activeSlot.topic}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setActiveSlot(null)}
              className="mt-4 w-full min-h-[44px] bg-[#1F6FEB] hover:bg-[#195BC4] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
