import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Compass,
  Search,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { AGENCIES, AGENCY_GROUPS } from '../data/agencies';
import type { AgencyGroupId, AgencyId } from '../types/game';
import { soundEngine } from '../utils/sound';

interface HandbookScreenProps {
  onPracticeAgency: (agency: AgencyId) => void;
}

const REFORM_2025_CHANGES = [
  {
    topic: 'Phiếu Lý lịch tư pháp',
    before: 'Sở Tư pháp / Bộ Tư pháp',
    after: 'Bộ Công an (Công an tỉnh / VNeID)',
    legalRef: 'NĐ 02/2025/NĐ-CP (từ 01/03/2025)',
    tip: 'Bẫy phổ biến nhất! Từ 01/03/2025 không còn xin Lý lịch tư pháp ở Sở Tư pháp nữa.',
  },
  {
    topic: 'Sát hạch & Cấp/Đổi GPLX',
    before: 'Sở Giao thông vận tải (Bộ GTVT)',
    after: 'Bộ Công an (CSGT / Công an xã đủ điều kiện)',
    legalRef: 'NĐ 02/2025/NĐ-CP (từ 01/03/2025)',
    tip: 'Lưu ý: Đổi GPLX sang Công an, nhưng Đăng kiểm ô tô & vận tải vẫn thuộc Bộ Xây dựng!',
  },
  {
    topic: 'BHXH Việt Nam (Lương hưu, Chốt sổ, Thai sản, Quỹ BHTN/BHYT)',
    before: 'Cơ quan thuộc Chính phủ (độc lập)',
    after: 'Trực thuộc Bộ Tài chính (BHXH khu vực)',
    legalRef: 'NĐ 29/2025/NĐ-CP & QĐ 391/QĐ-BTC',
    tip: 'Đòi tiền nợ lương/xét hưởng BHTN → Sở Nội vụ; Chốt sổ, chi trả lương hưu/BHXH/BHTN → BHXH (Bộ Tài chính)!',
  },
  {
    topic: 'Quản lý nhà nước về Tôn giáo',
    before: 'Ban Tôn giáo Chính phủ (Bộ Nội vụ)',
    after: 'Bộ Dân tộc và Tôn giáo (Sở DT&TG)',
    legalRef: 'Cơ cấu Chính phủ 2025 & NĐ 150/2025',
    tip: 'Chỉ ở tỉnh không đủ tiêu chí lập Sở DT&TG riêng thì Sở Nội vụ mới kiêm nhiệm mảng này.',
  },
  {
    topic: 'Bỏ cấp Huyện — Chính quyền địa phương 2 cấp',
    before: 'UBND Quận/Huyện cấp Sổ đỏ, GPXD nhà ở, Hộ KD',
    after: 'UBND Cấp Xã/Phường/Đặc khu trực tiếp cấp',
    legalRef: 'Hiệu lực 01/07/2025 (34 tỉnh/TP)',
    tip: 'Làm Sổ đỏ lần đầu hộ gia đình, GPXD nhà riêng lẻ, đăng ký HKD, NVQS, cư trú, xe máy đều về cấp Xã!',
  },
  {
    topic: 'Tòa án nhân dân & Thi hành án dân sự',
    before: 'TAND cấp huyện & Chi cục THADS cấp huyện',
    after: '355 TAND khu vực & 355 Phòng THADS khu vực',
    legalRef: 'Hiệu lực 01/07/2025',
    tip: 'Tòa án là cơ quan xét xử độc lập; Thi hành án dân sự trực thuộc Bộ Tư pháp.',
  },
  {
    topic: 'Tách mảng Bộ Thông tin & Truyền thông cũ',
    before: 'Bộ Thông tin và Truyền thông',
    after: 'Viễn thông/CNTT → Bộ KH&CN • Báo chí/MXH → Bộ VHTTDL • ATTN mạng → Bộ Công an',
    legalRef: 'Sắp xếp bộ máy 2025',
    tip: 'Nhớ 3 nhánh: Sim/mạng/bưu chính/logo → KH&CN; Báo chí/sách/bản quyền nhạc → VHTTDL; Hack/lừa đảo mạng → Công an!',
  },
  {
    topic: 'Tách mảng Bộ Lao động - TB&XH cũ',
    before: 'Bộ Lao động - Thương binh và Xã hội',
    after: 'Lao động/Người có công → Bộ Nội vụ • Trường nghề → Bộ GD&ĐT • Bảo trợ XH/Trẻ em → Bộ Y tế • Cai nghiện → Công an',
    legalRef: 'Sắp xếp bộ máy 2025',
    tip: 'Một bộ cũ tách ra tới 4 Bộ mới — rất hay bị hỏi trong tình huống thực tế!',
  },
  {
    topic: 'Quản lý thị trường (Hàng giả, TMĐT)',
    before: 'Tổng cục QLTT ngành dọc (Bộ Công Thương)',
    after: 'Chi cục Quản lý thị trường trực thuộc Sở Công Thương tỉnh',
    legalRef: 'NĐ 40/2025/NĐ-CP',
    tip: 'Bám sát địa phương hơn để xử lý hàng giả, hàng nhái, không niêm yết giá.',
  },
  {
    topic: '4 Sở Đặc Thù cấp tỉnh (tối đa 14 sở; HN/HCM 15 sở)',
    before: 'Đồng loạt lập nhiều sở tương ứng',
    after: 'Sở Ngoại vụ, Sở DT&TG, Sở Du lịch, Sở Quy hoạch-Kiến trúc (chỉ HN & TP.HCM)',
    legalRef: 'NĐ 150/2025/NĐ-CP',
    tip: 'Không có Sở Ngoại vụ → VP UBND tỉnh; Không có Sở DT&TG → Sở Nội vụ; Không có Sở Du lịch → Sở VHTTDL.',
  },
];

export function HandbookScreen({ onPracticeAgency }: HandbookScreenProps) {
  const [tab, setTab] = useState<'directory' | 'reforms' | 'rules'>('directory');
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<AgencyGroupId | 'ALL'>('ALL');

  const filteredAgencies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AGENCIES.filter((a) => {
      if (groupFilter !== 'ALL' && a.group !== groupFilter) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.provincialUnit.toLowerCase().includes(q) ||
        a.communeUnit.toLowerCase().includes(q) ||
        a.keyTasks.some((t) => t.toLowerCase().includes(q)) ||
        (a.update2025 && a.update2025.toLowerCase().includes(q))
      );
    });
  }, [query, groupFilter]);

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-3 py-6 sm:px-6">
      {/* Header + Sub-tabs */}
      <div className="dossier-paper rounded-2xl border border-amber-300/80 p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
              <Sparkles className="h-3.5 w-3.5" /> CẨM NANG TRA CỨU CẬP NHẬT 2025–2026
            </span>
            <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              14 Bộ, 3 Cơ Quan Ngang Bộ & Tòa Án Nhân Dân
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Gõ vấn đề bạn đang gặp (ví dụ: <em>sổ đỏ, flycam, lương hưu, lý lịch tư pháp, ly hôn, bằng lái, kem trộn...</em>) để tìm đúng cửa trong 1 giây!
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'directory' as const, label: '🏛️ Danh bạ 18 Cơ quan' },
              { id: 'reforms' as const, label: '⚡ Bảng Đối Chiếu Luật 2025' },
              { id: 'rules' as const, label: '🧭 3 Nguyên Tắc Vàng' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  soundEngine.playClick();
                  setTab(t.id);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  tab === t.id
                    ? 'bg-red-800 text-amber-100 shadow-sm'
                    : 'border border-amber-300 bg-white text-slate-700 hover:bg-amber-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === 'directory' && (
        <div className="space-y-4">
          {/* Search & Group Filter */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Gõ từ khóa: sổ đỏ, flycam, hộ chiếu, lương hưu, bằng lái, ly hôn, tiền điện, hàng giả..."
                className="w-full rounded-xl border border-amber-300 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-slate-900 shadow-xs outline-none focus:border-red-700 focus:ring-2 focus:ring-red-200"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setGroupFilter('ALL')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  groupFilter === 'ALL'
                    ? 'bg-slate-900 text-amber-200'
                    : 'bg-white text-slate-700 ring-1 ring-amber-200 hover:bg-amber-50'
                }`}
              >
                Tất cả (18)
              </button>
              {AGENCY_GROUPS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGroupFilter(g.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                    groupFilter === g.id
                      ? 'bg-slate-900 text-amber-200'
                      : 'bg-white text-slate-700 ring-1 ring-amber-200 hover:bg-amber-50'
                  }`}
                >
                  {g.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Agency Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {filteredAgencies.map((a, idx) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                className="dossier-paper flex flex-col justify-between rounded-2xl border border-amber-200/90 p-4 transition hover:border-amber-400 hover:shadow-md"
              >
                <div>
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-2xl ${a.bgClass} ${a.borderClass}`}
                      >
                        {a.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-black text-slate-900">{a.name}</h3>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                            {a.id}
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-slate-500">{a.groupLabel}</div>
                      </div>
                    </div>
                  </div>

                  <p className="mb-3 text-xs leading-relaxed text-slate-700">{a.summary}</p>

                  {/* 2-Tier Local Units */}
                  <div className="mb-3 space-y-1 rounded-xl bg-amber-50/70 p-2.5 text-[11px] text-slate-700 ring-1 ring-amber-200/70">
                    <div className="flex items-start gap-1.5">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-800" />
                      <span>
                        <strong>Cấp tỉnh/khu vực:</strong> {a.provincialUnit}
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                      <span>
                        <strong>Cấp xã/phường:</strong> {a.communeUnit}
                      </span>
                    </div>
                  </div>

                  {/* Key tasks */}
                  <ul className="mb-3 space-y-1">
                    {a.keyTasks.map((t, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>

                  {a.update2025 && (
                    <div className="mb-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-950">
                      <strong>⚡ Điểm mới 2025–2026: </strong>
                      {a.update2025}
                    </div>
                  )}
                </div>

                <div className="mt-2 flex justify-end border-t border-amber-200/70 pt-2.5">
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onPracticeAgency(a.id);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-amber-200 transition hover:bg-red-800"
                  >
                    Luyện tình huống của cơ quan này <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {tab === 'reforms' && (
        <div className="dossier-paper overflow-hidden rounded-2xl border border-amber-300/80 p-4 sm:p-5">
          <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-xs text-red-900 ring-1 ring-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
            <div>
              <strong>Vì sao bảng này cực kỳ quan trọng?</strong> Rất nhiều bài viết cũ trên mạng (và thói quen cũ trước 2025) vẫn ghi nhầm Lý lịch tư pháp ở Bộ Tư pháp, đổi GPLX ở Sở GTVT, Tôn giáo ở Bộ Nội vụ, hay làm Sổ đỏ/GPXD ở UBND Quận/Huyện. Tất cả 300 tình huống trong game đã được đối chiếu và cập nhật chuẩn theo quy định 2025–2026!
            </div>
          </div>

          <div className="grid gap-3">
            {REFORM_2025_CHANGES.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="rounded-xl border border-amber-200 bg-white p-3.5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">{item.topic}</h3>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                    {item.legalRef}
                  </span>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg bg-rose-50/80 px-3 py-2 text-xs text-rose-900">
                    <span className="font-bold">❌ Thói quen cũ: </span>
                    {item.before}
                  </div>
                  <div className="rounded-lg bg-emerald-50/90 px-3 py-2 text-xs text-emerald-950">
                    <span className="font-bold">✅ Quy định 2025–2026: </span>
                    {item.after}
                  </div>
                </div>
                <p className="mt-2 text-xs font-medium text-amber-900">💡 {item.tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {tab === 'rules' && (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Phân biệt Hình sự — Dân sự — Hành chính',
              icon: '⚖️',
              body: 'Bị trộm cắp, lừa đảo, đánh nhau, đe dọa, tín dụng đen, tiếng ồn lúc nửa đêm → Công an xã/phường. Mượn tiền không trả (không bỏ trốn), ly hôn, chia thừa kế, tranh chấp hợp đồng/đặt cọc → Tòa án nhân dân khu vực (KHÔNG phải Bộ/Sở!). Xin cấp phép, làm giấy tờ, tố cáo vi phạm chuyên ngành → Cơ quan hành chính (UBND xã / Sở / Bộ).',
            },
            {
              num: '02',
              title: 'Đi từ Cấp Xã trước — Phân biệt Quê quán & Tạm trú',
              icon: '🏘️',
              body: 'Từ 01/07/2025 bỏ cấp huyện! Hầu hết việc đời sống (Khai sinh, Kết hôn, Sổ đỏ lần đầu hộ gia đình, GPXD nhà ở riêng lẻ, Hộ kinh doanh cá thể, Tạm trú, Đăng ký xe máy, NVQS) nộp ngay tại Cấp Xã/Phường. Lưu ý địa bàn: CCCD làm toàn quốc; Khai sinh/Kết hôn/Hộ chiếu/Xe máy làm nơi Tạm trú được; Xác nhận độc thân & NVQS bám sát nơi Thường trú!',
            },
            {
              num: '03',
              title: 'Dùng Cổng DVCQG & VNeID đúng lúc',
              icon: '💻',
              body: 'Trước khi chạy lòng vòng, tra cứu tại dichvucong.gov.vn (Văn phòng Chính phủ) để xem cơ quan có thẩm quyền và hồ sơ cần mang. Khi bị cán bộ Một cửa đòi thêm giấy ngoài luật hoặc quá hẹn không xin lỗi → gửi Phản ánh kiến nghị trên Cổng DVCQG. Nhưng nhớ: DVCQG không giải quyết kiện tụng hàng xóm hay đòi nợ cá nhân!',
            },
          ].map((rule) => (
            <div
              key={rule.num}
              className="dossier-paper rounded-2xl border border-amber-300/80 p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-2xl font-black text-red-800/30">
                  NGUYÊN TẮC #{rule.num}
                </span>
                <span className="text-3xl">{rule.icon}</span>
              </div>
              <h3 className="mb-2 text-base font-black text-slate-900">{rule.title}</h3>
              <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">{rule.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
