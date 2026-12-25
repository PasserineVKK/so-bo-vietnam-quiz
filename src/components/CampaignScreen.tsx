import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Play, Sparkles, Star } from 'lucide-react';
import { useState } from 'react';
import { AGENCY_MAP, CHAPTERS } from '../data/agencies';
import { ALL_SCENARIOS } from '../data/scenarios';
import type { PlayerProgress } from '../types/game';
import { soundEngine } from '../utils/sound';

interface CampaignScreenProps {
  progress: PlayerProgress;
  onStartChapter: (chapterId: number, scenarioId?: number) => void;
}

export function CampaignScreen({ progress, onStartChapter }: CampaignScreenProps) {
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null);
  const masteredSet = new Set(progress.masteredIds);

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-3 py-6 sm:px-6">
      <div className="dossier-paper rounded-2xl border border-amber-300/80 p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-900">
          🏛️ CHIẾN DỊCH 10 CHƯƠNG • TOÀN BỘ 300 TÌNH HUỐNG
        </span>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
          Chinh Phục Trọn Bộ 300 Hồ Sơ Dân Dã
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Mỗi chương gồm 30 tình huống đời thực theo chủ đề, đi từ chuyện giấy tờ hằng ngày đến các ca phối hợp 2 cơ quan và bẫy cải cách 2025–2026. Tiến độ hiện tại:{' '}
          <strong className="text-emerald-800">{progress.masteredIds.length}/300 hồ sơ</strong>.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {CHAPTERS.map((chap, idx) => {
          const items = ALL_SCENARIOS.filter((s) => s.chapter === chap.id);
          const doneCount = items.filter((s) => masteredSet.has(s.id)).length;
          const pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
          const stars = pct >= 90 ? 3 : pct >= 50 ? 2 : pct >= 20 ? 1 : 0;
          const multiCount = items.filter((s) => s.difficulty === 'multi').length;
          const update2025Count = items.filter((s) => s.is2025Update).length;
          const isExpanded = expandedChapter === chap.id;

          return (
            <motion.div
              key={chap.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="dossier-paper flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-300/80 p-5 transition hover:border-amber-400 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-sm ring-2 ring-white"
                      style={{ backgroundColor: `${chap.accentColor}18` }}
                    >
                      {chap.icon}
                    </div>
                    <div>
                      <div className="font-mono text-[11px] font-extrabold uppercase text-slate-500">
                        CHƯƠNG {String(chap.id).padStart(2, '0')} • {items.length} HỒ SƠ
                      </div>
                      <h2 className="text-base font-black text-slate-900 sm:text-lg">
                        {chap.title}
                      </h2>
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= stars
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-xs font-semibold text-slate-500">{chap.subtitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{chap.description}</p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5 text-[10.5px] font-bold">
                  <span className="rounded-md bg-purple-100 px-2 py-0.5 text-purple-900">
                    ⚡ {multiCount} ca phối hợp 2 cơ quan
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-amber-900">
                    <Sparkles className="h-3 w-3" /> {update2025Count} ca luật mới 2025
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[11px] font-bold">
                    <span className="text-slate-600">Tiến độ hoàn thành</span>
                    <span className="font-mono text-emerald-800">
                      {doneCount}/{items.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-amber-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: chap.accentColor }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-amber-200/70 pt-3">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setExpandedChapter(isExpanded ? null : chap.id);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-amber-50"
                >
                  {isExpanded ? (
                    <>
                      Thu gọn danh sách <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      Xem {items.length} hồ sơ <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    soundEngine.playPaperSlide();
                    onStartChapter(chap.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-800 px-4 py-2 text-xs font-extrabold text-amber-100 shadow-xs transition hover:bg-red-700 active:scale-95"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Vào Chương {chap.id}
                </button>
              </div>

              {/* Expandable Scenario List */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 max-h-64 space-y-1.5 overflow-y-auto rounded-xl border border-amber-200 bg-white p-2.5">
                      {items.map((s) => {
                        const mastered = masteredSet.has(s.id);
                        return (
                          <button
                            key={s.id}
                            onClick={() => {
                              soundEngine.playClick();
                              onStartChapter(chap.id, s.id);
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition hover:bg-amber-50"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-slate-400">
                                {s.code}
                              </span>
                              <span className="truncate font-semibold text-slate-800">
                                {s.title}
                              </span>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                              {s.difficulty === 'multi' && (
                                <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[9.5px] font-bold text-purple-800">
                                  2 cửa
                                </span>
                              )}
                              {mastered ? (
                                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                                  {s.primaryAgencies.map((a) => AGENCY_MAP[a].icon).join('')} ✓
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold text-slate-400">Chơi →</span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
