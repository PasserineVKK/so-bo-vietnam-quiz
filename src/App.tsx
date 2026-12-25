import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { CampaignScreen } from './components/CampaignScreen';
import { HandbookScreen } from './components/HandbookScreen';
import { HomeScreen } from './components/HomeScreen';
import { MatrixExplorer } from './components/MatrixExplorer';
import { Navbar } from './components/Navbar';
import { QuizArena } from './components/QuizArena';
import { useProgress } from './hooks/useProgress';
import type { AgencyId, AppScreen, PlayFilters } from './types/game';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [playPreset, setPlayPreset] = useState<Partial<PlayFilters>>({});
  const [targetScenarioId, setTargetScenarioId] = useState<number | null>(null);
  const [arenaKey, setArenaKey] = useState(0);

  const {
    progress,
    recordCorrect,
    recordBonusXp,
    recordWrong,
    unlockMatrixPair,
    recordSurvivalScore,
    toggleSound,
    setDepthMode,
    resetProgress,
  } = useProgress();

  const openPlayWithFilters = (
    filters: Partial<PlayFilters>,
    scenarioId: number | null = null
  ) => {
    setPlayPreset(filters);
    setTargetScenarioId(scenarioId);
    setArenaKey((k) => k + 1);
    setScreen('play');
  };

  const handleQuickStartMode = (preset: 'all' | '2025' | 'multi' | 'location') => {
    if (preset === '2025') {
      openPlayWithFilters({ only2025: true });
    } else if (preset === 'multi') {
      openPlayWithFilters({ difficulty: 'multi' });
    } else if (preset === 'location') {
      openPlayWithFilters({ onlyLocation: true });
    } else {
      openPlayWithFilters({});
    }
  };

  const handlePracticeAgency = (agency: AgencyId) => {
    openPlayWithFilters({ agency });
  };

  const handleStartChapter = (chapterId: number, scenarioId?: number) => {
    openPlayWithFilters({ chapter: chapterId }, scenarioId ?? null);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        screen={screen}
        onNavigate={(next) => {
          if (next === 'play') {
            setTargetScenarioId(null);
          }
          setScreen(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        progress={progress}
        onToggleSound={toggleSound}
      />

      <main className="flex-1 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${screen}-${arenaKey}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {screen === 'home' && (
              <HomeScreen
                progress={progress}
                onNavigate={(next) => {
                  setScreen(next);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onQuickStartMode={handleQuickStartMode}
                onResetProgress={resetProgress}
              />
            )}

            {screen === 'play' && (
              <QuizArena
                mode="play"
                initialFilters={playPreset}
                initialScenarioId={targetScenarioId}
                progress={progress}
                onRecordCorrect={recordCorrect}
                onRecordBonusXp={recordBonusXp}
                onRecordWrong={recordWrong}
                onRecordSurvivalScore={recordSurvivalScore}
                onSetDepthMode={setDepthMode}
                onBackHome={() => setScreen('home')}
              />
            )}

            {screen === 'survival' && (
              <QuizArena
                mode="survival"
                progress={progress}
                onRecordCorrect={recordCorrect}
                onRecordBonusXp={recordBonusXp}
                onRecordWrong={recordWrong}
                onRecordSurvivalScore={recordSurvivalScore}
                onSetDepthMode={setDepthMode}
                onBackHome={() => setScreen('home')}
              />
            )}

            {screen === 'campaign' && (
              <CampaignScreen
                progress={progress}
                onStartChapter={handleStartChapter}
              />
            )}

            {screen === 'matrix' && (
              <MatrixExplorer
                unlockedPairs={progress.unlockedMatrixPairs}
                onUnlockPair={unlockMatrixPair}
              />
            )}

            {screen === 'handbook' && (
              <HandbookScreen onPracticeAgency={handlePracticeAgency} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-amber-200/80 bg-[#F7F1E4]/80 py-4 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          <strong className="text-red-900">Đúng Cửa Chưa Bác?</strong> — Ứng dụng học tập bộ máy hành chính Việt Nam cập nhật cải cách 2025–2026 (14 Bộ, 3 Cơ quan ngang Bộ, TAND khu vực & Chính quyền địa phương 2 cấp). Nội dung mang tính giáo dục — tra cứu chính thức tại{' '}
          <a
            href="https://dichvucong.gov.vn"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-red-800 underline hover:text-red-600"
          >
            dichvucong.gov.vn
          </a>
          .
        </div>
      </footer>
    </div>
  );
}
