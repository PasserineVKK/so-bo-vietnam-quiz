import type { AgencyId, PlayFilters, Scenario } from '../../types/game';
import { CHAPTER_01_SCENARIOS } from './chapter01';
import { CHAPTER_02_SCENARIOS } from './chapter02';
import { CHAPTER_03_SCENARIOS } from './chapter03';
import { CHAPTER_04_SCENARIOS } from './chapter04';
import { CHAPTER_05_SCENARIOS } from './chapter05';
import { CHAPTER_06_SCENARIOS } from './chapter06';
import { CHAPTER_07_SCENARIOS } from './chapter07';
import { CHAPTER_08_SCENARIOS } from './chapter08';
import { CHAPTER_09_SCENARIOS } from './chapter09';
import { CHAPTER_10_SCENARIOS } from './chapter10';

export const ALL_SCENARIOS: Scenario[] = [
  ...CHAPTER_01_SCENARIOS,
  ...CHAPTER_02_SCENARIOS,
  ...CHAPTER_03_SCENARIOS,
  ...CHAPTER_04_SCENARIOS,
  ...CHAPTER_05_SCENARIOS,
  ...CHAPTER_06_SCENARIOS,
  ...CHAPTER_07_SCENARIOS,
  ...CHAPTER_08_SCENARIOS,
  ...CHAPTER_09_SCENARIOS,
  ...CHAPTER_10_SCENARIOS,
];

export function getScenariosByChapter(chapter: number): Scenario[] {
  return ALL_SCENARIOS.filter((s) => s.chapter === chapter);
}

export function filterScenarios(
  filters: PlayFilters,
  masteredIds: number[]
): Scenario[] {
  const masteredSet = new Set(masteredIds);
  return ALL_SCENARIOS.filter((s) => {
    if (filters.chapter !== 'ALL' && s.chapter !== filters.chapter) return false;
    if (filters.agency !== 'ALL' && !s.primaryAgencies.includes(filters.agency)) return false;
    if (filters.difficulty !== 'ALL' && s.difficulty !== filters.difficulty) return false;
    if (filters.only2025 && !s.is2025Update) return false;
    if (filters.onlyLocation && !s.isLocationSensitive) return false;
    if (filters.onlyUnmastered && masteredSet.has(s.id)) return false;
    return true;
  });
}

export function getAgencyDistribution(): Record<AgencyId, number> {
  const counts = {} as Record<AgencyId, number>;
  for (const s of ALL_SCENARIOS) {
    for (const a of s.primaryAgencies) {
      counts[a] = (counts[a] ?? 0) + 1;
    }
  }
  return counts;
}
