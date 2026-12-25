# Kế hoạch Phát triển: "Đúng Cửa Chưa Bác?" (Quiz Game Bộ & Sở Việt Nam 2025–2026)

## 1. Mục tiêu & Phạm vi (Scope)
Xây dựng một Web App Quiz Game tương tác, giàu animation và đậm chất đời thường Việt Nam giúp người chơi nắm vững thẩm quyền của **14 Bộ, 3 Cơ quan ngang Bộ và Tòa án nhân dân (18 đầu mối)** cùng cơ chế phân cấp **Chính quyền địa phương 2 cấp (Tỉnh/TP — Xã/Phường/Đặc khu)** theo cải cách hành chính 2025–2026.

### Đáp ứng 4 yêu cầu cốt lõi
1. **300 tình huống thực tế có chiều sâu**:
   - Đủ 300 tình huống chia làm **10 Chương × 30 tình huống**, phủ đều toàn bộ 18 cơ quan.
   - Mỗi tình huống có đầy đủ **Persona nhân vật** (tên thuần Việt đã đổi tên, tuổi, nghề nghiệp, quê quán/thường trú, nơi tạm trú/hiện tại, nơi xảy ra vụ việc) + câu chuyện đời thường.
   - Có **Phạm vi & Lộ trình chi tiết** (`routingDetail`): cấp giải quyết (`Cấp xã/phường`, `Cấp Sở/Tỉnh/Khu vực`, `Cấp Bộ/Trung ương`, `Tòa án khu vực/tỉnh`, `Trực tuyến/DVCQG`, `ĐSQ/LSQ nước ngoài`), quy tắc địa điểm (`Nơi thường trú` vs `Tạm trú/Thường trú` vs `Nơi xảy ra vụ việc` vs `Toàn quốc`), cửa đầu tiên cần đến, chuỗi các bước trung gian/chuyển cấp, và giấy tờ cần mang theo.
   - Hỗ trợ **2 chế độ độ sâu**:
     - *Chế độ Chọn Cửa Nhanh*: Xác định đúng Bộ/Sở (hoặc cặp 2 cơ quan phối hợp).
     - *Chế độ Chuyên Gia 2 Tầng*: Chọn đúng Bộ/Sở + trả lời thêm tầng 2 về **Cấp giải quyết & Địa điểm (Quê quán hay Tạm trú?)** để nhân đôi điểm thưởng.
2. **Kiểm chứng & Cập nhật quy định mới nhất của Việt Nam (2025–2026)**:
   - Tham khảo các tình huống đời thường phổ biến từ báo chí, hỏi đáp pháp luật, phản ánh kiến nghị DVCQG (đổi tên nhân vật).
   - **Giải quyết các xung đột so với thông tin cũ/trong tài liệu tham khảo ban đầu**:
     - **Phiếu Lý lịch tư pháp**: Đã chuyển từ *Bộ Tư pháp* sang **Bộ Công an** từ 01/03/2025 (Nghị định 02/2025/NĐ-CP), nộp nhanh trên VNeID.
     - **Sát hạch & cấp/đổi Giấy phép lái xe (GPLX)**: Chuyển từ *Bộ GTVT/Xây dựng* sang **Bộ Công an (CSGT)** từ 01/03/2025. Đăng kiểm ô tô, hạ tầng, vận tải vẫn thuộc **Bộ Xây dựng**.
     - **An toàn thông tin mạng, An ninh hàng không, Cai nghiện ma túy**: Chuyển về **Bộ Công an** từ 01/03/2025.
     - **Quản lý nhà nước về Tôn giáo**: Chuyển từ *Bộ Nội vụ* sang **Bộ Dân tộc và Tôn giáo** (cấp tỉnh là Sở Dân tộc và Tôn giáo; nếu tỉnh không đủ tiêu chí lập sở riêng theo NĐ 150/2025/NĐ-CP thì Sở Nội vụ kiêm nhiệm).
     - **BHXH Việt Nam**: Chuyển trực thuộc **Bộ Tài chính** (NĐ 29/2025/NĐ-CP, QĐ 391/QĐ-BTC) để quản lý quỹ, chốt sổ, chi trả lương hưu/BHXH/BHYT/BHTN; còn **Bộ Nội vụ** (Sở Nội vụ/Trung tâm DVVL) quản lý lao động, việc làm, tranh chấp lao động và ra quyết định hưởng trợ cấp thất nghiệp (nhiều tình huống đòi hỏi phối hợp 2 cơ quan).
     - **Quản lý thị trường**: Kết thúc mô hình Tổng cục ngành dọc, chuyển về **Chi cục QLTT thuộc Sở Công Thương** (NĐ 40/2025/NĐ-CP).
     - **Chính quyền địa phương 2 cấp (từ 01/07/2025)** & **34 tỉnh/thành**: Bỏ cấp huyện; thẩm quyền làm Sổ đỏ lần đầu hộ gia đình, cấp phép xây dựng nhà ở riêng lẻ (cấp III, IV), đăng ký hộ kinh doanh cá thể, hộ tịch, NVQS, cư trú, đăng ký xe máy chuyển trực tiếp về **UBND cấp xã / Công an cấp xã / Ban CHQS cấp xã**.
     - **Tòa án & Thi hành án dân sự (từ 01/07/2025)**: Thành lập **355 Tòa án nhân dân khu vực** và **355 Phòng Thi hành án dân sự khu vực** (thuộc Bộ Tư pháp) thay cho cấp huyện.
     - **Sở đặc thù cấp tỉnh (NĐ 150/2025/NĐ-CP)**: Sở Ngoại vụ (không có -> Văn phòng UBND tỉnh), Sở Dân tộc và Tôn giáo (không có -> Sở Nội vụ), Sở Du lịch (không có -> Sở VHTTDL), Sở Quy hoạch - Kiến trúc (chỉ có ở Hà Nội & TP.HCM).
3. **Tình huống dân dã, đa dạng, có mơ hồ & phối hợp 2 cơ quan**:
   - ~180 tình huống đời thường trực diện nhưng thực tế (cách kể chuyện tự nhiên, gần gũi).
   - ~70 tình huống mơ hồ / "bẫy" dễ nhầm (Bản quyền tác giả vs Nhãn hiệu; App tín dụng đen vs Công ty tài chính hợp pháp; Xác nhận độc thân ở quê vs CCCD toàn quốc; DVCQG chỉ nhận phản ánh cán bộ/thủ tục chứ không nhận kiện hàng xóm...).
   - ~50 tình huống **Phối hợp 2 cơ quan** (`isMultiAgency: true`) bắt buộc người chơi chọn đồng thời 2 cửa.
4. **Ma trận Chọn Sai 18×18 (306 cặp) + Phản ứng đặc biệt + Hiệu ứng hài hước**:
   - Toàn bộ 306 cặp `(Cơ quan đúng × Cơ quan chọn nhầm)` có vai người tiếp nhận (`npcRole`), cảm xúc (`npcMood`), lời thoại hài hước duyên dáng theo đặc thù ngành, danh hiệu vui (`badgeTitle`) và hiệu ứng animation (`stamp-reject`, `whistle-shake`, `gavel-bonk`, `paper-fly`, `siren-flash`, `sweat-drop`, `megaphone`, `confetti-oops`).
   - Có **trình xem Ma trận Gõ Nhầm Cửa 18×18** riêng để sưu tầm và bấm xem hiệu ứng từng cặp.
   - Có các câu thoại **ghi đè theo từng tình huống kinh điển** (như cụ già đi xin lương hưu lại gõ nhầm Bộ Quốc phòng → *"Cụ ơi, tuổi của cụ hơi vượt kỳ vọng rồi ạ, chúng cháu không cho cụ nhập ngũ được!"*).

---

## 2. Tech Stack đã chốt
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + thiết kế chủ đề "Bàn Tiếp Dân Một Cửa" (nền giấy kem `#FBF8F1`, đỏ son con dấu `#B91C1C`, vàng đồng `#D97706`, xanh ngọc `#0F766E`, font *Be Vietnam Pro* & *JetBrains Mono*)
- **Animation**: `framer-motion` (đóng dấu vật lý spring, trượt hồ sơ, rung màn hình, chuyển cảnh mượt) + `canvas-confetti` + `lucide-react`
- **Âm thanh**: Web Audio API tổng hợp âm thanh không cần file ngoài (tiếng đóng dấu, tiếng giấy lật, nhạc ngũ cung chúc mừng, còi/trombone hài hước khi gõ nhầm cửa, có nút bật/tắt tiếng)
- **Lưu trữ tiến độ**: `localStorage` (tiến độ 300 câu, sao từng chương, danh hiệu công vụ, bộ sưu tập ô Ma trận chọn sai, điểm cao Sinh tồn)
- **Kiểm định dữ liệu**: Script Node `scripts/validate-data.mjs` kiểm tra 100% tính hợp lệ của 300 tình huống và 306 ô ma trận.

---

## 3. Lộ trình thực hiện & Ước tính thời gian

| Giai đoạn | Hạng mục công việc | Ước tính |
| :--- | :--- | :---: |
| **Giai đoạn 1** | Nghiên cứu pháp lý 2025–2026, đối chiếu xung đột, thiết kế kiến trúc & schema | 10 phút |
| **Giai đoạn 2** | Khởi tạo dự án Vite + React + TS + Tailwind + Framer Motion & tạo repo GitHub | 5 phút |
| **Giai đoạn 3** | Biên soạn dữ liệu 18 Cơ quan & Ma trận chọn sai hài hước 18×18 (306 cặp) | 15 phút |
| **Giai đoạn 4** | Biên soạn 300 tình huống thực tế (10 chương × 30 câu) & chạy validator kiểm định | 35 phút |
| **Giai đoạn 5** | Xây dựng UI, Animation đóng dấu/hiệu ứng sai, 5 chế độ chơi & bộ tổng hợp âm thanh | 25 phút |
| **Giai đoạn 6** | Build production, kiểm thử live trên Chrome (UI/animation/console) & Push lên GitHub | 10 phút |
| **Tổng cộng** | **Hoàn thiện sản phẩm end-to-end & bàn giao trên GitHub** | **~100 phút** |
