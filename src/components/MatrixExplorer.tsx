import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Shuffle, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AGENCIES, AGENCY_MAP } from '../data/agencies';
import { getMatrixReaction, TOTAL_MATRIX_CELLS } from '../data/wrongMatrix';
import type { AgencyId } from '../types/game';
import { soundEngine } from '../utils/sound';
import { WrongReactionStage } from './WrongReactionStage';

interface MatrixExplorerProps {
  unlockedPairs: string[];
  onUnlockPair: (pairKey: string) => void;
}

export function MatrixExplorer({ unlockedPairs, onUnlockPair }: MatrixExplorerProps) {
  const [revealAll, setRevealAll] = useState(true);
  const [selectedPair, setSelectedPair] = useState<{
    expected: AgencyId;
    picked: AgencyId;
  } | null>({ expected: 'BTC', picked: 'BQP' });

  const unlockedSet = useMemo(() => new Set(unlockedPairs), [unlockedPairs]);

  const handleSelectCell = (expected: AgencyId, picked: AgencyId) => {
    if (expected === picked) return;
    const reaction = getMatrixReaction(expected, picked);
    soundEngine.playWrongEffect(reaction.effectType);
    setSelectedPair({ expected, picked });
    onUnlockPair(`${expected}->${picked}`);
  };

  const handleRandomPair = () => {
    const exp = AGENCIES[Math.floor(Math.random() * AGENCIES.length)].id;
    const others = AGENCIES.filter((a) => a.id !== exp);
    const pick = others[Math.floor(Math.random() * others.length)].id;
    handleSelectCell(exp, pick);
  };

  const activeReaction = selectedPair
    ? getMatrixReaction(selectedPair.expected, selectedPair.picked)
    : null;

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-3 py-6 sm:px-6">
      {/* Header */}
      <div className="dossier-paper flex flex-col justify-between gap-4 rounded-2xl border border-amber-300/80 p-5 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-800">
            <Sparkles className="h-3.5 w-3.5" /> MA TRẬN GÕ NHẦM CỬA 18 × 18 ({TOTAL_MATRIX_CELLS} KỊCH BẢN HÀI)
          </div>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Bấm Ô Bất Kỳ Để Nghe Cán Bộ "Đứng Hình"
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Hàng ngang là <strong>Cơ quan đúng lẽ ra phải đến</strong>, cột dọc là{' '}
            <strong>Cơ quan bạn gõ nhầm</strong>. Đã sưu tầm trong lúc chơi:{' '}
            <strong className="text-red-700">
              {unlockedPairs.length}/{TOTAL_MATRIX_CELLS}
            </strong>{' '}
            ô.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRandomPair}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-800 px-4 py-2.5 text-xs font-extrabold text-amber-100 shadow-sm transition hover:bg-red-700 active:scale-95"
          >
            <Shuffle className="h-4 w-4" /> Random Một Pha Nhầm Cửa!
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              setRevealAll((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-amber-50"
          >
            {revealAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {revealAll ? 'Chế độ Sưu Tầm (Ẩn chưa mở)' : 'Mở xem trước toàn bộ 306 ô'}
          </button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <AnimatePresence mode="wait">
        {selectedPair && activeReaction && (
          <motion.div
            key={`${selectedPair.expected}->${selectedPair.picked}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative"
          >
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>
                Đang xem tình huống:{' '}
                <strong className="text-emerald-800">
                  Việc của {AGENCY_MAP[selectedPair.expected].icon}{' '}
                  {AGENCY_MAP[selectedPair.expected].name}
                </strong>{' '}
                nhưng lại gõ nhầm cửa{' '}
                <strong className="text-red-700">
                  {AGENCY_MAP[selectedPair.picked].icon} {AGENCY_MAP[selectedPair.picked].name}
                </strong>
              </span>
              <button
                onClick={() => setSelectedPair(null)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
              >
                <X className="h-3.5 w-3.5" /> Đóng xem trước
              </button>
            </div>
            <WrongReactionStage
              pickedAgency={selectedPair.picked}
              expectedAgencies={[selectedPair.expected]}
              reaction={activeReaction}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 18x18 Matrix Table */}
      <div className="dossier-paper overflow-hidden rounded-2xl border border-amber-300/80 p-3 sm:p-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>👇 Cuộn ngang nếu xem trên màn hình nhỏ • Bấm vào từng ô để kích hoạt hiệu ứng + lời thoại</span>
          <span className="font-mono text-[11px] font-bold text-amber-800">
            Hàng = Việc Đúng • Cột = Cửa Gõ Nhầm
          </span>
        </div>

        <div className="overflow-x-auto pb-2">
          <table className="w-full border-separate border-spacing-1 text-center">
            <thead>
              <tr>
                <th className="sticky left-0 z-20 min-w-[135px] rounded-lg bg-slate-900 px-2 py-2 text-left text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                  Đúng ↓ / Nhầm →
                </th>
                {AGENCIES.map((col) => (
                  <th
                    key={col.id}
                    title={`Gõ nhầm: ${col.name}`}
                    className="min-w-[54px] rounded-lg bg-amber-100/90 px-1 py-1.5 text-[10px] font-extrabold text-slate-800"
                  >
                    <div className="text-sm">{col.icon}</div>
                    <div className="truncate font-mono text-[9px]">{col.id}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AGENCIES.map((row) => (
                <tr key={row.id}>
                  <td className="sticky left-0 z-10 rounded-lg border border-amber-200 bg-[#FFFDF8] px-2 py-1.5 text-left text-[11px] font-bold text-slate-800 shadow-xs">
                    <span className="mr-1">{row.icon}</span>
                    <span className="truncate">{row.shortName}</span>
                  </td>
                  {AGENCIES.map((col) => {
                    if (row.id === col.id) {
                      return (
                        <td
                          key={col.id}
                          className="rounded-lg bg-emerald-100/80 py-1.5 text-xs font-black text-emerald-700"
                          title="Đúng cửa rồi!"
                        >
                          ✓
                        </td>
                      );
                    }
                    const key = `${row.id}->${col.id}`;
                    const isUnlocked = unlockedSet.has(key);
                    const isSelected =
                      selectedPair?.expected === row.id && selectedPair?.picked === col.id;
                    const canOpen = revealAll || isUnlocked;
                    const preview = getMatrixReaction(row.id, col.id);

                    return (
                      <td key={col.id}>
                        <button
                          onClick={() => canOpen && handleSelectCell(row.id, col.id)}
                          disabled={!canOpen}
                          title={
                            canOpen
                              ? `${row.shortName} → nhầm ${col.shortName}: ${preview.badgeTitle}`
                              : 'Chưa mở khóa — hãy chơi hoặc bật Xem trước'
                          }
                          className={`flex h-9 w-full items-center justify-center rounded-lg border text-xs font-bold transition ${
                            isSelected
                              ? 'scale-105 border-red-700 bg-red-700 text-amber-100 shadow-md ring-2 ring-amber-400'
                              : isUnlocked
                              ? 'border-amber-300 bg-amber-100/90 text-amber-900 hover:bg-rose-100 hover:border-rose-400'
                              : revealAll
                              ? 'border-slate-200 bg-white text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700'
                              : 'cursor-not-allowed border-slate-200/70 bg-slate-100 text-slate-300'
                          }`}
                        >
                          {isUnlocked ? (
                            <span>{preview.npcAvatar}</span>
                          ) : revealAll ? (
                            <span className="text-[11px] opacity-80">💥</span>
                          ) : (
                            <Lock className="h-3 w-3" />
                          )}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
