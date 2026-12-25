import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  AGENCY_MAP,
  LOCATION_RULE_META,
  ROUTING_LEVEL_META,
} from '../data/agencies';
import type { Scenario } from '../types/game';

interface RoutingRevealCardProps {
  scenario: Scenario;
}

export function RoutingRevealCard({ scenario }: RoutingRevealCardProps) {
  const levelMeta = ROUTING_LEVEL_META[scenario.routing.level];
  const locMeta = LOCATION_RULE_META[scenario.routing.locationRule];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.08 }}
      className="dossier-paper overflow-hidden rounded-2xl border border-emerald-300/90 p-4 sm:p-5"
    >
      {/* Top: Official Correct Agencies */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-amber-200/80 pb-3.5">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
            {scenario.primaryAgencies.length > 1
              ? '⚡ Phối hợp 2 cơ quan quản hạt'
              : '✅ Cơ quan quản hạt chính xác'}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {scenario.primaryAgencies.map((id, idx) => {
              const info = AGENCY_MAP[id];
              return (
                <div key={id} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-black text-amber-900">
                      + PHỐI HỢP
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-extrabold shadow-xs ${info.bgClass} ${info.borderClass} ${info.textClass}`}
                  >
                    <span className="text-base">{info.icon}</span>
                    <span>{info.name}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scope Pills: Level + Location */}
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-amber-200">
            <span>{levelMeta.icon}</span>
            <span>{levelMeta.shortLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-teal-100 px-2.5 py-1 text-xs font-bold text-teal-900 ring-1 ring-teal-300">
            <span>{locMeta.icon}</span>
            <span>{locMeta.shortLabel}</span>
          </span>
        </div>
      </div>

      {/* Explanation */}
      <p className="mb-4 text-sm leading-relaxed text-slate-700">
        <strong className="text-slate-900">Vì sao đi cửa này? </strong>
        {scenario.routing.explanation}
      </p>

      {/* 2025 Reform Callout if present */}
      {scenario.routing.lawNote2025 && (
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-400 bg-gradient-to-r from-amber-50 to-yellow-50/90 p-3 text-xs leading-relaxed text-amber-950"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <span className="font-extrabold uppercase tracking-wide text-amber-900">
              Cập nhật cải cách 2025–2026:{' '}
            </span>
            <span className="font-medium">{scenario.routing.lawNote2025}</span>
          </div>
        </motion.div>
      )}

      {/* Grid: First Stop + Location Rule + Provincial/Commune Equivalents */}
      <div className="mb-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
            <MapPin className="h-3.5 w-3.5" />
            CỬA ĐẦU TIÊN CẦN GÕ
          </div>
          <p className="text-xs font-semibold leading-relaxed text-emerald-950 sm:text-[13px]">
            {scenario.routing.firstStop}
          </p>
          <p className="mt-1 text-[11px] font-medium text-emerald-800">
            {locMeta.icon} Quy tắc địa bàn: {locMeta.label}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white/90 p-3">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
            <Building2 className="h-3.5 w-3.5 text-slate-600" />
            CƠ QUAN TƯƠNG ỨNG ĐỊA PHƯƠNG
          </div>
          <div className="space-y-1 text-xs text-slate-700">
            {scenario.primaryAgencies.map((id) => {
              const info = AGENCY_MAP[id];
              return (
                <div key={id} className="leading-snug">
                  <span className="font-bold text-slate-900">{info.shortName}:</span>{' '}
                  <span>Cấp tỉnh: {info.provincialUnit}</span>
                  <span className="text-slate-500"> • Cấp xã: {info.communeUnit}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Escalation Path + Documents */}
      <div className="grid gap-3 md:grid-cols-2">
        {/* Step-by-step path */}
        <div className="rounded-xl border border-amber-200/90 bg-white p-3">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
            <ArrowRight className="h-3.5 w-3.5 text-red-700" />
            LỘ TRÌNH THỰC HIỆN (TỪ CƠ SỞ → CẤP TRÊN)
          </div>
          <ol className="space-y-1.5">
            {scenario.routing.escalationPath.map((step, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * i }}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-800 font-mono text-[10px] font-bold text-amber-100">
                  {i + 1}
                </span>
                <span>{step}</span>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Practical documents checklist */}
        <div className="rounded-xl border border-amber-200/90 bg-white p-3">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
            <FileText className="h-3.5 w-3.5 text-teal-700" />
            GIẤY TỜ / CHỨNG CỨ CẦN CHUẨN BỊ
          </div>
          <ul className="space-y-1.5">
            {scenario.routing.documents.map((doc, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
