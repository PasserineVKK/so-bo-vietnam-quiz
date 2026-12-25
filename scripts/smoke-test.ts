import { AGENCIES, getRankForXp } from '../src/data/agencies';
import { ALL_SCENARIOS, filterScenarios } from '../src/data/scenarios';
import { getWrongReactionForScenario } from '../src/data/wrongMatrix';

const issues: string[] = [];

// 1. Test all 300 x 17 wrong-door combinations (5,100 combinations!)
let totalChecked = 0;
for (const scenario of ALL_SCENARIOS) {
  // Check customWrongReactions don't collide with primaryAgencies
  if (scenario.customWrongReactions) {
    for (const key of Object.keys(scenario.customWrongReactions)) {
      if (scenario.primaryAgencies.includes(key as never)) {
        issues.push(`Scenario #${scenario.id} (${scenario.code}) has customWrongReaction for its own primaryAgency ${key}`);
      }
    }
  }

  for (const agency of AGENCIES) {
    if (scenario.primaryAgencies.includes(agency.id)) continue;
    const { reaction, pairKey } = getWrongReactionForScenario(scenario, agency.id);
    if (!reaction.dialogue || reaction.dialogue.length < 15) {
      issues.push(`Short/empty dialogue for #${scenario.id} -> ${agency.id}`);
    }
    if (!reaction.badgeTitle || !reaction.npcRole || !pairKey.includes('->')) {
      issues.push(`Malformed reaction metadata for #${scenario.id} -> ${agency.id}`);
    }
    totalChecked++;
  }

  // Check 2025 2-tier local government consistency in firstStop / persona addresses
  const districtRegex = /\b(UBND quận|UBND huyện|Công an quận|Công an huyện|TAND quận|TAND huyện|quận \d|quận [A-ZĐ]|huyện [A-ZĐ])/i;
  if (districtRegex.test(scenario.persona.hometown)) {
    issues.push(`District reference in #${scenario.id} hometown: ${scenario.persona.hometown}`);
  }
  if (districtRegex.test(scenario.persona.currentResidence)) {
    issues.push(`District reference in #${scenario.id} currentResidence: ${scenario.persona.currentResidence}`);
  }
  if (districtRegex.test(scenario.routing.firstStop)) {
    issues.push(`District reference in #${scenario.id} firstStop: ${scenario.routing.firstStop}`);
  }
}

// 2. Verify iconic HS-103 pension -> BQP dialogue
const pensionScenario = ALL_SCENARIOS.find((s) => s.id === 103);
if (!pensionScenario) {
  issues.push('Missing HS-103 pension scenario');
} else {
  const { reaction } = getWrongReactionForScenario(pensionScenario, 'BQP');
  if (!reaction.dialogue.includes('vượt kỳ vọng') || !reaction.dialogue.includes('nhập ngũ')) {
    issues.push(`HS-103 -> BQP missing iconic dialogue: ${reaction.dialogue}`);
  }
}

// 3. Test filter combinations
const multiList = filterScenarios(
  { agency: 'ALL', chapter: 'ALL', difficulty: 'multi', only2025: false, onlyLocation: false, onlyUnmastered: false },
  []
);
const updateList = filterScenarios(
  { agency: 'ALL', chapter: 'ALL', difficulty: 'ALL', only2025: true, onlyLocation: false, onlyUnmastered: false },
  []
);
const locList = filterScenarios(
  { agency: 'ALL', chapter: 'ALL', difficulty: 'ALL', only2025: false, onlyLocation: true, onlyUnmastered: false },
  []
);

if (multiList.length < 50) issues.push(`Expected >=50 multi scenarios, got ${multiList.length}`);
if (updateList.length < 50) issues.push(`Expected >=50 2025-update scenarios, got ${updateList.length}`);
if (locList.length < 50) issues.push(`Expected >=50 location-sensitive scenarios, got ${locList.length}`);

// 4. Test XP rank progression
for (const xp of [0, 200, 400, 1200, 2500, 4500, 7500, 9999]) {
  const rank = getRankForXp(xp);
  if (!rank.current.title || rank.progressPct < 0 || rank.progressPct > 100) {
    issues.push(`Invalid rank computation at xp=${xp}`);
  }
}

console.log(`Checked ${totalChecked} wrong-door scenario combinations.`);
console.log(`Filters -> multi: ${multiList.length}, 2025: ${updateList.length}, location: ${locList.length}`);
if (issues.length > 0) {
  console.error(`SMOKE TEST FOUND ${issues.length} ISSUE(S):`);
  for (const i of issues.slice(0, 30)) console.error('  -', i);
  process.exit(1);
}
console.log('ALL SMOKE & 2025-CONSISTENCY TESTS PASSED 100%!');
