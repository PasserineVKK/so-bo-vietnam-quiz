import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Flame,
  Grid3X3,
  Layers,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import { AGENCIES, getRankForXp } from '../data/agencies';
import { ALL_SCENARIOS } from '../data/scenarios';
import { getMatrixReaction, TOTAL_MATRIX_CELLS } from '../data/wrongMatrix';
import type { AgencyId, AppScreen, PlayerProgress } from '../types/game';
import { soundEngine } from '../utils/sound';
import { WrongReactionStage } from './WrongReactionStage';

interface HomeScreenProps {
  progress: PlayerProgress;
  onNavigate: (screen: AppScreen) => void;
  onQuickStartMode: (preset: 'all' | '2025' | 'multi' | 'location') => void;
  onResetProgress: () => void;
}

const DEMO_GAGS: { label: string; expected: AgencyId; picked: AgencyId }[] = [
  { label: '👴 Xin lương hưu → Gõ Bộ Quốc phòng', expected: 'BTC', picked: 'BQP' },
  { label: '🍜 Ngộ độc bún riêu → Gõ Bộ Xây dựng', expected: 'BYT', picked: 'BXD' },
  { label: '💍 Đăng ký kết hôn → Gõ Bộ Công Thương', expected: 'BTP', picked: 'BCT' },
  { label: '📶 Mạng lag trừ tiền → Gõ Bộ Tôn giáo', expected: 'BKHCN', picked: 'BDTTG' },
  { label: '💔 Ly hôn quỹ đen → Gõ Thanh tra CP', expected: 'TAND', picked: 'TTCP' },
];

export function HomeScreen({
  progress,
  onNavigate,
  onQuickStartMode,
  onResetProgress,
}: HomeScreenProps) {
  const [demoIdx, setDemoIdx] = useState(0);
  const { current, next, progressPct } = getRankForXp(progress.xp);

  const multiCount = ALL_SCENARIOS.filter((s) => s.difficulty === 'multi').length;
  const update2025Count = ALL_SCENARIOS.filter((s) => s.is2025Update).length;
  const locationCount = ALL_SCENARIOS.filter((s) => s.isLocationSensitive).length;

  const activeDemo = DEMO_GAGS[demoIdx];
  const demoReaction = getMatrixReaction(activeDemo.expected, activeDemo.picked);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-6 sm:px-6">
      {/* HERO SECTION */}
      <section className="dossier-paper relative overflow-hidden rounded-3xl border-2 border-amber-300/90 p-6 sm:p-8 lg:p-10">
        {/* Decorative floating ministerial icons */}
        <div className="pointer-events-none absolute -right-4 -top-4 hidden select-none opacity-[0.07] lg:block">
          <div className="grid grid-cols-3 gap-4 text-7xl">
            <span>🏛️</span>
            <span>⚖️</span>
            <span>🪖</span>
            <span>🚔</span>
            <span>💰</span>
            <span>🏥</span>
          </div>
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-800 px-3 py-1 text-xs font-extrabold text-amber-100 shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" /> CHUẨN LUẬT CẢI CÁCH VIỆT NAM 2025–2026
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 font-mono text-xs font-bold text-amber-900 ring-1 ring-amber-300">
                14 Bộ + 3 Cơ quan ngang Bộ + TAND
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-3xl font-black leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
            >
              Gặp Chuyện Đời Thường,{' '}
              <span className="bg-gradient-to-r from-red-800 via-red-700 to-amber-700 bg-clip-text text-transparent">
                Gõ Đúng Cửa
              </span>{' '}
              Chưa Bác?
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base"
            >
              <strong>300 tình huống thực tế dân dã</strong> có đầy đủ nhân vật, quê quán vs tạm trú, lộ trình từ <strong>Cấp Xã (mô hình 2 cấp)</strong> lên <strong>Cấp Sở / Cấp Bộ / Tòa án khu vực</strong>, kèm <strong>Ma trận Gõ Nhầm Cửa 18×18 (306 kịch bản hài)</strong>!
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="flex flex-wrap gap-3 pt-1"
            >
              <button
                onClick={() => {
                  soundEngine.playPaperSlide();
                  onQuickStartMode('all');
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-800 to-red-700 px-6 py-3.5 text-sm font-extrabold text-amber-100 shadow-lg shadow-red-900/20 transition hover:scale-[1.02] hover:from-red-700 hover:to-red-600 active:scale-95"
              >
                <PlayCircle className="h-5 w-5" /> Bắt Đầu Tiếp Dân Ngay!
              </button>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('campaign');
                }}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-400 bg-white px-5 py-3.5 text-sm font-extrabold text-slate-800 shadow-xs transition hover:bg-amber-50"
              >
                <Layers className="h-4 w-4 text-red-700" /> Chơi 10 Chương (300 câu)
              </button>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('survival');
                }}
                className="inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-100/80 px-4 py-3.5 text-sm font-extrabold text-amber-950 transition hover:bg-amber-200"
              >
                <Flame className="h-4 w-4 text-orange-600" /> Sinh Tồn 3 Mạng
              </button>
            </motion.div>

            {/* Quick Specialty Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="font-bold text-slate-500">Chơi nhanh chủ đề hot:</span>
              <button
                onClick={() => onQuickStartMode('2025')}
                className="rounded-lg bg-red-50 px-2.5 py-1 font-bold text-red-800 ring-1 ring-red-200 transition hover:bg-red-100"
              >
                ⚡ Bẫy Luật Mới 2025 ({update2025Count})
              </button>
              <button
                onClick={() => onQuickStartMode('multi')}
                className="rounded-lg bg-purple-50 px-2.5 py-1 font-bold text-purple-900 ring-1 ring-purple-200 transition hover:bg-purple-100"
              >
                🤝 Phối Hợp 2 Cơ Quan ({multiCount})
              </button>
              <button
                onClick={() => onQuickStartMode('location')}
                className="rounded-lg bg-teal-50 px-2.5 py-1 font-bold text-teal-900 ring-1 ring-teal-200 transition hover:bg-teal-100"
              >
                📍 Quê Quán vs Tạm Trú ({locationCount})
              </button>
            </div>
          </div>

          {/* RIGHT: Live Player Rank Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border-2 border-amber-300 bg-white/95 p-5 shadow-md lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-3xl ring-2 ring-amber-300">
                  {current.badge}
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                    CHỨC DANH HIỆN TẠI
                  </div>
                  <div className="text-base font-black text-slate-900">{current.title}</div>
                  <div className="text-[11px] font-medium text-slate-500">{current.desc}</div>
                </div>
              </div>
              <Trophy className="h-6 w-6 text-amber-500" />
            </div>

            {/* XP Progress */}
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span className="font-mono text-red-800">{progress.xp.toLocaleString()} XP</span>
                <span className="text-slate-500">
                  {next ? `Tiếp: ${next.title} (${next.minXp} XP)` : 'Đỉnh cao tối thượng!'}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-amber-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.7 }}
                  className="h-full rounded-full bg-gradient-to-r from-red-700 to-amber-500"
                />
              </div>
            </div>

            {/* 4 Key Stats */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-emerald-50 p-3 ring-1 ring-emerald-200">
                <div className="text-[10px] font-extrabold uppercase text-emerald-700">
                  Hồ sơ đã thuộc
                </div>
                <div className="mt-0.5 font-mono text-xl font-black text-emerald-950">
                  {progress.masteredIds.length}
                  <span className="text-xs font-bold text-emerald-700">/{ALL_SCENARIOS.length}</span>
                </div>
              </div>

              <div className="rounded-xl bg-rose-50 p-3 ring-1 ring-rose-200">
                <div className="text-[10px] font-extrabold uppercase text-rose-700">
                  Ma trận gõ nhầm
                </div>
                <div className="mt-0.5 font-mono text-xl font-black text-rose-950">
                  {progress.unlockedMatrixPairs.length}
                  <span className="text-xs font-bold text-rose-700">/{TOTAL_MATRIX_CELLS}</span>
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 p-3 ring-1 ring-amber-200">
                <div className="text-[10px] font-extrabold uppercase text-amber-800">
                  Chuỗi đúng dài nhất
                </div>
                <div className="mt-0.5 font-mono text-xl font-black text-amber-950">
                  {progress.bestStreak} 🔥
                </div>
              </div>

              <div className="rounded-xl bg-indigo-50 p-3 ring-1 ring-indigo-200">
                <div className="text-[10px] font-extrabold uppercase text-indigo-800">
                  Kỷ lục Sinh tồn
                </div>
                <div className="mt-0.5 font-mono text-xl font-black text-indigo-950">
                  {progress.survivalBestScore}
                </div>
              </div>
            </div>

            {progress.totalAnswered > 0 && (
              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  Tỷ lệ chính xác:{' '}
                  <strong className="text-slate-800">
                    {Math.round((progress.totalCorrect / progress.totalAnswered) * 100)}%
                  </strong>
                </span>
                <button
                  onClick={() => {
                    if (window.confirm('Bạn muốn xóa toàn bộ tiến độ để chơi lại từ đầu?')) {
                      onResetProgress();
                    }
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-slate-400 hover:text-red-700"
                >
                  <RotateCcw className="h-3 w-3" /> Reset tiến độ
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE LIVE COMEDY TEASER */}
      <section className="dossier-paper rounded-3xl border border-amber-300/80 p-5 sm:p-6">
        <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-800">
              🤣 ĐẶC SẢN CỦA GAME: MA TRẬN CHỌN SAI 18×18
            </span>
            <h2 className="mt-1 text-xl font-black text-slate-900">
              Thử Bấm Một Pha "Gõ Nhầm Cửa" Kinh Điển!
            </h2>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigate('matrix');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-extrabold text-amber-200 transition hover:bg-red-800"
          >
            <Grid3X3 className="h-4 w-4" /> Mở Toàn Bộ 306 Ô Ma Trận <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {DEMO_GAGS.map((g, i) => (
            <button
              key={g.label}
              onClick={() => {
                setDemoIdx(i);
                const r = getMatrixReaction(g.expected, g.picked);
                soundEngine.playWrongEffect(r.effectType);
              }}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                demoIdx === i
                  ? 'bg-red-800 text-amber-100 shadow-sm'
                  : 'border border-amber-200 bg-white text-slate-700 hover:bg-amber-50'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <WrongReactionStage
          pickedAgency={activeDemo.picked}
          expectedAgencies={[activeDemo.expected]}
          reaction={demoReaction}
        />
      </section>

      {/* FEATURE NAVIGATION CARDS + 18 AGENCY RIBBON */}
      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: 'Luyện Tập Lọc Thông Minh',
            desc: 'Lọc theo từng Bộ/Sở, loại tình huống mơ hồ, phối hợp 2 cơ quan, quê quán vs tạm trú, hay chế độ Chuyên gia 2 tầng!',
            icon: PlayCircle,
            badge: '300 Hồ Sơ',
            color: 'from-emerald-700 to-teal-700',
            target: 'play' as AppScreen,
          },
          {
            title: 'Ma Trận Gõ Nhầm Cửa 18×18',
            desc: 'Sưu tầm và bấm thử toàn bộ 306 cặp chọn sai với 8 hiệu ứng hoạt họa + âm thanh + câu thoại hài hước riêng từng ngành.',
            icon: Grid3X3,
            badge: '306 Kịch Bản',
            color: 'from-rose-700 to-red-800',
            target: 'matrix' as AppScreen,
          },
          {
            title: 'Cẩm Nang 18 Cơ Quan & Luật 2025',
            desc: 'Tra cứu nhanh theo từ khóa, xem bảng đối chiếu 10 thay đổi lớn 2025–2026 (bỏ cấp huyện, LLTP/GPLX sang Công an, BHXH về Tài chính...).',
            icon: BookOpen,
            badge: 'Chuẩn 2025–2026',
            color: 'from-amber-700 to-orange-700',
            target: 'handbook' as AppScreen,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.title}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundEngine.playClick();
                onNavigate(card.target);
              }}
              className="dossier-paper group flex flex-col justify-between rounded-2xl border border-amber-300/80 p-5 text-left transition hover:border-red-400 hover:shadow-lg"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${card.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-900">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-900 group-hover:text-red-800">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-red-800">
                Mở ngay <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* 18 Agencies Quick Pill Showcase */}
      <section className="dossier-paper rounded-2xl border border-amber-200 p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            18 ĐẦU MỐI TRONG HỆ THỐNG (14 BỘ + 3 CƠ QUAN NGANG BỘ + TÒA ÁN ND)
          </h3>
          <button
            onClick={() => onNavigate('handbook')}
            className="text-xs font-bold text-red-800 hover:underline"
          >
            Xem chi tiết →
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {AGENCIES.map((a) => (
            <span
              key={a.id}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${a.bgClass} ${a.borderClass} ${a.textClass}`}
            >
              <span>{a.icon}</span>
              <span>{a.shortName}</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
