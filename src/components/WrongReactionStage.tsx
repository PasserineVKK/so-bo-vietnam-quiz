import { motion } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';
import { AGENCY_MAP } from '../data/agencies';
import type { AgencyId, WrongReaction } from '../types/game';
import { StampOverlay } from './StampOverlay';

interface WrongReactionStageProps {
  pickedAgency: AgencyId;
  expectedAgencies: AgencyId[];
  reaction: WrongReaction;
  isNewUnlock?: boolean;
}

const MOOD_TAG: Record<WrongReaction['npcMood'], { label: string; emoji: string }> = {
  awkward: { label: 'Khó xử cực mạnh', emoji: '😅' },
  shocked: { label: 'Hoảng hốt nhẹ', emoji: '😱' },
  laughing: { label: 'Cười ra nước mắt', emoji: '🤣' },
  facepalm: { label: 'Vỗ trán bất lực', emoji: '🤦' },
  salute: { label: 'Nghiêm trang nhưng bó tay', emoji: '🫡' },
  sweat: { label: 'Đổ mồ hôi hột', emoji: '💦' },
  confused: { label: 'Ngơ ngác không hiểu', emoji: '🤨' },
  dramatic: { label: 'Quá sức tưởng tượng', emoji: '🎭' },
};

const EFFECT_LABEL: Record<WrongReaction['effectType'], string> = {
  'stamp-reject': 'Đóng dấu từ chối',
  'whistle-shake': 'Tuýt còi rung bàn',
  'gavel-bonk': 'Gõ búa cảnh cáo',
  'paper-fly': 'Hồ sơ bay tung tóe',
  'siren-flash': 'Đèn còi chớp nháy',
  'sweat-drop': 'Mồ hôi rớt lộp bộp',
  megaphone: 'Loa phường vang dội',
  'confetti-oops': 'Pháo giấy ngượng ngùng',
};

export function WrongReactionStage({
  pickedAgency,
  expectedAgencies,
  reaction,
  isNewUnlock,
}: WrongReactionStageProps) {
  const pickedInfo = AGENCY_MAP[pickedAgency];
  const mood = MOOD_TAG[reaction.npcMood];

  const containerAnimation =
    reaction.effectType === 'whistle-shake' || reaction.effectType === 'stamp-reject'
      ? { x: [0, -10, 10, -7, 7, -3, 3, 0] }
      : reaction.effectType === 'gavel-bonk'
      ? { y: [0, 8, -4, 6, 0] }
      : { scale: [0.97, 1.01, 1] };

  return (
    <motion.div
      key={`${pickedAgency}-${reaction.badgeTitle}`}
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1, ...containerAnimation }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-2xl border-2 border-red-300 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-4 shadow-lg sm:p-5 ${
        reaction.effectType === 'siren-flash' ? 'animate-siren-glow' : ''
      }`}
    >
      {/* Dynamic visual particles based on effectType */}
      {reaction.effectType === 'paper-fly' && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              initial={{ x: '45%', y: '50%', opacity: 0.95, rotate: 0, scale: 1 }}
              animate={{
                x: `${12 + i * 20}%`,
                y: `${i % 2 === 0 ? -15 : 105}%`,
                opacity: 0,
                rotate: i % 2 === 0 ? 140 : -160,
                scale: 0.7,
              }}
              transition={{ duration: 1.15, delay: i * 0.06, ease: 'easeOut' }}
              className="absolute text-2xl"
            >
              📄
            </motion.span>
          ))}
        </div>
      )}

      {reaction.effectType === 'sweat-drop' && (
        <div className="pointer-events-none absolute right-6 top-2 flex gap-3">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: [0, 42], opacity: [0.95, 0] }}
              transition={{ duration: 0.9, delay: i * 0.18, repeat: 2 }}
              className="text-xl"
            >
              💧
            </motion.span>
          ))}
        </div>
      )}

      {reaction.effectType === 'gavel-bonk' && (
        <motion.div
          initial={{ rotate: -45, scale: 1.3, opacity: 0 }}
          animate={{ rotate: [0, -35, 18, -15, 10, 0], scale: 1, opacity: [0, 1, 1, 1, 0.85] }}
          transition={{ duration: 0.75 }}
          className="pointer-events-none absolute right-5 top-3 text-3xl sm:text-4xl"
        >
          🔨💥
        </motion.div>
      )}

      {reaction.effectType === 'whistle-shake' && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.8, 1.25, 1], rotate: [-12, 12, -8, 8, 0], opacity: 1 }}
          transition={{ duration: 0.65 }}
          className="pointer-events-none absolute right-5 top-3 text-2xl sm:text-3xl"
        >
          📣🎵
        </motion.div>
      )}

      {reaction.effectType === 'megaphone' && (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: [1, 1.3, 1, 1.25, 1], opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute right-5 top-3 text-2xl sm:text-3xl"
        >
          📢〰️
        </motion.div>
      )}

      {reaction.effectType === 'siren-flash' && (
        <motion.div
          animate={{ rotate: [-15, 15, -15, 15, 0], scale: [1, 1.25, 1] }}
          transition={{ duration: 0.9, repeat: 1 }}
          className="pointer-events-none absolute right-5 top-3 text-2xl sm:text-3xl"
        >
          🚨
        </motion.div>
      )}

      {reaction.effectType === 'confetti-oops' && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {['😅', '🙈', '✨', '💨'].map((em, i) => (
            <motion.span
              key={i}
              initial={{ x: `${20 + i * 20}%`, y: '65%', opacity: 1, scale: 0.6 }}
              animate={{ y: '8%', opacity: 0, scale: 1.25 }}
              transition={{ duration: 1.1, delay: i * 0.08 }}
              className="absolute text-xl"
            >
              {em}
            </motion.span>
          ))}
        </div>
      )}

      {/* Header row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <StampOverlay
            variant="wrong"
            text="GÕ NHẦM CỬA!"
            subtext={`Bác vừa gõ: ${pickedInfo.shortName}`}
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {isNewUnlock && (
            <motion.span
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950 shadow-xs"
            >
              <Sparkles className="h-3 w-3" /> Mở khóa Ma trận mới!
            </motion.span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 ring-1 ring-rose-200">
            <Award className="h-3 w-3" /> {reaction.badgeTitle}
          </span>
        </div>
      </div>

      {/* NPC Dialogue Stage */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {/* NPC Avatar Card */}
        <motion.div
          animate={{ rotate: [0, -6, 6, -3, 0] }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex shrink-0 items-center gap-3 rounded-xl border border-rose-200 bg-white/95 p-3 shadow-xs sm:w-44 sm:flex-col sm:text-center"
        >
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-rose-100 text-3xl shadow-inner ring-2 ring-rose-200">
            <span>{reaction.npcAvatar}</span>
            <span className="absolute -bottom-1.5 -right-1.5 rounded-full bg-white px-1 text-sm shadow-xs">
              {mood.emoji}
            </span>
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900">{reaction.npcRole}</div>
            <div className="mt-0.5 text-[11px] font-semibold text-rose-700">
              {pickedInfo.icon} {pickedInfo.name}
            </div>
            <div className="mt-1 inline-block rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700">
              {mood.label} • {EFFECT_LABEL[reaction.effectType]}
            </div>
          </div>
        </motion.div>

        {/* Speech Bubble */}
        <div className="flex-1 space-y-2.5">
          <div className="relative rounded-2xl border-2 border-rose-200 bg-white p-4 shadow-xs">
            <p className="text-sm font-semibold leading-relaxed text-slate-800 sm:text-[15px]">
              {reaction.dialogue}
            </p>
          </div>

          {/* Punchline Redirect Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-100/80 px-3.5 py-2 text-xs font-semibold text-amber-950 ring-1 ring-amber-300/80">
            <span>💡 {reaction.punchlineTip}</span>
            <span className="font-mono text-[11px] font-bold text-emerald-800">
              Cửa đúng:{' '}
              {expectedAgencies.map((id) => `${AGENCY_MAP[id].icon} ${AGENCY_MAP[id].shortName}`).join(' + ')}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
