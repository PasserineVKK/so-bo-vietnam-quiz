# 🏛️ Đúng Cửa Chưa Bác? — Quiz Game Bộ & Sở Việt Nam (2025–2026)

Ứng dụng web game tương tác giúp học và ghi nhớ chính xác thẩm quyền của **14 Bộ, 3 Cơ quan ngang Bộ và Tòa án nhân dân (18 đầu mối)** tại Việt Nam, cập nhật đầy đủ theo đợt sắp xếp, tinh gọn bộ máy hành chính **2025–2026** (Chính quyền địa phương 2 cấp, 34 tỉnh/thành, 355 TAND khu vực & Phòng THADS khu vực, NĐ 02/2025, NĐ 29/2025, NĐ 40/2025, NĐ 150/2025, NĐ 288/2025).

## ✨ Tính năng nổi bật
- **300 tình huống đời thường dân dã** (10 Chương × 30 hồ sơ):
  - Mỗi tình huống có **Persona nhân vật** (tên thuần Việt, tuổi, nghề nghiệp, nơi thường trú, nơi tạm trú/hiện tại, nơi xảy ra vụ việc).
  - Phân biệt rõ **Quê quán (Thường trú) vs Nơi Tạm trú vs Toàn quốc vs Nơi xảy ra vụ việc**.
  - **Phạm vi & Lộ trình chi tiết** sau mỗi câu hỏi: Cấp giải quyết (`Cấp Xã/Phường`, `Cấp Sở/Tỉnh`, `Cấp Bộ/TW`, `Tòa án ND`, `Online DVCQG/VNeID`, `ĐSQ/LSQ nước ngoài`), cửa đầu tiên cần gõ, chuỗi các bước trung gian/chuyển cấp, giấy tờ cần mang theo, và ghi chú Luật mới 2025.
  - Bao gồm **tình huống mơ hồ / bẫy thói quen cũ** và **50+ tình huống phối hợp 2 cơ quan**.
- **Ma trận Gõ Nhầm Cửa 18 × 18 (306 kịch bản hài hước)**:
  - Mỗi cặp `(Cơ quan đúng × Cơ quan gõ nhầm)` có vai cán bộ tiếp nhận riêng, lời thoại hài hước đặc trưng ngành, danh hiệu sưu tầm và **8 hiệu ứng hoạt họa** (`stamp-reject`, `whistle-shake`, `gavel-bonk`, `paper-fly`, `siren-flash`, `sweat-drop`, `megaphone`, `confetti-oops`).
  - Có màn hình **Ma Trận Sai 18×18** riêng để khám phá và bấm thử toàn bộ 306 ô.
- **5 chế độ chơi & học**:
  1. **Luyện tập lọc đa tiêu chí** (theo 18 cơ quan, 10 chương, độ khó, Luật mới 2025, Quê quán vs Tạm trú, Chế độ Nhanh 1 tầng vs Chuyên Gia 2 tầng).
  2. **Chiến dịch 10 Chương** chinh phục trọn 300 tình huống kèm sao đánh giá.
  3. **Sinh tồn Trực ban** (3 mạng, chuỗi combo nhân điểm, lưu kỷ lục).
  4. **Ma trận Gõ Nhầm Cửa 18×18**.
  5. **Cẩm nang 18 Cơ quan & Bảng đối chiếu cải cách 2025–2026**.
- **Animation & Âm thanh sống động**: Framer Motion (con dấu vật lý spring, trượt hồ sơ, rung cảnh báo, confetti chúc mừng) + bộ tổng hợp âm thanh Web Audio API (không cần file audio ngoài, có nút bật/tắt).

## 🛠️ Tech Stack
- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** + **Lucide React** + **Canvas Confetti**
- **Web Audio API** + **localStorage**

## 🚀 Chạy cục bộ (Local Development)

```bash
# Cài đặt dependencies
npm install

# Kiểm định tính toàn vẹn của 300 tình huống & 306 ô ma trận chọn sai
npm run validate

# Chạy dev server
npm run dev

# Build production
npm run build
```

## 📁 Cấu trúc thư mục
```text
src/
├── types/game.ts                 # Kiểu dữ liệu cốt lõi (18 cơ quan, Persona, Routing, Matrix)
├── data/
│   ├── agencies.ts               # 18 Cơ quan, 10 Chương, mốc xếp hạng & nhãn phân cấp
│   ├── wrongMatrixPart1.ts       # Ma trận chọn sai hài hước (Nhóm 1–9)
│   ├── wrongMatrixPart2.ts       # Ma trận chọn sai hài hước (Nhóm 10–18)
│   ├── wrongMatrix.ts            # Tổng hợp 306 cặp & cơ chế ghi đè theo tình huống
│   └── scenarios/
│       ├── chapter01.ts..10.ts   # 10 chương × 30 tình huống = 300 tình huống thực tế
│       └── index.ts              # Gộp & lọc 300 tình huống
├── components/                   # Navbar, HomeScreen, QuizArena, WrongReactionStage, RoutingRevealCard, CampaignScreen, MatrixExplorer, HandbookScreen, StampOverlay
├── hooks/useProgress.ts          # Lưu tiến độ XP, sao, ma trận đã mở trên localStorage
└── utils/sound.ts                # Bộ tổng hợp âm thanh Web Audio API
scripts/
└── validate-data.ts              # Script tự động kiểm định 300 hồ sơ & 306 ô ma trận
```

> **Lưu ý pháp lý:** Ứng dụng phục vụ mục đích học tập & tra cứu nhanh cơ cấu bộ máy Việt Nam 2025–2026. Khi làm thủ tục thực tế, luôn kiểm tra hướng dẫn mới nhất tại [Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn)](https://dichvucong.gov.vn).
