import { AGENCIES } from '../src/data/agencies';
import { ALL_SCENARIOS } from '../src/data/scenarios';
import { RAW_WRONG_MATRIX, TOTAL_MATRIX_CELLS } from '../src/data/wrongMatrix';
import type { AgencyId, LocationRule, RoutingLevel } from '../src/types/game';

const validAgencies = new Set<AgencyId>(AGENCIES.map((a) => a.id));
const validLevels = new Set<RoutingLevel>(['XA', 'SO_TINH', 'BO_TW', 'TOA_AN', 'ONLINE_TW', 'NUOC_NGOAI']);
const validLocations = new Set<LocationRule>([
  'THUONG_TRU',
  'TAM_TRU_OR_THUONG_TRU',
  'NOI_XAY_RA',
  'TOAN_QUOC',
  'NUOC_NGOAI',
]);

const errors: string[] = [];

// 1. Validate scenario count
if (ALL_SCENARIOS.length !== 300) {
  errors.push(`Expected 300 scenarios, found ${ALL_SCENARIOS.length}`);
}

const seenIds = new Set<number>();
const seenCodes = new Set<string>();
const seenTitles = new Set<string>();
const agencyCounts: Record<string, number> = {};
const chapterCounts: Record<number, number> = {};
let multiCount = 0;
let trickyCount = 0;
let basicCount = 0;
let update2025Count = 0;
let locationSensitiveCount = 0;
let customReactionCount = 0;

for (const s of ALL_SCENARIOS) {
  if (seenIds.has(s.id)) errors.push(`Duplicate ID: ${s.id}`);
  seenIds.add(s.id);

  if (seenCodes.has(s.code)) errors.push(`Duplicate code: ${s.code}`);
  seenCodes.add(s.code);

  const normTitle = s.title.trim().toLowerCase();
  if (seenTitles.has(normTitle)) errors.push(`Duplicate title on #${s.id}: ${s.title}`);
  seenTitles.add(normTitle);

  chapterCounts[s.chapter] = (chapterCounts[s.chapter] ?? 0) + 1;

  if (s.difficulty === 'multi') {
    multiCount++;
    if (s.primaryAgencies.length !== 2) {
      errors.push(`Scenario #${s.id} is multi but has ${s.primaryAgencies.length} primaryAgencies`);
    }
    if (s.primaryAgencies[0] === s.primaryAgencies[1]) {
      errors.push(`Scenario #${s.id} has duplicate primaryAgencies`);
    }
  } else {
    if (s.difficulty === 'tricky') trickyCount++;
    if (s.difficulty === 'basic') basicCount++;
    if (s.primaryAgencies.length !== 1) {
      errors.push(`Scenario #${s.id} is ${s.difficulty} but has ${s.primaryAgencies.length} primaryAgencies`);
    }
  }

  for (const a of s.primaryAgencies) {
    if (!validAgencies.has(a)) errors.push(`Scenario #${s.id} invalid agency ${a}`);
    agencyCounts[a] = (agencyCounts[a] ?? 0) + 1;
  }

  if (s.acceptableAlternate) {
    for (const a of s.acceptableAlternate) {
      if (!validAgencies.has(a)) errors.push(`Scenario #${s.id} invalid alternate agency ${a}`);
    }
  }

  if (!validLevels.has(s.routing.level)) {
    errors.push(`Scenario #${s.id} invalid routing.level: ${s.routing.level}`);
  }
  if (!validLocations.has(s.routing.locationRule)) {
    errors.push(`Scenario #${s.id} invalid routing.locationRule: ${s.routing.locationRule}`);
  }
  if (!s.persona.name || !s.persona.hometown || !s.persona.currentResidence) {
    errors.push(`Scenario #${s.id} missing persona fields`);
  }
  if (!s.situation || s.situation.length < 30) {
    errors.push(`Scenario #${s.id} situation too short`);
  }
  if (!s.routing.firstStop || s.routing.escalationPath.length < 1 || s.routing.documents.length < 1) {
    errors.push(`Scenario #${s.id} incomplete routing details`);
  }

  if (s.is2025Update) update2025Count++;
  if (s.isLocationSensitive) locationSensitiveCount++;
  if (s.customWrongReactions && Object.keys(s.customWrongReactions).length > 0) {
    customReactionCount += Object.keys(s.customWrongReactions).length;
  }
}

// Check IDs 1..300 contiguous
for (let i = 1; i <= 300; i++) {
  if (!seenIds.has(i)) errors.push(`Missing scenario ID: ${i}`);
}

// Check all 18 agencies represented
for (const a of AGENCIES) {
  if (!agencyCounts[a.id] || agencyCounts[a.id] < 5) {
    errors.push(`Agency ${a.id} has too few scenarios: ${agencyCounts[a.id] ?? 0}`);
  }
}

// Check 18x17 = 306 wrong matrix cells
let matrixCount = 0;
for (const exp of AGENCIES) {
  for (const pick of AGENCIES) {
    if (exp.id === pick.id) continue;
    const cell = RAW_WRONG_MATRIX[exp.id]?.[pick.id];
    if (!cell || !cell.d || !cell.b) {
      errors.push(`Missing wrongMatrix cell: ${exp.id} -> ${pick.id}`);
    } else {
      matrixCount++;
    }
  }
}

console.log('=== VALIDATION SUMMARY ===');
console.log(`Scenarios: ${ALL_SCENARIOS.length} / 300`);
console.log(`Basic: ${basicCount} | Tricky: ${trickyCount} | Multi (2-agency): ${multiCount}`);
console.log(`2025 Update tagged: ${update2025Count} | Location-sensitive: ${locationSensitiveCount}`);
console.log(`Custom scenario wrong reactions: ${customReactionCount}`);
console.log(`Wrong Matrix cells: ${matrixCount} / ${TOTAL_MATRIX_CELLS}`);
console.log('Per Chapter:', chapterCounts);
console.log('Per Agency:', agencyCounts);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) {
    console.error('  -', e);
  }
  process.exit(1);
}

console.log('\nALL DATA INTEGRITY CHECKS PASSED 100%!');
