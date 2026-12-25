import type { AgencyId, Scenario, WrongReaction } from '../types/game';
import { AGENCY_MAP } from './agencies';
import { WRONG_MATRIX_PART_1, type MatrixCellSpec } from './wrongMatrixPart1';
import { WRONG_MATRIX_PART_2 } from './wrongMatrixPart2';

export const RAW_WRONG_MATRIX: Record<AgencyId, Partial<Record<AgencyId, MatrixCellSpec>>> = {
  ...WRONG_MATRIX_PART_1,
  ...WRONG_MATRIX_PART_2,
} as Record<AgencyId, Partial<Record<AgencyId, MatrixCellSpec>>>;

export function getMatrixReaction(expected: AgencyId, picked: AgencyId): WrongReaction {
  const pickedInfo = AGENCY_MAP[picked];
  const expectedInfo = AGENCY_MAP[expected];
  const spec = RAW_WRONG_MATRIX[expected]?.[picked];

  if (spec) {
    return {
      npcRole: pickedInfo.npcRole,
      npcAvatar: pickedInfo.npcAvatar,
      npcMood: spec.m,
      dialogue: spec.d,
      effectType: spec.e,
      badgeTitle: spec.b,
      punchlineTip: spec.t,
    };
  }

  return {
    npcRole: pickedInfo.npcRole,
    npcAvatar: pickedInfo.npcAvatar,
    npcMood: 'awkward',
    dialogue: `${pickedInfo.npcRole} gãi đầu: "Ôi bác gõ nhầm cửa rồi, chuyện này thuộc thẩm quyền của ${expectedInfo.name} chứ bên ${pickedInfo.shortName} em không nhận hồ sơ này được ạ!"`,
    effectType: 'stamp-reject',
    badgeTitle: 'Gõ Nhầm Cửa Rồi Bác Ơi',
    punchlineTip: `Thẩm quyền đúng: ${expectedInfo.name}.`,
  };
}

export function getWrongReactionForScenario(
  scenario: Scenario,
  picked: AgencyId
): { reaction: WrongReaction; pairKey: string; expectedAnchor: AgencyId } {
  const expectedAnchor = scenario.primaryAgencies[0];
  const base = getMatrixReaction(expectedAnchor, picked);
  const override = scenario.customWrongReactions?.[picked];

  const reaction: WrongReaction = override
    ? {
        ...base,
        ...override,
      }
    : base;

  return {
    reaction,
    pairKey: `${expectedAnchor}->${picked}`,
    expectedAnchor,
  };
}

export const TOTAL_MATRIX_CELLS = 18 * 17; // 306 unique off-diagonal wrong-door pairs
