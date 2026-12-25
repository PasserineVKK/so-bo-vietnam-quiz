import { useCallback, useEffect, useState } from 'react';
import type { PlayDepthMode, PlayerProgress } from '../types/game';
import { soundEngine } from '../utils/sound';

const STORAGE_KEY = 'sobo_vietnam_quiz_progress_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  xp: 0,
  masteredIds: [],
  wrongIds: [],
  unlockedMatrixPairs: [],
  bestStreak: 0,
  survivalBestScore: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  soundEnabled: true,
  depthMode: 'quick',
};

function loadInitialProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
      unlockedMatrixPairs: Array.isArray(parsed.unlockedMatrixPairs)
        ? parsed.unlockedMatrixPairs
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<PlayerProgress>(loadInitialProgress);

  useEffect(() => {
    soundEngine.enabled = progress.soundEnabled;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota issues
    }
  }, [progress]);

  const recordCorrect = useCallback((scenarioId: number, xpEarned: number, streak: number) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      masteredIds: prev.masteredIds.includes(scenarioId)
        ? prev.masteredIds
        : [...prev.masteredIds, scenarioId],
      wrongIds: prev.wrongIds.filter((id) => id !== scenarioId),
      bestStreak: Math.max(prev.bestStreak, streak),
      totalAnswered: prev.totalAnswered + 1,
      totalCorrect: prev.totalCorrect + 1,
    }));
  }, []);

  const recordBonusXp = useCallback((xpEarned: number) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
    }));
  }, []);

  const recordWrong = useCallback((scenarioId: number, matrixPairKey: string) => {
    setProgress((prev) => ({
      ...prev,
      wrongIds: prev.wrongIds.includes(scenarioId)
        ? prev.wrongIds
        : [...prev.wrongIds, scenarioId],
      unlockedMatrixPairs: prev.unlockedMatrixPairs.includes(matrixPairKey)
        ? prev.unlockedMatrixPairs
        : [...prev.unlockedMatrixPairs, matrixPairKey],
      totalAnswered: prev.totalAnswered + 1,
    }));
  }, []);

  const unlockMatrixPair = useCallback((pairKey: string) => {
    setProgress((prev) =>
      prev.unlockedMatrixPairs.includes(pairKey)
        ? prev
        : { ...prev, unlockedMatrixPairs: [...prev.unlockedMatrixPairs, pairKey] }
    );
  }, []);

  const recordSurvivalScore = useCallback((score: number) => {
    setProgress((prev) => ({
      ...prev,
      survivalBestScore: Math.max(prev.survivalBestScore, score),
    }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const setDepthMode = useCallback((mode: PlayDepthMode) => {
    setProgress((prev) => ({ ...prev, depthMode: mode }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    recordCorrect,
    recordBonusXp,
    recordWrong,
    unlockMatrixPair,
    recordSurvivalScore,
    toggleSound,
    setDepthMode,
    resetProgress,
  };
}
