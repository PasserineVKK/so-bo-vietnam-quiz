import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Filter,
  Flame,
  Heart,
  MapPin,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AGENCIES,
  AGENCY_GROUPS,
  AGENCY_MAP,
  CHAPTERS,
  LOCATION_RULE_META,
  ROUTING_LEVEL_META,
} from '../data/agencies';
import { ALL_SCENARIOS, filterScenarios } from '../data/scenarios';
import { getWrongReactionForScenario } from '../data/wrongMatrix';
import type {
  AgencyId,
  LocationRule,
  PlayDepthMode,
  PlayFilters,
  PlayerProgress,
  RoutingLevel,
  Scenario,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import { RoutingRevealCard } from './RoutingRevealCard';
import { StampOverlay } from './StampOverlay';
import { WrongReactionStage } from './WrongReactionStage';

interface QuizArenaProps {
  mode: 'play' | 'survival';
  initialFilters?: Partial<PlayFilters>;
  initialScenarioId?: number | null;
  progress: PlayerProgress;
  onRecordCorrect: (scenarioId: number, xpEarned: number, streak: number) => void;
  onRecordBonusXp: (xpEarned: number) => void;
  onRecordWrong: (scenarioId: number, matrixPairKey: string) => void;
  onRecordSurvivalScore: (score: number) => void;
  onSetDepthMode: (mode: PlayDepthMode) => void;
  onBackHome: () => void;
}

const DEFAULT_FILTERS: PlayFilters = {
  agency: 'ALL',
  difficulty: 'ALL',
  only2025: false,
  onlyLocation: false,
  onlyUnmastered: false,
  chapter: 'ALL',
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type AnswerStatus = 'idle' | 'correct' | 'alternate' | 'wrong';

export function QuizArena({
  mode,
  initialFilters,
  initialScenarioId,
  progress,
  onRecordCorrect,
  onRecordBonusXp,
  onRecordWrong,
  onRecordSurvivalScore,
  onSetDepthMode,
  onBackHome,
}: QuizArenaProps) {
  const [filters, setFilters] = useState<PlayFilters>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });
  const [showFilters, setShowFilters] = useState(false);
  const [agencySearch, setAgencySearch] = useState('');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Survival mode states
  const [hearts, setHearts] = useState(3);
  const [survivalScore, setSurvivalScore] = useState(0);
  const [survivalOver, setSurvivalOver] = useState(false);

  // Session states
  const [streak, setStreak] = useState(0);

  // Per-question states
  const [selectedAgencies, setSelectedAgencies] = useState<AgencyId[]>([]);
  const [status, setStatus] = useState<AnswerStatus>('idle');
  const [wrongPicked, setWrongPicked] = useState<AgencyId | null>(null);
  const [isNewMatrixUnlock, setIsNewMatrixUnlock] = useState(false);
  const [lastXpEarned, setLastXpEarned] = useState(0);

  // Stage 2 (Expert mode) states
  const [pickedLevel, setPickedLevel] = useState<RoutingLevel | null>(null);
  const [pickedLoc, setPickedLoc] = useState<LocationRule | null>(null);
  const [stage2Submitted, setStage2Submitted] = useState(false);
  const [stage2Perfect, setStage2Perfect] = useState(false);

  const deck: Scenario[] = useMemo(() => {
    if (mode === 'survival') {
      return shuffleArray(ALL_SCENARIOS);
    }
    const base = filterScenarios(filters, progress.masteredIds);
    if (shuffleSeed > 0) {
      return shuffleArray(base);
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, filters, shuffleSeed]);

  const [currentIdx, setCurrentIdx] = useState(() => {
    if (!initialScenarioId) return 0;
    const base = filterScenarios({ ...DEFAULT_FILTERS, ...initialFilters }, progress.masteredIds);
    const found = base.findIndex((s) => s.id === initialScenarioId);
    return found >= 0 ? found : 0;
  });

  const safeIdx = deck.length > 0 ? currentIdx % deck.length : 0;
  const currentScenario: Scenario | undefined = deck[safeIdx];

  const resetQuestionState = useCallback(() => {
    setSelectedAgencies([]);
    setStatus('idle');
    setWrongPicked(null);
    setIsNewMatrixUnlock(false);
    setLastXpEarned(0);
    setPickedLevel(null);
    setPickedLoc(null);
    setStage2Submitted(false);
    setStage2Perfect(false);
  }, []);

  const updateFiltersAndReset = useCallback(
    (updater: PlayFilters | ((prev: PlayFilters) => PlayFilters)) => {
      setFilters(updater);
      setCurrentIdx(0);
      resetQuestionState();
    },
    [resetQuestionState]
  );

  const handleNext = useCallback(() => {
    if (deck.length === 0) return;
    soundEngine.playPaperSlide();
    setCurrentIdx((prev) => (prev + 1) % deck.length);
    resetQuestionState();
  }, [deck.length, resetQuestionState]);

  const handlePrev = useCallback(() => {
    if (deck.length === 0) return;
    soundEngine.playPaperSlide();
    setCurrentIdx((prev) => (prev - 1 + deck.length) % deck.length);
    resetQuestionState();
  }, [deck.length, resetQuestionState]);

  const evaluateSelection = useCallback(
    (picked: AgencyId[]) => {
      if (!currentScenario || picked.length === 0) return;

      const expected = currentScenario.primaryAgencies;
      const isExactMatch =
        picked.length === expected.length && expected.every((a) => picked.includes(a));

      const isAlternateMatch =
        !isExactMatch &&
        picked.length === 1 &&
        Boolean(currentScenario.acceptableAlternate?.includes(picked[0]));

      if (isExactMatch) {
        const nextStreak = streak + 1;
        const baseXp =
          currentScenario.difficulty === 'multi'
            ? 45
            : currentScenario.difficulty === 'tricky'
            ? 35
            : 25;
        const streakBonus = Math.min(nextStreak - 1, 5) * 5;
        const earned = baseXp + streakBonus;

        setStatus('correct');
        setStreak(nextStreak);
        setLastXpEarned(earned);
        onRecordCorrect(currentScenario.id, earned, nextStreak);
        soundEngine.playStampCorrect(nextStreak);

        if (mode === 'survival') {
          const nextScore = survivalScore + earned;
          setSurvivalScore(nextScore);
          onRecordSurvivalScore(nextScore);
        }

        confetti({
          particleCount: nextStreak >= 3 ? 55 : 28,
          spread: 65,
          origin: { y: 0.65 },
          colors: ['#B91C1C', '#D97706', '#0F766E', '#FBBF24'],
        });
        return;
      }

      if (isAlternateMatch) {
        const earned = 15;
        setStatus('alternate');
        setLastXpEarned(earned);
        onRecordCorrect(currentScenario.id, earned, streak + 1);
        setStreak((s) => s + 1);
        soundEngine.playStampCorrect(1);
        return;
      }

      // Wrong door!
      const badDoor = picked.find((p) => !expected.includes(p)) ?? picked[0];
      const { reaction, pairKey } = getWrongReactionForScenario(currentScenario, badDoor);
      const isNew = !progress.unlockedMatrixPairs.includes(pairKey);

      setWrongPicked(badDoor);
      setIsNewMatrixUnlock(isNew);
      setStatus('wrong');
      setStreak(0);
      onRecordWrong(currentScenario.id, pairKey);
      soundEngine.playWrongEffect(reaction.effectType);

      if (mode === 'survival') {
        const nextHearts = hearts - 1;
        setHearts(nextHearts);
        if (nextHearts <= 0) {
          setSurvivalOver(true);
          onRecordSurvivalScore(survivalScore);
        }
      }
    },
    [
      currentScenario,
      hearts,
      mode,
      onRecordCorrect,
      onRecordSurvivalScore,
      onRecordWrong,
      progress.unlockedMatrixPairs,
      streak,
      survivalScore,
    ]
  );

  const handleToggleDoor = (agencyId: AgencyId) => {
    if (!currentScenario) return;

    // Allow fun "preview another wrong door" even after answering!
    if (status !== 'idle') {
      if (!currentScenario.primaryAgencies.includes(agencyId)) {
        const { reaction, pairKey } = getWrongReactionForScenario(currentScenario, agencyId);
        setWrongPicked(agencyId);
        setIsNewMatrixUnlock(!progress.unlockedMatrixPairs.includes(pairKey));
        onRecordWrong(currentScenario.id, pairKey);
        soundEngine.playWrongEffect(reaction.effectType);
      }
      return;
    }

    const requiredCount = currentScenario.primaryAgencies.length;
    soundEngine.playClick();

    if (requiredCount === 1) {
      setSelectedAgencies([agencyId]);
      evaluateSelection([agencyId]);
    } else {
      // Multi-agency (2 doors)
      setSelectedAgencies((prev) => {
        if (prev.includes(agencyId)) {
          return prev.filter((id) => id !== agencyId);
        }
        if (prev.length >= 2) {
          return [prev[1], agencyId];
        }
        return [...prev, agencyId];
      });
    }
  };

  const handleSubmitMulti = () => {
    if (selectedAgencies.length === 2 && status === 'idle') {
      evaluateSelection(selectedAgencies);
    }
  };

  const handleSubmitStage2 = () => {
    if (!currentScenario || !pickedLevel || !pickedLoc || stage2Submitted) return;
    const levelOk = pickedLevel === currentScenario.routing.level;
    const locOk = pickedLoc === currentScenario.routing.locationRule;
    setStage2Submitted(true);
    const perfect = levelOk && locOk;
    setStage2Perfect(perfect);
    const bonus = perfect ? 30 : levelOk || locOk ? 12 : 0;
    if (bonus > 0) {
      onRecordBonusXp(bonus);
      if (mode === 'survival') {
        const nextScore = survivalScore + bonus;
        setSurvivalScore(nextScore);
        onRecordSurvivalScore(nextScore);
      }
      soundEngine.playBonusFanfare();
      if (perfect) {
        confetti({
          particleCount: 40,
          spread: 55,
          origin: { y: 0.7 },
        });
      }
    } else {
      soundEngine.playWrongEffect('sweat-drop');
    }
  };

  const handleRestartSurvival = () => {
    soundEngine.playPaperSlide();
    setHearts(3);
    setSurvivalScore(0);
    setSurvivalOver(false);
    setStreak(0);
    setShuffleSeed((s) => s + 1);
    setCurrentIdx(0);
    resetQuestionState();
  };

  // Keyboard shortcut: Enter for next when already answered
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && status !== 'idle' && !survivalOver) {
        if (
          progress.depthMode === 'expert' &&
          (status === 'correct' || status === 'alternate') &&
          !stage2Submitted
        ) {
          return;
        }
        if (document.activeElement?.tagName !== 'INPUT') {
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, survivalOver, progress.depthMode, stage2Submitted, handleNext]);

  const filteredAgenciesForGrid = useMemo(() => {
    const q = agencySearch.trim().toLowerCase();
    if (!q) return AGENCIES;
    return AGENCIES.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.shortName.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.provincialUnit.toLowerCase().includes(q)
    );
  }, [agencySearch]);

  const wrongReactionData =
    currentScenario && wrongPicked
      ? getWrongReactionForScenario(currentScenario, wrongPicked)
      : null;

  // Survival Game Over Screen
  if (mode === 'survival' && survivalOver) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="dossier-paper rounded-3xl border-2 border-red-300 p-8 text-center"
        >
          <div className="mb-3 text-6xl">🏁</div>
          <StampOverlay variant="wrong" text="HẾT CA TRỰC BAN!" subtext="Sinh tồn 3 mạng" />
          <h2 className="mt-4 text-2xl font-black text-slate-900">
            Tổng điểm ca trực: <span className="text-red-700">{survivalScore} XP</span>
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Kỷ lục cao nhất của bạn:{' '}
            <strong className="text-amber-800">{progress.survivalBestScore} XP</strong>
          </p>

          {wrongReactionData && currentScenario && wrongPicked && (
            <div className="mt-5 text-left">
              <WrongReactionStage
                pickedAgency={wrongPicked}
                expectedAgencies={currentScenario.primaryAgencies}
                reaction={wrongReactionData.reaction}
                isNewUnlock={isNewMatrixUnlock}
              />
            </div>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleRestartSurvival}
              className="inline-flex items-center gap-2 rounded-xl bg-red-800 px-5 py-3 text-sm font-extrabold text-amber-100 shadow-md transition hover:bg-red-700"
            >
              <RotateCcw className="h-4 w-4" /> Trực Ca Mới Ngay
            </button>
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-amber-50"
            >
              Về Sảnh Chính
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-3 py-5 sm:px-6">
      {/* Top Control Bar */}
      <div className="dossier-paper flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300/80 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {mode === 'survival' ? (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded-xl bg-red-800 px-3 py-1.5 text-xs font-extrabold text-amber-100">
                <Flame className="h-3.5 w-3.5 text-amber-300" /> SINH TỒN TRỰC BAN
              </span>
              <div className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={i >= hearts ? { scale: 0.7, opacity: 0.25 } : { scale: 1, opacity: 1 }}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        i < hearts ? 'fill-red-600 text-red-600' : 'text-slate-300'
                      }`}
                    />
                  </motion.span>
                ))}
              </div>
              <span className="rounded-lg bg-amber-100 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-900">
                Điểm: {survivalScore} • Kỷ lục: {progress.survivalBestScore}
              </span>
            </div>
          ) : (
            <>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setShowFilters((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  showFilters
                    ? 'bg-red-800 text-amber-100'
                    : 'border border-amber-300 bg-white text-slate-800 hover:bg-amber-50'
                }`}
              >
                <Filter className="h-3.5 w-3.5" /> Bộ lọc ({deck.length} hồ sơ)
              </button>

              <button
                onClick={() => {
                  soundEngine.playPaperSlide();
                  setShuffleSeed((s) => s + 1);
                  setCurrentIdx(0);
                  resetQuestionState();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-amber-50"
              >
                <Shuffle className="h-3.5 w-3.5" /> Xáo trộn
              </button>

              {filters.chapter !== 'ALL' && (
                <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-extrabold text-indigo-900">
                  Chương {filters.chapter}: {CHAPTERS[filters.chapter - 1]?.title}
                </span>
              )}
              {filters.agency !== 'ALL' && (
                <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-900">
                  {AGENCY_MAP[filters.agency].icon} {AGENCY_MAP[filters.agency].shortName}
                </span>
              )}
            </>
          )}
        </div>

        {/* Depth Mode Toggle + Streak */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-amber-300 bg-amber-50/70 p-0.5 text-[11px] font-bold">
            <button
              onClick={() => {
                soundEngine.playClick();
                onSetDepthMode('quick');
              }}
              className={`rounded-lg px-2.5 py-1 transition ${
                progress.depthMode === 'quick'
                  ? 'bg-slate-900 text-amber-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚡ Chọn Bộ/Sở
            </button>
            <button
              onClick={() => {
                soundEngine.playClick();
                onSetDepthMode('expert');
              }}
              className={`rounded-lg px-2.5 py-1 transition ${
                progress.depthMode === 'expert'
                  ? 'bg-red-800 text-amber-100 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🎯 Chuyên Gia 2 Tầng
            </button>
          </div>

          {streak > 0 && (
            <motion.div
              key={streak}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-2.5 py-1 font-mono text-xs font-black text-white shadow-xs"
            >
              <Flame className="h-3.5 w-3.5" /> {streak} chuỗi
            </motion.div>
          )}
        </div>
      </div>

      {/* Collapsible Filter Panel */}
      <AnimatePresence>
        {mode === 'play' && showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="dossier-paper grid gap-3 rounded-2xl border border-amber-300 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-extrabold uppercase text-slate-500">
                  Theo Cơ quan (18 đầu mối)
                </label>
                <select
                  value={filters.agency}
                  onChange={(e) =>
                    updateFiltersAndReset((f) => ({ ...f, agency: e.target.value as AgencyId | 'ALL' }))
                  }
                  className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-slate-800"
                >
                  <option value="ALL">Tất cả 18 Cơ quan</option>
                  {AGENCIES.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.icon} {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-extrabold uppercase text-slate-500">
                  Theo Chương (10 Chương)
                </label>
                <select
                  value={filters.chapter}
                  onChange={(e) =>
                    updateFiltersAndReset((f) => ({
                      ...f,
                      chapter: e.target.value === 'ALL' ? 'ALL' : Number(e.target.value),
                    }))
                  }
                  className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-slate-800"
                >
                  <option value="ALL">Tất cả 10 Chương (300 câu)</option>
                  {CHAPTERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      Chương {c.id}: {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-extrabold uppercase text-slate-500">
                  Loại tình huống
                </label>
                <select
                  value={filters.difficulty}
                  onChange={(e) =>
                    updateFiltersAndReset((f) => ({
                      ...f,
                      difficulty: e.target.value as PlayFilters['difficulty'],
                    }))
                  }
                  className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-slate-800"
                >
                  <option value="ALL">Tất cả độ khó</option>
                  <option value="basic">🌿 Dân dã thường ngày</option>
                  <option value="tricky">🎭 Mơ hồ / Bẫy dễ nhầm</option>
                  <option value="multi">⚡ Phối hợp 2 cơ quan</option>
                </select>
              </div>

              <div className="flex flex-col justify-between gap-1.5">
                <span className="text-[11px] font-extrabold uppercase text-slate-500">
                  Lọc chuyên sâu
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => updateFiltersAndReset((f) => ({ ...f, only2025: !f.only2025 }))}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                      filters.only2025
                        ? 'bg-amber-500 text-amber-950'
                        : 'bg-white text-slate-600 ring-1 ring-amber-200'
                    }`}
                  >
                    ⚡ Luật mới 2025
                  </button>
                  <button
                    onClick={() => updateFiltersAndReset((f) => ({ ...f, onlyLocation: !f.onlyLocation }))}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                      filters.onlyLocation
                        ? 'bg-teal-600 text-white'
                        : 'bg-white text-slate-600 ring-1 ring-amber-200'
                    }`}
                  >
                    📍 Quê vs Tạm trú
                  </button>
                  <button
                    onClick={() =>
                      updateFiltersAndReset((f) => ({ ...f, onlyUnmastered: !f.onlyUnmastered }))
                    }
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                      filters.onlyUnmastered
                        ? 'bg-red-700 text-white'
                        : 'bg-white text-slate-600 ring-1 ring-amber-200'
                    }`}
                  >
                    🆕 Chưa thuộc
                  </button>
                  <button
                    onClick={() => updateFiltersAndReset(DEFAULT_FILTERS)}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200"
                  >
                    Đặt lại
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty Deck State */}
      {!currentScenario ? (
        <div className="dossier-paper rounded-2xl border border-amber-300 p-10 text-center">
          <div className="text-5xl">📭</div>
          <h3 className="mt-3 text-lg font-black text-slate-900">
            Không có hồ sơ nào khớp bộ lọc hiện tại!
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Có thể bạn đã hoàn thành hết nhóm này hoặc kết hợp bộ lọc hơi hẹp.
          </p>
          <button
            onClick={() => updateFiltersAndReset(DEFAULT_FILTERS)}
            className="mt-4 rounded-xl bg-red-800 px-4 py-2 text-xs font-extrabold text-amber-100"
          >
            Xem toàn bộ 300 hồ sơ
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* LEFT COLUMN (7 cols): Citizen Dossier + Feedback Stage */}
          <div className="space-y-4 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScenario.id}
                initial={{ opacity: 0, x: 24, rotate: 0.4 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -24, rotate: -0.4 }}
                transition={{ duration: 0.28 }}
                className="dossier-paper relative overflow-hidden rounded-3xl border-2 border-amber-300/90 p-5 sm:p-6"
              >
                {/* Dossier Top Tab Strip */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-amber-300 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-amber-200">
                      {currentScenario.code}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Hồ sơ {safeIdx + 1}/{deck.length} • Chương {currentScenario.chapter}
                    </span>
                    {progress.masteredIds.includes(currentScenario.id) && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                        ✓ Đã thuộc
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {currentScenario.difficulty === 'multi' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-extrabold text-purple-900 ring-1 ring-purple-300">
                        <Users className="h-3 w-3" /> Chọn 2 cơ quan phối hợp!
                      </span>
                    )}
                    {currentScenario.difficulty === 'tricky' && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 ring-1 ring-amber-300">
                        🎭 Bẫy dễ nhầm
                      </span>
                    )}
                    {currentScenario.is2025Update && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-extrabold text-red-800 ring-1 ring-red-300">
                        <Sparkles className="h-3 w-3" /> Luật mới 2025
                      </span>
                    )}
                  </div>
                </div>

                {/* Persona Block */}
                <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-white/90 p-3.5 sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 text-3xl shadow-inner ring-2 ring-amber-300/70">
                    {currentScenario.persona.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h2 className="text-base font-black text-slate-900 sm:text-lg">
                        {currentScenario.persona.name}
                      </h2>
                      <span className="text-xs font-bold text-slate-500">
                        {currentScenario.persona.age} tuổi • {currentScenario.persona.job}
                      </span>
                    </div>

                    {/* Location Route Badges */}
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-amber-950 ring-1 ring-amber-200">
                        🏡 <span className="text-slate-500">Thường trú:</span>{' '}
                        <strong>{currentScenario.persona.hometown}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2 py-1 text-teal-950 ring-1 ring-teal-200">
                        <MapPin className="h-3 w-3 text-teal-700" />
                        <span className="text-slate-500">Đang ở:</span>{' '}
                        <strong>{currentScenario.persona.currentResidence}</strong>
                      </span>
                      {currentScenario.persona.incidentLocation && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2 py-1 text-rose-950 ring-1 ring-rose-200">
                          📌 <span className="text-slate-500">Nơi xảy ra:</span>{' '}
                          <strong>{currentScenario.persona.incidentLocation}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Case Title & Colloquial Story */}
                <div className="space-y-2">
                  <h3 className="text-lg font-black leading-snug text-red-950 sm:text-xl">
                    “{currentScenario.title}”
                  </h3>
                  <div className="rounded-2xl border-l-4 border-red-700 bg-amber-50/60 px-4 py-3.5">
                    <p className="text-sm font-medium leading-relaxed text-slate-800 sm:text-[15.5px]">
                      {currentScenario.situation}
                    </p>
                  </div>
                </div>

                {/* Stamp Feedback Banner on Correct / Alternate */}
                {status === 'correct' && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50/90 p-3.5">
                    <StampOverlay
                      variant="correct"
                      text="TIẾP NHẬN HỒ SƠ!"
                      subtext={`+${lastXpEarned} XP • Đúng cửa chuẩn chỉnh`}
                    />
                    <div className="text-right text-xs font-bold text-emerald-900">
                      <div>Bác chỉ đường quá mát tay! 🎉</div>
                      <div className="text-[11px] font-medium text-emerald-700">
                        Mẹo: Bạn vẫn có thể bấm thử 1 Bộ sai bên phải để xem cán bộ "đứng hình" chơi!
                      </div>
                    </div>
                  </div>
                )}

                {status === 'alternate' && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/95 p-3.5">
                    <StampOverlay
                      variant="alternate"
                      text="CỬA PHỐI HỢP HỢP LỆ!"
                      subtext={`+${lastXpEarned} XP • Có thể nộp cửa chính bên dưới`}
                    />
                    <div className="text-xs font-semibold text-amber-900">
                      Cơ quan bạn chọn cũng có thể tiếp nhận/phối hợp, nhưng cửa chính tối ưu nhất được ghi bên dưới!
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Wrong Door Comedy Stage (appears on wrong answer OR when user clicks a wrong door for fun after solving!) */}
            <AnimatePresence mode="wait">
              {wrongReactionData && wrongPicked && (
                <WrongReactionStage
                  key={`${currentScenario.id}-${wrongPicked}`}
                  pickedAgency={wrongPicked}
                  expectedAgencies={currentScenario.primaryAgencies}
                  reaction={wrongReactionData.reaction}
                  isNewUnlock={isNewMatrixUnlock}
                />
              )}
            </AnimatePresence>

            {/* STAGE 2 EXPERT BONUS CHALLENGE */}
            <AnimatePresence>
              {progress.depthMode === 'expert' &&
                (status === 'correct' || status === 'alternate') && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="dossier-paper rounded-2xl border-2 border-indigo-300 bg-indigo-50/40 p-4 sm:p-5"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="rounded-md bg-indigo-700 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                          🎯 Tầng 2 — Chế Độ Chuyên Gia (+30 XP Thưởng)
                        </span>
                        <h4 className="mt-1 text-sm font-black text-slate-900">
                          Cụ thể bác nên gõ ở CẤP nào và ĐỊA BÀN nào trước?
                        </h4>
                      </div>
                      {stage2Submitted && (
                        <StampOverlay
                          variant={stage2Perfect ? 'bonus' : 'alternate'}
                          text={stage2Perfect ? 'CHUẨN CẢ 2 TẦNG!' : 'XEM LỘ TRÌNH DƯỚI'}
                          subtext={stage2Perfect ? '+30 XP Bonus!' : 'Học thêm quy tắc địa bàn'}
                        />
                      )}
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="mb-1.5 text-[11px] font-extrabold uppercase text-slate-600">
                          1. Cấp giải quyết chính:
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                          {(Object.keys(ROUTING_LEVEL_META) as RoutingLevel[]).map((lvl) => {
                            const meta = ROUTING_LEVEL_META[lvl];
                            const isPicked = pickedLevel === lvl;
                            const isCorrectLvl = currentScenario.routing.level === lvl;
                            return (
                              <button
                                key={lvl}
                                disabled={stage2Submitted}
                                onClick={() => {
                                  soundEngine.playClick();
                                  setPickedLevel(lvl);
                                }}
                                className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition ${
                                  stage2Submitted
                                    ? isCorrectLvl
                                      ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                                      : isPicked
                                      ? 'border-red-400 bg-red-100 text-red-900'
                                      : 'border-slate-200 bg-white/60 text-slate-400'
                                    : isPicked
                                    ? 'border-indigo-700 bg-indigo-700 text-white shadow-sm'
                                    : 'border-amber-200 bg-white text-slate-700 hover:border-indigo-400'
                                }`}
                              >
                                <span className="mr-1">{meta.icon}</span>
                                {meta.shortLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="mb-1.5 text-[11px] font-extrabold uppercase text-slate-600">
                          2. Địa bàn thực hiện (Quê quán vs Tạm trú vs Nơi xảy ra):
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                          {(Object.keys(LOCATION_RULE_META) as LocationRule[]).map((loc) => {
                            const meta = LOCATION_RULE_META[loc];
                            const isPicked = pickedLoc === loc;
                            const isCorrectLoc = currentScenario.routing.locationRule === loc;
                            return (
                              <button
                                key={loc}
                                disabled={stage2Submitted}
                                onClick={() => {
                                  soundEngine.playClick();
                                  setPickedLoc(loc);
                                }}
                                className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition ${
                                  stage2Submitted
                                    ? isCorrectLoc
                                      ? 'border-emerald-500 bg-emerald-100 text-emerald-950'
                                      : isPicked
                                      ? 'border-red-400 bg-red-100 text-red-900'
                                      : 'border-slate-200 bg-white/60 text-slate-400'
                                    : isPicked
                                    ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                                    : 'border-amber-200 bg-white text-slate-700 hover:border-teal-400'
                                }`}
                              >
                                <span className="mr-1">{meta.icon}</span>
                                {meta.shortLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {!stage2Submitted && (
                        <div className="flex justify-end">
                          <button
                            disabled={!pickedLevel || !pickedLoc}
                            onClick={handleSubmitStage2}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Trophy className="h-3.5 w-3.5" /> Chốt Cấp & Địa Bàn (+30 XP)
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
            </AnimatePresence>

            {/* Detailed Routing Reveal Card */}
            {status !== 'idle' &&
              (progress.depthMode === 'quick' ||
                status === 'wrong' ||
                stage2Submitted) && <RoutingRevealCard scenario={currentScenario} />}

            {/* Bottom Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {mode === 'play' ? (
                <button
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-xs transition hover:bg-amber-50"
                >
                  <ArrowLeft className="h-4 w-4" /> Hồ sơ trước
                </button>
              ) : (
                <div className="text-xs font-bold text-slate-500">
                  Mạng còn lại: {hearts}/3
                </div>
              )}

              <div className="flex items-center gap-2">
                {status === 'wrong' && mode === 'play' && (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      resetQuestionState();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400 bg-amber-100 px-4 py-2.5 text-xs font-extrabold text-amber-950 transition hover:bg-amber-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Chọn lại
                  </button>
                )}

                <button
                  onClick={handleNext}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold shadow-sm transition active:scale-95 ${
                    status !== 'idle'
                      ? 'bg-red-800 text-amber-100 hover:bg-red-700'
                      : 'border border-amber-300 bg-white text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  {status !== 'idle' ? 'Hồ sơ tiếp theo (Enter)' : 'Bỏ qua hồ sơ này'}{' '}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Interactive 18-Agency Hallway */}
          <div className="lg:col-span-5">
            <div className="dossier-paper sticky top-20 rounded-3xl border border-amber-300/90 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    🏛️ CHỌN ĐÚNG CỬA CƠ QUAN (18 ĐẦU MỐI)
                  </h3>
                  <p className="text-[11px] font-medium text-slate-500">
                    {status !== 'idle'
                      ? 'Bấm cửa sai bất kỳ để xem thêm phản ứng hài hước!'
                      : currentScenario.primaryAgencies.length === 2
                      ? `Tình huống liên ngành: Chọn đúng 2 cơ quan (${selectedAgencies.length}/2) rồi bấm Chốt!`
                      : 'Bấm trực tiếp vào Bộ / Cơ quan ngang Bộ / Tòa án phụ trách.'}
                  </p>
                </div>
              </div>

              {/* Quick search inside 18 doors */}
              <div className="relative mb-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={agencySearch}
                  onChange={(e) => setAgencySearch(e.target.value)}
                  placeholder="Tìm nhanh tên Bộ/Sở/Tòa án..."
                  className="w-full rounded-xl border border-amber-200 bg-white py-1.5 pl-8 pr-3 text-xs font-medium text-slate-800 outline-none focus:border-red-600"
                />
              </div>

              {/* Multi-agency Confirm Bar */}
              {currentScenario.primaryAgencies.length === 2 && status === 'idle' && (
                <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-purple-300 bg-purple-50 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-1 text-xs font-bold text-purple-900">
                    <span>Đã chọn:</span>
                    {selectedAgencies.length === 0 ? (
                      <span className="font-normal text-purple-600">Chưa chọn cửa nào</span>
                    ) : (
                      selectedAgencies.map((id) => (
                        <span
                          key={id}
                          className="rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-purple-900 ring-1 ring-purple-300"
                        >
                          {AGENCY_MAP[id].icon} {AGENCY_MAP[id].shortName}
                        </span>
                      ))
                    )}
                  </div>
                  <button
                    disabled={selectedAgencies.length !== 2}
                    onClick={handleSubmitMulti}
                    className="shrink-0 rounded-lg bg-purple-700 px-3 py-1.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Chốt 2 cửa!
                  </button>
                </div>
              )}

              {/* Grouped 18 Doors */}
              <div className="max-h-[65vh] space-y-3 overflow-y-auto pr-1">
                {AGENCY_GROUPS.map((group) => {
                  const items = filteredAgenciesForGrid.filter((a) => a.group === group.id);
                  if (items.length === 0) return null;
                  return (
                    <div key={group.id}>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: group.badgeColor }}
                        />
                        {group.shortTitle}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {items.map((agency) => {
                          const isSelected = selectedAgencies.includes(agency.id);
                          const isCorrectAnswer =
                            status !== 'idle' &&
                            currentScenario.primaryAgencies.includes(agency.id);
                          const isWrongSelected =
                            status !== 'idle' && wrongPicked === agency.id;

                          return (
                            <motion.button
                              key={agency.id}
                              whileHover={{ y: -2, scale: 1.01 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleToggleDoor(agency.id)}
                              className={`group relative flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition ${
                                isCorrectAnswer
                                  ? 'border-emerald-600 bg-emerald-100 text-emerald-950 shadow-sm ring-2 ring-emerald-400/60'
                                  : isWrongSelected
                                  ? 'border-red-600 bg-red-100 text-red-950 ring-2 ring-red-300'
                                  : isSelected
                                  ? 'border-purple-700 bg-purple-100 text-purple-950 ring-2 ring-purple-400/60'
                                  : 'border-amber-200/90 bg-white text-slate-800 hover:border-red-400 hover:bg-amber-50/70'
                              }`}
                            >
                              <span className="text-lg leading-none">{agency.icon}</span>
                              <div className="min-w-0 flex-1 leading-tight">
                                <div className="truncate text-xs font-extrabold">
                                  {agency.shortName}
                                </div>
                                <div className="truncate text-[9.5px] font-medium text-slate-500">
                                  {agency.id === 'TAND'
                                    ? 'Xét xử dân sự'
                                    : agency.id === 'VPCP'
                                    ? 'dichvucong.gov.vn'
                                    : agency.provincialUnit.split('•')[0].trim()}
                                </div>
                              </div>
                              {isCorrectAnswer && (
                                <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
