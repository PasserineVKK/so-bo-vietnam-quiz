export type AgencyId =
  | 'BQP'      // Bộ Quốc phòng
  | 'BCA'      // Bộ Công an
  | 'BNG'      // Bộ Ngoại giao
  | 'BNV'      // Bộ Nội vụ
  | 'BTP'      // Bộ Tư pháp
  | 'BTC'      // Bộ Tài chính
  | 'BCT'      // Bộ Công Thương
  | 'BNNMT'    // Bộ Nông nghiệp và Môi trường
  | 'BXD'      // Bộ Xây dựng
  | 'BKHCN'    // Bộ Khoa học và Công nghệ
  | 'BGDDT'    // Bộ Giáo dục và Đào tạo
  | 'BYT'      // Bộ Y tế
  | 'BVHTTDL'  // Bộ Văn hóa, Thể thao và Du lịch
  | 'BDTTG'    // Bộ Dân tộc và Tôn giáo
  | 'NHNN'     // Ngân hàng Nhà nước Việt Nam
  | 'TTCP'     // Thanh tra Chính phủ
  | 'VPCP'     // Văn phòng Chính phủ (Cổng DVCQG)
  | 'TAND';    // Tòa án nhân dân (Cơ quan Tư pháp độc lập)

export type AgencyGroupId =
  | 'security_internal'
  | 'economy_infra'
  | 'culture_social'
  | 'ministerial_level'
  | 'judiciary';

export type RoutingLevel =
  | 'XA'          // Cấp Xã / Phường / Đặc khu (UBND xã, Công an xã, Ban CHQS xã)
  | 'SO_TINH'     // Cấp Sở / Tỉnh / Thành phố / Khu vực
  | 'BO_TW'       // Cấp Bộ / Cục Trung ương
  | 'TOA_AN'      // Tòa án nhân dân khu vực / cấp tỉnh
  | 'ONLINE_TW'   // Cổng DVCQG / VNeID / Trực tuyến toàn quốc
  | 'NUOC_NGOAI'; // Đại sứ quán / Lãnh sự quán VN ở nước ngoài

export type LocationRule =
  | 'THUONG_TRU'             // Bắt buộc / ưu tiên nơi Thường trú (quê quán)
  | 'TAM_TRU_OR_THUONG_TRU'  // Nơi Tạm trú hoặc Thường trú đều được
  | 'NOI_XAY_RA'             // Nơi xảy ra vụ việc / nơi có đất / trụ sở công ty
  | 'TOAN_QUOC'              // Không phụ thuộc địa giới hành chính / Toàn quốc
  | 'NUOC_NGOAI';            // Tại quốc gia đang ở nước ngoài

export type WrongEffectType =
  | 'stamp-reject'
  | 'whistle-shake'
  | 'gavel-bonk'
  | 'paper-fly'
  | 'siren-flash'
  | 'sweat-drop'
  | 'megaphone'
  | 'confetti-oops';

export type NpcMood =
  | 'awkward'
  | 'shocked'
  | 'laughing'
  | 'facepalm'
  | 'salute'
  | 'sweat'
  | 'confused'
  | 'dramatic';

export interface AgencyInfo {
  id: AgencyId;
  name: string;
  shortName: string;
  group: AgencyGroupId;
  groupLabel: string;
  provincialUnit: string;
  communeUnit: string;
  specialNote150?: string; // Ghi chú Sở đặc thù theo NĐ 150/2025/NĐ-CP
  summary: string;
  keyTasks: string[];
  update2025?: string;
  color: string;       // Hex accent
  bgClass: string;     // Tailwind soft bg
  borderClass: string; // Tailwind border
  textClass: string;   // Tailwind text accent
  icon: string;        // Emoji emblem
  npcRole: string;     // Default receptionist title for comedy matrix
  npcAvatar: string;   // Emoji face for NPC
}

export interface Persona {
  name: string;
  age: number;
  job: string;
  avatar: string;
  hometown: string;          // Nơi thường trú
  currentResidence: string;  // Nơi đang sinh sống / tạm trú
  incidentLocation?: string; // Nơi xảy ra sự việc (nếu khác)
}

export interface RoutingDetail {
  level: RoutingLevel;
  locationRule: LocationRule;
  firstStop: string;
  escalationPath: string[];
  documents: string[];
  explanation: string;
  lawNote2025?: string;
}

export interface WrongReaction {
  npcRole: string;
  npcAvatar: string;
  npcMood: NpcMood;
  dialogue: string;
  effectType: WrongEffectType;
  badgeTitle: string;
  punchlineTip: string;
}

export type WrongReactionOverride = Partial<WrongReaction> & {
  dialogue: string;
};

export interface Scenario {
  id: number;
  code: string;
  chapter: number;
  title: string;
  difficulty: 'basic' | 'tricky' | 'multi';
  is2025Update?: boolean;
  isLocationSensitive?: boolean;
  persona: Persona;
  situation: string;
  primaryAgencies: AgencyId[]; // 1 agency or 2 agencies (if multi)
  acceptableAlternate?: AgencyId[];
  routing: RoutingDetail;
  customWrongReactions?: Partial<Record<AgencyId, WrongReactionOverride>>;
  tags: string[];
}

export interface ChapterInfo {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  accentColor: string;
  description: string;
}

export type AppScreen =
  | 'home'
  | 'play'
  | 'campaign'
  | 'survival'
  | 'matrix'
  | 'handbook';

export type PlayDepthMode = 'quick' | 'expert';

export interface PlayFilters {
  agency: AgencyId | 'ALL';
  difficulty: 'ALL' | 'basic' | 'tricky' | 'multi';
  only2025: boolean;
  onlyLocation: boolean;
  onlyUnmastered: boolean;
  chapter: number | 'ALL';
}

export interface PlayerProgress {
  xp: number;
  masteredIds: number[];
  wrongIds: number[];
  unlockedMatrixPairs: string[]; // "EXPECTED->PICKED"
  bestStreak: number;
  survivalBestScore: number;
  totalAnswered: number;
  totalCorrect: number;
  soundEnabled: boolean;
  depthMode: PlayDepthMode;
}
