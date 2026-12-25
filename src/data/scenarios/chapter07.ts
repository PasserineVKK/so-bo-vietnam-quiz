import type { Scenario } from '../../types/game';

export const CHAPTER_07_SCENARIOS: Scenario[] = [
  // ==================== NHÓM BCA (BỘ CÔNG AN) — 181..186 ====================
  {
    id: 181,
    code: 'HS-181',
    chapter: 7,
    title: 'Đổi bằng lái xe ô tô B2 sắp hết hạn sau cải cách 2025',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Trần Quốc Hùng',
      age: 34,
      job: 'Tài xế xe công nghệ 4 chỗ',
      avatar: '🚗',
      hometown: 'Xã Đông Hưng, tỉnh Hưng Yên',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      '"Bằng lái ô tô hạng B2 của mình còn 12 ngày nữa là hết hạn. Trước đây anh em toàn bảo lên Sở Giao thông Vận tải đổi, nhưng nghe bảo từ 01/03/2025 đã chuyển cơ quan khác tiếp nhận rồi. Giờ mình phải gõ cửa Bộ/ngành nào để đổi bằng lái?"',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cổng Dịch vụ công Quốc gia (mục Đổi GPLX của Bộ Công an) hoặc Phòng CSGT Công an tỉnh / điểm tiếp nhận Công an cấp xã',
      escalationPath: [
        'Khám sức khỏe lái xe điện tử tại cơ sở y tế đủ điều kiện (dữ liệu tự liên thông)',
        'Nộp hồ sơ trực tuyến toàn trình trên Cổng DVCQG / Cục CSGT hoặc nộp trực tiếp tại điểm tiếp nhận Công an cấp xã / Phòng CSGT Công an tỉnh',
        'Nhận GPLX bản cứng qua bưu điện và tự động tích hợp lên ứng dụng VNeID',
      ],
      documents: [
        'Căn cước công dân / tài khoản VNeID mức độ 2',
        'Giấy phép lái xe cũ bản gốc (hoặc số GPLX)',
        'Giấy khám sức khỏe lái xe điện tử (còn hiệu lực trong 12 tháng)',
        'Ảnh chân dung nền xanh theo chuẩn (nếu nộp online)',
      ],
      explanation:
        'Từ ngày 01/03/2025 theo Nghị định 02/2025/NĐ-CP, toàn bộ nhiệm vụ sát hạch, cấp và cấp đổi Giấy phép lái xe cơ giới đường bộ đã chính thức chuyển từ Bộ Giao thông Vận tải cũ sang Bộ Công an (lực lượng CSGT) quản lý.',
      lawNote2025:
        'Cập nhật NĐ 02/2025/NĐ-CP (hiệu lực 01/03/2025): Sát hạch và cấp đổi GPLX do Bộ Công an đảm nhiệm; người dân có thể nộp trực tuyến toàn quốc hoặc tại Công an cấp xã/Phòng CSGT tỉnh không phụ thuộc nơi cấp cũ.',
    },
    customWrongReactions: {
      BXD: {
        dialogue:
          'Kỹ sư Sở Xây dựng cười xòa đẩy bảng tên: "Anh Hùng ơi, tụi em mới sáp nhập với Giao thông thật, nhưng mảng bằng lái xe thì giao sang mấy anh CSGT (Bộ Công an) từ 01/03/2025 rồi! Bên em chỉ còn giữ đăng kiểm ô tô với đường sá thôi!"',
        badgeTitle: 'Đi Tìm Sở GTVT Cũ',
        punchlineTip: 'Từ 01/03/2025: Đổi GPLX → Bộ Công an (CSGT); Đăng kiểm xe → Bộ Xây dựng.',
        npcMood: 'laughing',
        effectType: 'paper-fly',
      },
      BTP: {
        dialogue:
          'Công chức Tư pháp lắc đầu: "Giấy phép lái xe không phải giấy hộ tịch anh ơi, mà ngay cả Lý lịch tư pháp bên em cũng mới chuyển sang Bộ Công an cùng ngày 01/03/2025 luôn rồi!"',
        badgeTitle: 'Nhầm Bằng Lái Thành Hộ Tịch',
        punchlineTip: 'Cả đổi GPLX và cấp Lý lịch tư pháp từ 01/03/2025 đều do Bộ Công an thực hiện.',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG mỉm cười: "Cổng DVCQG là cái cầu nộp hồ sơ online thôi anh ạ, còn cơ quan thẩm định và ký cấp đổi bằng lái xe bây giờ là Bộ Công an nhé!"',
        badgeTitle: 'Nhầm Cổng Nộp Thành Cơ Quan Cấp',
        punchlineTip: 'DVCQG chỉ là cổng trực tuyến; cơ quan chuyên môn cấp đổi GPLX là Bộ Công an.',
        npcMood: 'awkward',
        effectType: 'confetti-oops',
      },
    },
    tags: ['GPLX', 'đổi bằng lái', 'CSGT', 'NĐ 02/2025', 'VNeID'],
  },
  {
    id: 182,
    code: 'HS-182',
    chapter: 7,
    title: 'Mất bằng lái xe máy A1 và cần thi sát hạch lại',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Thảo Vy',
      age: 23,
      job: 'Nhân viên thiết kế đồ họa',
      avatar: '🛵',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Bình Thạnh, TP.HCM',
    },
    situation:
      '"Em đánh rơi ví nên mất luôn bằng lái xe máy A1 bản cứng làm từ hồi năm nhất đại học, cũng không lưu số GPLX cũ. Em muốn kiểm tra dữ liệu để xin cấp lại hoặc đăng ký thi sát hạch cấp mới luôn thì nay cơ quan nào tổ chức sát hạch và cấp GPLX?"',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Phòng CSGT Công an tỉnh/TP (hoặc điểm tiếp nhận hồ sơ cấp đổi GPLX tại Công an cấp xã)',
      escalationPath: [
        'Tra cứu dữ liệu GPLX cũ trên hệ thống Cục CSGT / VNeID (nếu có dữ liệu thì nộp hồ sơ xin cấp lại không cần thi)',
        'Nếu không có dữ liệu hồ sơ gốc và GPLX bản giấy cũ chưa tích hợp: đăng ký sát hạch lý thuyết/thực hành theo lịch của Phòng CSGT Công an tỉnh',
        'Nhận GPLX thẻ PET mới và đồng bộ tự động vào VNeID',
      ],
      documents: [
        'Thẻ Căn cước / CCCD gắn chip còn hạn',
        'Đơn đề nghị cấp lại / sát hạch cấp Giấy phép lái xe theo mẫu Bộ Công an',
        'Giấy khám sức khỏe lái xe hợp lệ',
        'Hồ sơ gốc cũ (nếu còn lưu giữ)',
      ],
      explanation:
        'Công tác tổ chức sát hạch lái xe và cấp lại GPLX bị mất (cả xe máy A1/A lẫn ô tô) đã chuyển trọn gói về Bộ Công an từ ngày 01/03/2025. Lưu ý các trung tâm đào tạo lái xe vẫn dạy lái (thuộc quản lý đào tạo), nhưng Hội đồng sát hạch và cấp bằng là của Công an.',
      lawNote2025:
        'Theo NĐ 02/2025/NĐ-CP và Thông tư của Bộ Công an năm 2025: lực lượng CSGT tổ chức sát hạch, cấp và cấp lại GPLX trên toàn quốc.',
    },
    customWrongReactions: {
      BXD: {
        dialogue:
          'Cán bộ Sở Xây dựng xua tay: "Em ơi, sát hạch chạy vòng số 8 hay cấp lại bằng A1 mất bây giờ do các chú CSGT (Bộ Công an) chấm thi và in bằng rồi, Sở Xây dựng không còn cấp GPLX nữa đâu!"',
        badgeTitle: 'Chạy Vòng Số 8 Nhầm Sân',
        punchlineTip: 'Thi sát hạch và cấp lại GPLX bị mất thuộc Bộ Công an từ 01/03/2025.',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
      BGDDT: {
        dialogue:
          'Chuyên viên Sở Giáo dục phì cười: "Bên cô chấm thi tốt nghiệp THPT với trường nghề, chứ thi lý thuyết luật giao thông với chạy vòng số 8 xe máy phải sang Bộ Công an em nhé!"',
        badgeTitle: 'Xin Cô Giáo Cấp Bằng Xe Máy',
        punchlineTip: 'Sát hạch lái xe thuộc Bộ Công an, không thuộc Bộ Giáo dục & Đào tạo.',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
    },
    tags: ['mất GPLX', 'sát hạch lái xe', 'A1', 'CSGT', 'NĐ 02/2025'],
  },
  {
    id: 183,
    code: 'HS-183',
    chapter: 7,
    title: 'Sang tên xe máy cũ tại Công an cấp xã nơi tạm trú',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Lê Minh Tuấn',
      age: 26,
      job: 'Kỹ thuật viên điện lạnh',
      avatar: '🔧',
      hometown: 'Xã Đô Lương, tỉnh Nghệ An',
      currentResidence: 'Phường Dĩ An, TP.HCM',
    },
    situation:
      '"Em quê Nghệ An, vào TP.HCM thuê trọ đi làm và đã đăng ký tạm trú hợp lệ trên VNeID. Em vừa mua lại chiếc xe máy cũ của anh đồng nghiệp (chủ cũ đã làm thủ tục thu hồi biển định danh). Giờ em có phải chạy về quê đăng ký sang tên không, hay làm ngay tại đâu?"',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Công an phường nơi đang tạm trú (Phường Dĩ An, TP.HCM) hoặc Công an xã nơi thường trú',
      escalationPath: [
        'Kê khai giấy khai đăng ký xe trực tuyến trên Cổng DVCQG / VNeID để lấy mã hồ sơ',
        'Đưa xe cùng hợp đồng mua bán đã công chứng/chứng thực và giấy chứng nhận thu hồi đến Công an cấp xã nơi tạm trú hoặc thường trú kiểm tra số khung, số máy',
        'Nộp lệ phí trước bạ điện tử (cơ quan thuế), bấm cấp biển số định danh và nhận Chứng nhận đăng ký xe',
      ],
      documents: [
        'CCCD / tài khoản VNeID mức 2 (đã có thông tin tạm trú hợp lệ)',
        'Hợp đồng mua bán xe có công chứng hoặc chứng thực',
        'Chứng nhận thu hồi đăng ký, biển số xe do chủ cũ bàn giao',
        'Chứng từ hoàn thành nghĩa vụ lệ phí trước bạ',
      ],
      explanation:
        'Công dân được quyền đăng ký, sang tên xe máy tại Công an cấp xã nơi thường trú HOẶC nơi tạm trú, không cần phải mang xe về tận quê quán! Sau khi bỏ Công an cấp huyện từ 01/03/2025, Công an cấp xã đảm nhiệm trực tiếp việc đăng ký xe máy (và cả ô tô theo phân cấp mới).',
      lawNote2025:
        'Mô hình Công an 3 cấp (Bộ — Tỉnh — Xã) từ 01/03/2025 phân cấp mạnh đăng ký xe về Công an cấp xã; người có tạm trú hợp lệ được làm ngay tại nơi tạm trú.',
    },
    tags: ['đăng ký xe', 'sang tên xe máy', 'biển định danh', 'tạm trú', 'Công an xã'],
  },
  {
    id: 184,
    code: 'HS-184',
    chapter: 7,
    title: 'Xử lý biên bản phạt nguội ô tô ở tỉnh khác',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Phạm Hoàng Nam',
      age: 41,
      job: 'Quản lý kho vận',
      avatar: '🚙',
      hometown: 'Phường Ngô Quyền, TP. Hải Phòng',
      currentResidence: 'Phường Ngô Quyền, TP. Hải Phòng',
      incidentLocation: 'Quốc lộ 1A đoạn qua tỉnh Thanh Hóa',
    },
    situation:
      '"Hôm qua em tra cứu biển số xe thấy báo dính lỗi vượt quá tốc độ qua camera phạt nguội hồi tháng trước lúc chạy xe ngang Thanh Hóa. Em ở tận Hải Phòng, liệu có phải lái xe quay lại Thanh Hóa nộp phạt hay có thể giải quyết ngay tại địa phương?"',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Phòng CSGT Công an tỉnh/TP nơi cư trú (Hải Phòng) hoặc nơi phát hiện vi phạm (Thanh Hóa)',
      escalationPath: [
        'Tra cứu chi tiết thông báo vi phạm trên ứng dụng VNeTraffic / Cục CSGT',
        'Đến Phòng CSGT (hoặc Công an cấp xã được phân cấp) nơi cư trú để lập biên bản vi phạm hành chính khi dữ liệu đã được chuyển về theo quy định, hoặc đến trực tiếp đơn vị CSGT phát hiện vi phạm',
        'Nộp tiền phạt trực tuyến qua Cổng DVCQG để hệ thống tự động gỡ cảnh báo đăng kiểm',
      ],
      documents: [
        'Thông báo phạt nguội (bản giấy hoặc ảnh tra cứu từ Cục CSGT/VNeTraffic)',
        'Chứng nhận đăng ký xe, Giấy chứng nhận kiểm định',
        'CCCD và Giấy phép lái xe của người điều khiển phương tiện',
      ],
      explanation:
        'Xử phạt vi phạm hành chính về trật tự, an toàn giao thông đường bộ (bao gồm phạt nguội qua camera và tai nạn giao thông) thuộc thẩm quyền của lực lượng CSGT (Bộ Công an). Người dân có thể giải quyết phạt nguội tại cơ quan Công an nơi cư trú nếu đáp ứng điều kiện chuyển thông tin, sau đó đóng phạt online trên DVCQG.',
    },
    tags: ['phạt nguội', 'CSGT', 'vi phạm giao thông', 'VNeTraffic'],
  },
  {
    id: 185,
    code: 'HS-185',
    chapter: 7,
    title: 'Bị hacker chiếm Facebook và ghép ảnh tống tiền',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Đỗ Ngọc Ánh',
      age: 29,
      job: 'Chủ shop thời trang online',
      avatar: '📱',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Xuân Hòa, TP.HCM',
    },
    situation:
      '"Sáng nay em lỡ bấm vào link giả mạo xác minh đơn hàng nên bị hacker chiếm luôn tài khoản Facebook bán hàng. Kẻ xấu lấy ảnh gia đình em cắt ghép nội dung nhạy cảm rồi nhắn tin Zalo đe dọa nếu không chuyển 30 triệu đồng sẽ tung lên mạng và gửi cho cả danh sách bạn bè!"',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường nơi cư trú hoặc Phòng An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (PA05 — Công an tỉnh/TP)',
      escalationPath: [
        'Tuyệt đối KHÔNG chuyển tiền; chụp màn hình tin nhắn đe dọa, số tài khoản ngân hàng kẻ xấu yêu cầu chuyển, đường link độc hại',
        'Trình báo trực tiếp tại Công an phường hoặc gửi đơn tố giác tới Phòng PA05 Công an tỉnh/TP (hoặc qua tính năng Kiến nghị phản ánh trên VNeID)',
        'Phối hợp điều tra hành vi cưỡng đoạt tài sản và xâm nhập trái phép mạng máy tính',
      ],
      documents: [
        'Đơn trình báo / tố giác tội phạm',
        'Ảnh chụp màn hình đoạn chat tống tiền, tài khoản Facebook bị chiếm đoạt',
        'Thông tin số điện thoại, số tài khoản ngân hàng đối tượng cung cấp',
        'CCCD của người bị hại',
      ],
      explanation:
        'Chiếm đoạt tài khoản mạng xã hội, cắt ghép hình ảnh để tống tiền là hành vi phạm tội hình sự (cưỡng đoạt tài sản, xâm nhập trái phép mạng viễn thông) đồng thời liên quan trực tiếp đến an toàn thông tin mạng — lĩnh vực đã quy về một mối tại Bộ Công an từ năm 2025.',
      lawNote2025:
        'Theo NĐ 02/2025/NĐ-CP (hiệu lực 01/03/2025), nhiệm vụ bảo đảm an toàn thông tin mạng chuyển từ Bộ TT&TT cũ về Bộ Công an (Cục A05 / Phòng PA05).',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Kỹ sư Viễn thông xua tay gấp: "Chị Ánh ơi, bên Bộ KH&CN tụi em chỉ lo đường truyền viễn thông với chặn SIM rác thôi; còn bị hack nick tống tiền với an toàn thông tin mạng từ 01/03/2025 đã giao sang Bộ Công an (PA05/A05) xử lý triệt để rồi!"',
        badgeTitle: 'Báo Hacker Cho Kỹ Sư Mạng',
        punchlineTip: 'An toàn thông tin mạng & tội phạm tống tiền công nghệ cao → Bộ Công an (PA05/A05).',
        npcMood: 'shocked',
        effectType: 'siren-flash',
      },
      BVHTTDL: {
        dialogue:
          'Chuyên viên Thông tin điện tử giật mình: "Này là tội phạm hack tài khoản cưỡng đoạt 30 triệu chứ đâu phải bài báo đăng nhầm thông tin đâu chị! Báo gấp Công an (PA05) đi kẻo mất dấu dòng tiền!"',
        badgeTitle: 'Nhầm Tống Tiền Thành Tin Đồn MXH',
        punchlineTip: 'Cưỡng đoạt tài sản, chiếm quyền tài khoản mạng xã hội báo ngay Bộ Công an.',
        npcMood: 'dramatic',
        effectType: 'siren-flash',
      },
    },
    tags: ['hack Facebook', 'tống tiền', 'an toàn thông tin mạng', 'PA05', 'NĐ 02/2025'],
  },
  {
    id: 186,
    code: 'HS-186',
    chapter: 7,
    title: 'Hệ thống máy chủ công ty bị tấn công ransomware đòi tiền chuộc',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Vũ Đức Thịnh',
      age: 37,
      job: 'Giám đốc kỹ thuật công ty logistics',
      avatar: '💻',
      hometown: 'Phường Hồng Bàng, TP. Hải Phòng',
      currentResidence: 'Phường Tây Hồ, TP. Hà Nội',
      incidentLocation: 'Trụ sở công ty tại Phường Tây Hồ, TP. Hà Nội',
    },
    situation:
      '"2 giờ sáng nay toàn bộ máy chủ quản lý đơn hàng của công ty tôi bị mã độc ransomware khóa cứng dữ liệu, màn hình hiện thông báo đòi tiền chuộc bằng tiền điện tử. Trước đây có sự cố an toàn thông tin mạng thì hay báo Cục An toàn thông tin (Bộ TT&TT cũ), nay năm 2025 công ty phải trình báo và xin điều phối ứng cứu sự cố ở Bộ nào?"',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05 — Bộ Công an) / Phòng PA05 Công an tỉnh/TP',
      escalationPath: [
        'Cô lập ngay các máy chủ bị nhiễm mã độc khỏi mạng nội bộ, giữ nguyên hiện trường log hệ thống',
        'Báo cáo khẩn cấp sự cố an toàn thông tin mạng tới Cục A05 (Bộ Công an) hoặc Phòng PA05 Công an TP. Hà Nội',
        'Phối hợp điều phối ứng cứu sự cố, khôi phục dữ liệu và truy vết nguồn tấn công',
      ],
      documents: [
        'Văn bản báo cáo sự cố an toàn thông tin mạng của doanh nghiệp',
        'Bản sao nhật ký hệ thống (system logs), mẫu tập tin bị mã hóa, thông điệp đòi tiền chuộc',
        'Giấy chứng nhận đăng ký doanh nghiệp và giấy giới thiệu người đại diện',
      ],
      explanation:
        'Từ ngày 01/03/2025, chức năng quản lý nhà nước về bảo đảm an toàn thông tin mạng (trước đây thuộc Cục An toàn thông tin — Bộ TT&TT cũ) đã chuyển toàn bộ về Bộ Công an để thống nhất một đầu mối duy nhất về an ninh mạng và ứng cứu sự cố.',
      lawNote2025:
        'NĐ 02/2025/NĐ-CP quy định Bộ Công an trực tiếp tiếp nhận chức năng bảo đảm an toàn thông tin mạng từ 01/03/2025 (không còn Cục ATTT thuộc Bộ TT&TT).',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Chuyên viên Sở KH&CN lắc đầu nhanh: "Dù Bộ KH&CN có tiếp nhận mảng viễn thông và chuyển đổi số từ Bộ TT&TT cũ, nhưng riêng mảng An toàn thông tin mạng và chống tấn công ransomware đã chuyển trọn sang Bộ Công an (Cục A05) rồi anh Thịnh ơi!"',
        badgeTitle: 'Bẫy Chẻ Đôi Bộ TT&TT Cũ',
        punchlineTip: 'Bộ TT&TT cũ tách làm 3 hướng: Viễn thông → BKHCN; Báo chí/MXH → BVHTTDL; An toàn thông tin mạng → BCA!',
        npcMood: 'sweat',
        effectType: 'siren-flash',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương nhìn màn hình đầy mã khóa: "Tụi em quản lý sàn thương mại điện tử với hàng hóa thôi anh ơi, còn bị mã độc ransomware khóa máy chủ thì mời anh gọi gấp Cục A05 Bộ Công an!"',
        badgeTitle: 'Nhờ QLTT Diệt Virus',
        punchlineTip: 'Tấn công mạng, mã độc ransomware thuộc thẩm quyền Cục A05 — Bộ Công an.',
        npcMood: 'confused',
        effectType: 'sweat-drop',
      },
    },
    tags: ['ransomware', 'an toàn thông tin mạng', 'A05', 'NĐ 02/2025', 'sự cố mạng'],
  },

  // ==================== NHÓM BXD (BỘ XÂY DỰNG) — 187..191 ====================
  {
    id: 187,
    code: 'HS-187',
    chapter: 7,
    title: 'Ô tô quá hạn đăng kiểm 2 ngày cần đi kiểm định lại',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Bùi Văn Dũng',
      age: 45,
      job: 'Kinh doanh vật liệu xây dựng',
      avatar: '🚘',
      hometown: 'Phường Thành Sen, tỉnh Hà Tĩnh',
      currentResidence: 'Phường Vinh Phú, tỉnh Nghệ An',
    },
    situation:
      '"Bận chạy công trình quá nên mình quên béng mất hạn tem đăng kiểm ô tô 5 chỗ, nay lỡ quá hạn mất 2 ngày rồi. Mình muốn đặt lịch đi đăng kiểm lại ngay và hỏi xem sau khi hợp nhất Bộ năm 2025 thì Cục Đăng kiểm hiện trực thuộc Bộ nào quản lý?"',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Bất kỳ Trung tâm Đăng kiểm xe cơ giới nào trên toàn quốc (thuộc hệ thống quản lý của Cục Đăng kiểm Việt Nam — Bộ Xây dựng)',
      escalationPath: [
        'Đặt lịch kiểm định qua ứng dụng đặt lịch của Cục Đăng kiểm hoặc đến trực tiếp Trung tâm Đăng kiểm (nên gọi xe cứu hộ kéo đến để tránh bị CSGT phạt lỗi lái xe quá hạn đăng kiểm trên đường)',
        'Kiểm định an toàn kỹ thuật và bảo vệ môi trường phương tiện',
        'Nhận Giấy chứng nhận và Tem kiểm định mới',
      ],
      documents: [
        'Bản chính Chứng nhận đăng ký xe (hoặc giấy biên nhận thế chấp ngân hàng còn hiệu lực)',
        'Giấy chứng nhận bảo hiểm trách nhiệm dân sự bắt buộc còn hiệu lực',
        'Giấy chứng nhận kiểm định cũ (để đối chiếu)',
      ],
      explanation:
        'Sau khi hợp nhất Bộ Giao thông Vận tải và Bộ Xây dựng năm 2025, Cục Đăng kiểm Việt Nam (quản lý hoạt động kiểm định an toàn kỹ thuật ô tô) thuộc Bộ Xây dựng. Rất nhiều người hay nhầm sang Bộ Công an vì nghe tin bằng lái xe chuyển sang Công an!',
      lawNote2025:
        'Hợp nhất 2025: Bộ Xây dựng quản lý Cục Đăng kiểm & hạ tầng/vận tải; Bộ Công an quản lý sát hạch/cấp đổi GPLX & đăng ký biển số xe.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Chiến sĩ CSGT mỉm cười vẫy tay: "Bác Dũng ơi, bên em kiểm tra tem đăng kiểm ngoài đường và cấp đổi bằng lái xe thật, chứ dán tem đăng kiểm cho ô tô vẫn do Cục Đăng kiểm thuộc Bộ Xây dựng phụ trách nhé! Mà quá hạn 2 ngày bác nhớ thuê cứu hộ chở xe đi kẻo ra đường gặp tụi em là lập biên bản đấy!"',
        badgeTitle: 'Mang Xe Vào Đồn Xin Dán Tem',
        punchlineTip: 'Bằng lái & biển số → Bộ Công an; Đăng kiểm xe ô tô → Bộ Xây dựng (Cục Đăng kiểm).',
        npcMood: 'laughing',
        effectType: 'whistle-shake',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương gãi đầu: "Ô tô mua bán có hóa đơn thì bình thường, còn soi đèn pha, đo khí thải dán tem đăng kiểm là việc của Cục Đăng kiểm — Bộ Xây dựng bác nhé!"',
        badgeTitle: 'Đăng Kiểm Ở Quầy Thương Mại',
        punchlineTip: 'Kiểm định xe cơ giới thuộc Cục Đăng kiểm — Bộ Xây dựng.',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
    },
    tags: ['đăng kiểm', 'Cục Đăng kiểm', 'hợp nhất GTVT', 'ô tô'],
  },
  {
    id: 188,
    code: 'HS-188',
    chapter: 7,
    title: 'Độ nắp thùng cao và thanh thể thao xe bán tải cần nghiệm thu cải tạo',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Ngô Tấn Phát',
      age: 33,
      job: 'Chủ trại hoa tươi Đà Lạt',
      avatar: '🛻',
      hometown: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
      currentResidence: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
    },
    situation:
      '"Mình mua chiếc xe bán tải để chở hoa xuống phố, mới lắp thêm nắp thùng kín dạng cao và giá nóc cho khỏi mưa ướt. Nghe bảo tự độ xong không làm thủ tục nghiệm thu cải tạo xe cơ giới sẽ bị từ chối đăng kiểm. Mình phải làm thủ tục cải tạo xe theo quy định của Bộ nào?"',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Trung tâm Đăng kiểm xe cơ giới hoặc Sở Xây dựng (thẩm định thiết kế & nghiệm thu xe cơ giới cải tạo theo quy chuẩn Cục Đăng kiểm — Bộ Xây dựng)',
      escalationPath: [
        'Kiểm tra xem hạng mục lắp đặt nắp thùng/giá nóc có thuộc diện miễn hồ sơ thiết kế theo thông tư cải tạo mới hay cần lập hồ sơ thiết kế cải tạo',
        'Đưa xe đến cơ sở đăng kiểm để kiểm tra, nghiệm thu xe cơ giới cải tạo và cấp Giấy chứng nhận cải tạo',
        'Cập nhật thông số mới vào Chứng nhận kiểm định (và đổi Chứng nhận đăng ký xe nếu thay đổi thông số bắt buộc)',
      ],
      documents: [
        'Văn bản đề nghị nghiệm thu xe cơ giới cải tạo',
        'Hồ sơ thiết kế cải tạo (nếu thuộc diện phải thẩm định) và biên bản nghiệm thu xuất xưởng của cơ sở thi công',
        'Chứng nhận đăng ký xe và ảnh chụp tổng thể xe sau cải tạo',
      ],
      explanation:
        'Việc quy định tiêu chuẩn kỹ thuật, thẩm định thiết kế và nghiệm thu cải tạo xe cơ giới (xe bán tải, xe tải gắn cẩu, đổi kết cấu thùng) do Cục Đăng kiểm Việt Nam và Sở Xây dựng (trực thuộc Bộ Xây dựng sau hợp nhất Bộ GTVT) quản lý.',
      lawNote2025:
        'Toàn bộ mảng kiểm định và cải tạo xe cơ giới thuộc thẩm quyền Bộ Xây dựng (Cục Đăng kiểm VN & Sở Xây dựng địa phương).',
    },
    tags: ['cải tạo xe', 'xe bán tải', 'Cục Đăng kiểm', 'Bộ Xây dựng'],
  },
  {
    id: 189,
    code: 'HS-189',
    chapter: 7,
    title: 'Đường phố ổ gà chi chít và hố ga mất nắp gây ngập úng',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Hoàng Thị Mai',
      age: 52,
      job: 'Tiểu thương bán tạp hóa',
      avatar: '🌧️',
      hometown: 'Phường Thanh Khê, TP. Đà Nẵng',
      currentResidence: 'Phường Thanh Khê, TP. Đà Nẵng',
      incidentLocation: 'Tuyến đường giao thông trước khu dân cư Phường Thanh Khê, TP. Đà Nẵng',
    },
    situation:
      '"Con đường nhựa lớn trước cửa hàng cô dạo này xe tải chạy qua nhiều nên nát bét thành ổ gà, ổ voi, lại thêm hai miệng cống thoát nước bị vỡ nắp. Cứ mưa lớn 20 phút là nước ngập lênh láng, mấy đứa học sinh đạp xe té hoài. Cô phản ánh tới ngành nào để họ xuống duy tu, vá đường và thông cống?"',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND phường (với đường ngõ kiệt nội bộ) hoặc Sở Xây dựng / Trung tâm Quản lý hạ tầng kỹ thuật tỉnh/TP (với đường trục chính, hệ thống thoát nước đô thị)',
      escalationPath: [
        'Gửi phản ánh kèm hình ảnh, vị trí cụ thể qua tổng đài đô thị địa phương (như 1022) hoặc gửi đơn tới UBND phường / Sở Xây dựng',
        'Đơn vị quản lý bảo trì đường bộ và thoát nước đô thị thuộc Sở Xây dựng khảo sát, đặt biển cảnh báo và thi công vá đường, đậy nắp cống',
        'Nếu chậm khắc phục, tiếp tục phản ánh lên Cổng DVCQG hoặc UBND thành phố',
      ],
      documents: [
        'Ảnh chụp/video hiện trạng ổ gà, hố ga mất nắp, tình trạng ngập úng',
        'Địa chỉ chính xác đoạn tuyến đường bị hư hỏng',
        'Thông tin liên hệ của người dân/tổ dân phố phản ánh',
      ],
      explanation:
        'Bảo trì đường bộ, hạ tầng giao thông và hệ thống thoát nước đô thị (chống ngập úng đường phố) đều quy về một đầu mối quản lý nhà nước là Bộ Xây dựng (ở địa phương là Sở Xây dựng sau khi hợp nhất Sở GTVT và Sở Xây dựng).',
      lawNote2025:
        'Sau hợp nhất Bộ GTVT + Bộ Xây dựng, cả mặt đường giao thông lẫn hệ thống cấp thoát nước hạ tầng đô thị cùng do Sở Xây dựng/Bộ Xây dựng chủ trì.',
    },
    tags: ['ổ gà', 'ngập úng', 'hạ tầng giao thông', 'thoát nước đô thị'],
  },
  {
    id: 190,
    code: 'HS-190',
    chapter: 7,
    title: 'Xe khách dịp Tết nhồi nhét khách và chặt chém giá vé gấp đôi',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trịnh Văn Kiên',
      age: 28,
      job: 'Công nhân khu công nghiệp',
      avatar: '🚌',
      hometown: 'Xã Thọ Xuân, tỉnh Thanh Hóa',
      currentResidence: 'Phường Thuận An, TP.HCM',
      incidentLocation: 'Bến xe khách liên tỉnh xuất phát tại TP.HCM',
    },
    situation:
      '"27 Tết em bắt xe khách giường nằm tuyến cố định từ TP.HCM về Thanh Hóa. Nhà xe niêm yết giá 1,1 triệu nhưng lên xe phụ xe thu hẳn 2,2 triệu không đưa vé, lại còn trải chiếu bắt gần chục hành khách nằm chật cứng lối đi giữa. Em phải gọi đường dây nóng của ngành nào quản lý kinh doanh vận tải hành khách để xử lý nhà xe này?"',
    primaryAgencies: ['BXD'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đường dây nóng Sở Xây dựng (Thanh tra giao thông/phòng quản lý vận tải) nơi bến xe xuất phát & Cục Đường bộ Việt Nam (Bộ Xây dựng)',
      escalationPath: [
        'Quay clip/chụp ảnh biển số xe, hành vi thu tiền không vé, nằm luồng lối đi và tên nhà xe',
        'Gọi ngay đường dây nóng Sở Xây dựng / Cục Đường bộ VN (đồng thời có thể báo CSGT dọc tuyến để dừng xe giải tỏa hành khách ngay lập tức)',
        'Cơ quan quản lý vận tải (Sở Xây dựng) thanh tra, thu hồi phù hiệu tuyến cố định và xử phạt đơn vị vận tải vi phạm giá cước kê khai',
      ],
      documents: [
        'Biển kiểm soát xe khách, tên doanh nghiệp/hợp tác xã vận tải',
        'Hình ảnh/video cảnh nhồi nhét hành khách, tin nhắn đặt vé hoặc bằng chứng chuyển khoản tiền vé',
        'Thời gian và vị trí tuyến đường xe đang di chuyển',
      ],
      explanation:
        'Quản lý hoạt động kinh doanh vận tải hành khách tuyến cố định, kê khai niêm yết giá cước vận tải, bến xe và tước phù hiệu nhà xe thuộc thẩm quyền của Sở Xây dựng / Cục Đường bộ Việt Nam (Bộ Xây dựng). (Trường hợp cần dừng xe khẩn cấp đang chạy trên quốc lộ để xử lý chở quá số người quy định thì lực lượng CSGT — Bộ Công an phối hợp kiểm tra trực tiếp).',
      lawNote2025:
        'Sau hợp nhất Bộ GTVT vào Bộ Xây dựng (2025), quản lý vận tải hành khách và Cục Đường bộ Việt Nam trực thuộc Bộ Xây dựng.',
    },
    customWrongReactions: {
      BCT: {
        dialogue:
          'Kiểm soát viên QLTT lắc đầu: "Vé xe khách tuyến cố định và chuyện nhà xe nhồi nhét khách nằm luồng thuộc mảng vận tải hành khách của Sở Xây dựng (Cục Đường bộ VN), bên Công Thương tụi em quản lý giá hàng hóa ngoài chợ/siêu thị thôi em ơi!"',
        badgeTitle: 'Báo Xe Dù Cho Quản Lý Chợ',
        punchlineTip: 'Kinh doanh vận tải khách, giá vé kê khai & bến xe → Sở Xây dựng (Bộ Xây dựng).',
        npcMood: 'awkward',
        effectType: 'megaphone',
      },
      BTC: {
        dialogue:
          'Chuyên viên Tài chính xua tay: "Thu tiền vé gấp đôi không xuất vé có liên quan thuế một chút, nhưng xử lý nhà xe nhồi nhét khách, tước phù hiệu tuyến cố định phải gọi gấp Sở Xây dựng (Bộ Xây dựng) trước nhé!"',
        badgeTitle: 'Đang Bị Nhồi Xe Lại Gọi Sở Thuế',
        punchlineTip: 'Quản lý nhà xe khách, bến xe, phù hiệu vận tải thuộc Bộ Xây dựng.',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
    },
    tags: ['xe khách', 'nhồi nhét khách', 'giá vé Tết', 'vận tải', 'Cục Đường bộ'],
  },
  {
    id: 191,
    code: 'HS-191',
    chapter: 7,
    title: 'Xin cấp phù hiệu "Xe hợp đồng" cho ô tô 7 chỗ chạy dịch vụ',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Đặng Hữu Phước',
      age: 31,
      job: 'Tài xế xe dịch vụ du lịch',
      avatar: '🚐',
      hometown: 'Phường Nha Trang, tỉnh Khánh Hòa',
      currentResidence: 'Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      '"Em mới sắm chiếc ô tô 7 chỗ biển số vàng và gia nhập hợp tác xã vận tải để chạy xe hợp đồng đưa đón khách sân bay Cam Ranh. Giờ em muốn làm thủ tục xin cấp phù hiệu \'Xe hợp đồng\' dán trên kính chắn gió thì nộp hồ sơ lên Sở nào?"',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Xây dựng tỉnh Khánh Hòa (qua Cổng DVCQG hoặc Trung tâm Phục vụ hành chính công cấp tỉnh)',
      escalationPath: [
        'Lắp đặt thiết bị giám sát hành trình (hộp đen) hợp chuẩn và truyền dữ liệu đầy đủ về hệ thống Cục Đường bộ VN',
        'Hợp tác xã / doanh nghiệp vận tải nộp hồ sơ đề nghị cấp phù hiệu "Xe hợp đồng" tới Sở Xây dựng nơi cấp Giấy phép kinh doanh vận tải',
        'Nhận phù hiệu điện tử/bản cứng trong thời hạn quy định và dán cố định phía trong kính chắn gió',
      ],
      documents: [
        'Giấy đề nghị cấp phù hiệu theo mẫu',
        'Bản sao Chứng nhận đăng ký xe (biển nền vàng) và Giấy chứng nhận kiểm định có kinh doanh vận tải',
        'Thông tin tên đăng nhập, mật khẩu truy cập thiết bị giám sát hành trình',
      ],
      explanation:
        'Việc cấp Giấy phép kinh doanh vận tải bằng xe ô tô và cấp phù hiệu xe ("Xe hợp đồng", "Xe tải", "Xe taxi", "Xe tuyến cố định") trước đây do Sở GTVT thực hiện, từ năm 2025 đã hợp nhất về Sở Xây dựng (thuộc ngành dọc Bộ Xây dựng).',
      lawNote2025:
        'Bỏ tên gọi Sở GTVT từ 2025: toàn bộ thủ tục cấp phù hiệu kinh doanh vận tải nộp về Sở Xây dựng tỉnh/TP.',
    },
    tags: ['phù hiệu xe', 'xe hợp đồng', 'kinh doanh vận tải', 'Sở Xây dựng'],
  },

  // ==================== NHÓM BKHCN (BỘ KHOA HỌC & CÔNG NGHỆ) — 192..198 ====================
  {
    id: 192,
    code: 'HS-192',
    chapter: 7,
    title: 'Đăng ký bảo hộ nhãn hiệu và logo thương hiệu quán trà sữa',
    difficulty: 'tricky',
    persona: {
      name: 'Lý Ngọc Trâm',
      age: 27,
      job: 'Chủ chuỗi trà sữa khởi nghiệp',
      avatar: '🧋',
      hometown: 'Phường Bến Thành, TP.HCM',
      currentResidence: 'Phường Bến Thành, TP.HCM',
    },
    situation:
      '"Quán trà sữa \'Mây Rang Xay\' của mình mở được 4 chi nhánh khá đông khách, mới tuần rồi phát hiện có quán khác nhái y hệt tên lẫn logo con mèo cầm ly trà. Mình muốn nộp đơn đăng ký độc quyền nhãn hiệu và logo thương hiệu để bảo vệ quyền sở hữu công nghiệp thì nộp cho cơ quan nào?"',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Sở hữu trí tuệ (Bộ Khoa học và Công nghệ) — trụ sở Hà Nội, Văn phòng đại diện TP.HCM/Đà Nẵng hoặc nộp trực tuyến trên Cổng dịch vụ công Cục SHTT',
      escalationPath: [
        'Tra cứu sơ bộ nhãn hiệu trên thư viện số Cục SHTT để tránh trùng lặp với nhãn hiệu đã đăng ký trước',
        'Nộp tờ khai đăng ký nhãn hiệu kèm mẫu logo và danh mục nhóm hàng hóa/dịch vụ (nhóm 43 cho quán đồ uống, nhóm 30 cho trà) tới Cục Sở hữu trí tuệ',
        'Theo dõi giai đoạn thẩm định hình thức, công bố đơn và thẩm định nội dung để nhận Giấy chứng nhận đăng ký nhãn hiệu (hiệu lực 10 năm, gia hạn nhiều lần)',
      ],
      documents: [
        'Tờ khai đăng ký nhãn hiệu theo mẫu của Cục SHTT',
        '05 mẫu nhãn hiệu/logo (kích thước 80x80 mm)',
        'Chứng từ nộp phí, lệ phí đăng ký quốc gia',
        'Giấy ủy quyền (nếu nộp qua tổ chức đại diện SHCN)',
      ],
      explanation:
        'Rất nhiều người hay nhầm giữa Sở hữu công nghiệp (nhãn hiệu, logo thương hiệu, sáng chế, kiểu dáng sản phẩm -> Cục Sở hữu trí tuệ, Bộ Khoa học và Công nghệ) với Quyền tác giả (bài hát, sách, tranh vẽ, code phần mềm -> Cục Bản quyền tác giả, Bộ VHTTDL)!',
    },
    customWrongReactions: {
      BVHTTDL: {
        dialogue:
          'Chuyên viên Cục Bản quyền tác giả đẩy kính: "Chị Trâm ơi, bên em chỉ cấp bản quyền cho tác phẩm nghệ thuật như bài hát, tiểu thuyết hay bức tranh thôi! Còn đăng ký độc quyền nhãn hiệu/logo thương hiệu trà sữa để bán hàng không bị nhái là quyền sở hữu công nghiệp, chị phải nộp Cục Sở hữu trí tuệ (Bộ KH&CN) nhé!"',
        badgeTitle: 'Bẫy Kinh Điển: Nhãn Hiệu vs Bản Quyền',
        punchlineTip: 'Logo/Nhãn hiệu thương mại, sáng chế → Cục SHTT (Bộ KH&CN). Bài hát/sách/code → Cục Bản quyền (Bộ VHTTDL).',
        npcMood: 'facepalm',
        effectType: 'stamp-reject',
      },
      BTC: {
        dialogue:
          'Chuyên viên Phòng ĐKKD (Sở Tài chính) giải thích: "Đăng ký tên công ty/hộ kinh doanh bên em chỉ tránh trùng tên doanh nghiệp thôi, không bảo hộ độc quyền nhãn hiệu sản phẩm hay logo trên ly trà đâu chị — muốn bảo hộ thương hiệu phải nộp Cục SHTT (Bộ KH&CN)!"',
        badgeTitle: 'Nhầm Tên Công Ty Thành Độc Quyền Logo',
        punchlineTip: 'Giấy phép ĐKKD (Bộ Tài chính) ≠ Bảo hộ nhãn hiệu độc quyền (Cục SHTT — Bộ KH&CN).',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
      BCT: {
        dialogue:
          'Kiểm soát viên QLTT cười nhẹ: "Khi nào chị có Giấy chứng nhận nhãn hiệu do Cục SHTT (Bộ KH&CN) cấp rồi mà quán kia vẫn nhái, lúc đó mang qua tụi em đi xử phạt hàng nhái nhé! Còn khâu đăng ký cấp bằng là của Bộ KH&CN!"',
        badgeTitle: 'Chưa Cấp Bằng Đã Gọi QLTT',
        punchlineTip: 'Đăng ký bảo hộ nhãn hiệu/logo nộp Cục Sở hữu trí tuệ — Bộ KH&CN.',
        npcMood: 'laughing',
        effectType: 'megaphone',
      },
    },
    tags: ['nhãn hiệu', 'logo', 'Cục SHTT', 'sở hữu trí tuệ', 'trà sữa'],
  },
  {
    id: 193,
    code: 'HS-193',
    chapter: 7,
    title: 'Đăng ký Bằng độc quyền sáng chế máy bóc vỏ nông sản',
    difficulty: 'basic',
    persona: {
      name: 'Nguyễn Hữu Nghĩa',
      age: 48,
      job: 'Kỹ sư cơ khí nông nghiệp',
      avatar: '⚙️',
      hometown: 'Phường Bình Phước, tỉnh Đồng Nai',
      currentResidence: 'Phường Bình Phước, tỉnh Đồng Nai',
    },
    situation:
      '"Mất 3 năm mày mò trong xưởng, tôi vừa chế tạo thành công chiếc máy tách vỏ hạt điều tự động giúp giảm 70% tỷ lệ hạt vỡ và tiết kiệm một nửa điện năng. Tôi muốn đăng ký Bằng độc quyền sáng chế để sau này chuyển giao công nghệ cho các nhà máy không bị sao chép lậu."',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Sở hữu trí tuệ (Bộ Khoa học và Công nghệ) — nộp trực tuyến hoặc trực tiếp tại trụ sở/Văn phòng đại diện Cục SHTT',
      escalationPath: [
        'Soạn bản mô tả sáng chế, yêu cầu bảo hộ, bản vẽ kỹ thuật và bản tóm tắt theo quy chuẩn',
        'Nộp đơn đăng ký sáng chế (hoặc giải pháp hữu ích) tại Cục Sở hữu trí tuệ và yêu cầu thẩm định nội dung',
        'Nhận Bằng độc quyền sáng chế (hiệu lực 20 năm kể từ ngày nộp đơn, duy trì hiệu lực hàng năm)',
      ],
      documents: [
        'Tờ khai đăng ký sáng chế theo mẫu',
        'Bản mô tả sáng chế (gồm phần mô tả, yêu cầu bảo hộ, hình vẽ kỹ thuật) và bản tóm tắt',
        'Chứng từ nộp phí, lệ phí thẩm định',
      ],
      explanation:
        'Sáng chế, giải pháp hữu ích và kiểu dáng công nghiệp là đối tượng của quyền sở hữu công nghiệp, thuộc thẩm quyền thẩm định và cấp văn bằng bảo hộ của Cục Sở hữu trí tuệ (Bộ Khoa học và Công nghệ).',
    },
    tags: ['sáng chế', 'patent', 'Cục SHTT', 'công nghệ'],
  },
  {
    id: 194,
    code: 'HS-194',
    chapter: 7,
    title: 'Nhà mạng tự trừ tiền gói cước lạ, chặn SIM và spam cuộc gọi rác',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Tạ Văn Bình',
      age: 58,
      job: 'Cán bộ hưu trí',
      avatar: '📞',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Ba Đình, TP. Hà Nội',
    },
    situation:
      '"Chú dùng số điện thoại trả trước 15 năm nay, tự nhiên tháng nào nhà mạng cũng âm thầm trừ gần 200 nghìn tiền gói dịch vụ xổ số với nhạc chờ mà chú chưa bao giờ bấm đăng ký. Gọi tổng đài phản ánh thì bị khóa luôn chiều gọi đi vô lý, lại còn ngày nào cũng chục cuộc gọi rác mời mua đất. Sau khi giải thể Bộ TT&TT năm 2025, chú khiếu nại nhà mạng và báo cuộc gọi rác lên Bộ nào?"',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Viễn thông / Tổng đài phản ánh cuộc gọi rác 156 & đầu số 5656 (Bộ KH&CN) hoặc Sở Khoa học và Công nghệ địa phương',
      escalationPath: [
        'Gửi khiếu nại chính thức tới nhà mạng (Viettel/VNPT/MobiFone) yêu cầu đối soát lịch sử kích hoạt gói cước và mở lại SIM',
        'Phản ánh cuộc gọi rác/tin nhắn rác miễn phí qua đầu số 156 hoặc nhắn tin tới 5656 (hệ thống do Cục Viễn thông — Bộ KH&CN quản lý)',
        'Nếu nhà mạng không giải quyết thỏa đáng việc trừ cước sai/chặn SIM trái quy định, gửi đơn khiếu nại tới Sở Khoa học và Công nghệ hoặc Cục Viễn thông (Bộ KH&CN)',
      ],
      documents: [
        'Bản sao kê cước phát sinh / ảnh chụp tin nhắn trừ tiền dịch vụ giá trị gia tăng',
        'CCCD chính chủ thuê bao di động',
        'Số điện thoại phát tán cuộc gọi rác, thời điểm và nội dung cuộc gọi',
      ],
      explanation:
        'Từ tháng 03/2025, toàn bộ mảng Viễn thông, Internet và quản lý nhà mạng di động (Cục Viễn thông, hệ thống chặn tin nhắn/cuộc gọi rác 5656/156) đã chuyển từ Bộ Thông tin và Truyền thông cũ về Bộ Khoa học và Công nghệ!',
      lawNote2025:
        'Hợp nhất 2025 (NĐ 55/2025/NĐ-CP): Bộ KH&CN tiếp nhận Cục Viễn thông, quản lý SIM chính chủ, cước viễn thông và chống tin nhắn/cuộc gọi rác.',
    },
    customWrongReactions: {
      BVHTTDL: {
        dialogue:
          'Chuyên viên Bộ VHTTDL xua tay: "Chú Bình ơi, Bộ TT&TT cũ chia về hai nơi: báo chí và mạng xã hội về bên VHTTDL cháu, còn nhà mạng viễn thông, chặn SIM với cuộc gọi rác 5656 là về Bộ Khoa học và Công nghệ rồi chú ạ!"',
        badgeTitle: 'Đi Lộn Nhánh Bộ TT&TT Cũ',
        punchlineTip: 'Viễn thông/SIM rác/nhà mạng → Bộ KH&CN; Báo chí/Xuất bản/MXH → Bộ VHTTDL.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương giải thích: "Chuyện bảo vệ người tiêu dùng chung bên em có hỗ trợ, nhưng thanh tra nhà mạng tự trừ cước viễn thông và xử lý SIM rác chuyên ngành phải do Cục Viễn thông — Bộ KH&CN ra tay mới khóa sóng được chú ơi!"',
        badgeTitle: 'Khiếu Nại Sóng 4G Ở Sở Công Thương',
        punchlineTip: 'Quản lý nhà mạng viễn thông, cước di động & cuộc gọi rác thuộc Bộ KH&CN.',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
      BCA: {
        dialogue:
          'Chiến sĩ Công an trả lời: "Khi nào kẻ gọi rác lừa đảo chiếm đoạt tiền trong tài khoản ngân hàng thì chú báo ngay Công an, còn nhà mạng tự trừ gói nhạc chờ với chặn SIM rác viễn thông thì Cục Viễn thông (Bộ KH&CN) xử lý trước chú nhé!"',
        badgeTitle: 'Gọi Cảnh Sát Tắt Nhạc Chờ',
        punchlineTip: 'Tranh chấp gói cước nhà mạng & phản ánh spam viễn thông → Bộ KH&CN.',
        npcMood: 'laughing',
        effectType: 'whistle-shake',
      },
    },
    tags: ['nhà mạng', 'trừ tiền gói cước', 'chặn SIM', 'cuộc gọi rác', 'Cục Viễn thông', '2025'],
  },
  {
    id: 195,
    code: 'HS-195',
    chapter: 7,
    title: 'Đơn vị chuyển phát nhanh bưu chính làm mất kiện hàng giá trị cao',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Huỳnh Kim Ngân',
      age: 35,
      job: 'Chủ cửa hàng đặc sản yến sào',
      avatar: '📦',
      hometown: 'Phường Tuy Hòa, tỉnh Đắk Lắk',
      currentResidence: 'Phường Nha Trang, tỉnh Khánh Hòa',
      incidentLocation: 'Bưu cục chuyển phát tại Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      '"Mình gửi 2 hộp yến sào có khai giá trị 12 triệu đồng qua một công ty bưu chính chuyển phát nhanh đi Hà Nội. Theo dõi mã vận đơn thì báo thất lạc tại kho trung chuyển, nhưng suốt một tháng nay bên bưu điện chỉ hứa suông và đòi bồi thường vỏn vẹn 4 lần cước phí (200 nghìn). Mình khiếu nại hoạt động dịch vụ bưu chính tới cơ quan nào?"',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Khoa học và Công nghệ tỉnh Khánh Hòa (hoặc Vụ Bưu chính — Bộ Khoa học và Công nghệ)',
      escalationPath: [
        'Gửi đơn khiếu nại chính thức bằng văn bản tới doanh nghiệp bưu chính trong thời hiệu khiếu nại theo Luật Bưu chính (6 tháng kể từ ngày kết thúc thời gian toàn trình)',
        'Nếu doanh nghiệp né tránh bồi thường theo giá trị khai giá, gửi đơn phản ánh và yêu cầu thanh tra xử phạt hành chính tới Sở Khoa học và Công nghệ nơi gửi hàng',
        'Trường hợp tranh chấp mức bồi thường thiệt hại dân sự không thỏa thuận được, có quyền khởi kiện ra Tòa án nhân dân khu vực',
      ],
      documents: [
        'Phiếu gửi hàng / vận đơn bưu chính có thể hiện dịch vụ khai giá',
        'Hóa đơn mua bán, chứng từ chứng minh giá trị bưu gửi bị thất lạc',
        'Ảnh chụp lịch sử theo dõi vận đơn và phản hồi khiếu nại từ công ty chuyển phát',
      ],
      explanation:
        'Dịch vụ bưu chính và chuyển phát nhanh trước đây do Bộ TT&TT quản lý, nay từ năm 2025 đã hợp nhất về Bộ Khoa học và Công nghệ (Sở KH&CN tại địa phương).',
      lawNote2025:
        'NĐ 55/2025/NĐ-CP: Mảng Bưu chính chuyển trọn từ Bộ TT&TT cũ sang Bộ Khoa học và Công nghệ.',
    },
    tags: ['bưu chính', 'mất bưu kiện', 'chuyển phát nhanh', 'Luật Bưu chính', '2025'],
  },
  {
    id: 196,
    code: 'HS-196',
    chapter: 7,
    title: 'Kiểm định cây xăng bơm thiếu và đồng hồ nước chạy nhanh bất thường',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Phan Văn Tài',
      age: 39,
      job: 'Tài xế xe ôm công nghệ',
      avatar: '⛽',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Cẩm Lệ, TP. Đà Nẵng',
      incidentLocation: 'Trạm xăng và khu nhà trọ tại Phường Cẩm Lệ, TP. Đà Nẵng',
    },
    situation:
      '"Bình xăng xe máy của em tối đa chỉ 4,2 lít mà vào đổ ở cây xăng gần ngã tư họ bơm tận 5,1 lít chưa đầy! Chưa hết, về phòng trọ thì cái đồng hồ nước quay vù vù dù đã khóa hết vòi. Em muốn báo cơ quan chuyên môn xuống kiểm định sai số đo lường cột xăng và kiểm định đồng hồ nước thì báo ai?"',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục Tiêu chuẩn Đo lường Chất lượng (thuộc Sở Khoa học và Công nghệ TP. Đà Nẵng)',
      escalationPath: [
        'Lưu giữ hóa đơn/biên lai đổ xăng, quay video thông số trụ bơm và tình trạng đồng hồ nước tự quay',
        'Gửi phản ánh tới Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN) yêu cầu thanh tra đột xuất sai số đo lường cột bơm xăng và kiểm định lại đồng hồ nước',
        'Chi cục TCĐLCL dùng bình chuẩn kiểm tra độ chính xác trụ bơm, niêm phong và xử phạt hành vi gian lận phương tiện đo',
      ],
      documents: [
        'Hóa đơn đổ xăng, ảnh chụp trụ bơm và địa chỉ trạm xăng nghi gian lận',
        'Đơn đề nghị kiểm định đối chứng đồng hồ nước/điện (kèm mã khách hàng)',
        'Video ghi lại hiện tượng đồng hồ nước tự quay khi đã khóa van',
      ],
      explanation:
        'Mọi thiết bị đo lường nhóm 2 (cột đo xăng dầu, cân thương mại ở chợ, đồng hồ nước, công tơ điện, đồng hồ tính cước taxi) đều thuộc quản lý chuyên ngành về tiêu chuẩn — đo lường của Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN / Bộ Khoa học và Công nghệ).',
    },
    customWrongReactions: {
      BCT: {
        dialogue:
          'Kiểm soát viên QLTT gật gù: "Nếu là giấy phép kinh doanh xăng dầu hay bán sai giá niêm yết thì bên Công Thương tụi em xử ngay; còn xách bình chuẩn đi đo xem trụ xăng có gắn chip bơm thiếu lít hay kiểm định đồng hồ nước chạy nhanh là chuyên môn của Chi cục Tiêu chuẩn Đo lường Chất lượng (Bộ KH&CN) nhé!"',
        badgeTitle: 'Bẫy Đo Lường vs Quản Lý Thị Trường',
        punchlineTip: 'Kiểm định sai số đo lường (bơm thiếu, cân điêu, đồng hồ chạy nhanh) → Chi cục TCĐLCL (Bộ KH&CN).',
        npcMood: 'awkward',
        effectType: 'sweat-drop',
      },
      BXD: {
        dialogue:
          'Kỹ sư Sở Xây dựng lắc đầu: "Bên em quản lý đường ống cấp nước đô thị, chứ kiểm định kỹ thuật xem cái đồng hồ nước có chạy gian sai số đo lường không phải mang qua Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN)!"',
        badgeTitle: 'Mang Đồng Hồ Nước Đi Hỏi Thợ Xây',
        punchlineTip: 'Kiểm định đồng hồ nước, công tơ điện, cân điêu, cột xăng → Bộ KH&CN.',
        npcMood: 'confused',
        effectType: 'stamp-reject',
      },
    },
    tags: ['đo lường', 'cây xăng bơm thiếu', 'cân điêu', 'đồng hồ nước', 'Chi cục TCĐLCL'],
  },
  {
    id: 197,
    code: 'HS-197',
    chapter: 7,
    title: 'Đăng ký và xử lý tranh chấp tên miền quốc gia ".vn"',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Trương Gia Bảo',
      age: 30,
      job: 'Nhà sáng lập nền tảng học trực tuyến',
      avatar: '🌐',
      hometown: 'Phường Thủ Đức, TP.HCM',
      currentResidence: 'Phường Thủ Đức, TP.HCM',
    },
    situation:
      '"Startup của tụi mình chuẩn bị ra mắt sản phẩm và muốn đăng ký tên miền quốc gia \'.vn\' chính thức, đồng thời hỏi quy trình xử lý khi phát hiện có bên khác cố tình đăng ký tên miền \'.vn\' trùng nhãn hiệu để bán lại giá cắt cổ. Cơ quan quản lý tài nguyên Internet và tên miền \'.vn\' (VNNIC) nay trực thuộc Bộ nào?"',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Trung tâm Internet Việt Nam (VNNIC — Bộ Khoa học và Công nghệ) thông qua các Nhà đăng ký tên miền ".vn" được công nhận',
      escalationPath: [
        'Tra cứu tình trạng tên miền trên hệ thống VNNIC và đăng ký trực tuyến qua Nhà đăng ký chính thức (xác thực eKYC)',
        'Trường hợp tranh chấp tên miền ".vn": chuẩn bị hồ sơ chứng minh quyền hợp pháp (nhãn hiệu, tên doanh nghiệp) để hòa giải, trọng tài hoặc khởi kiện theo hướng dẫn quản lý tên miền của VNNIC',
        'Yêu cầu VNNIC thực thi thu hồi/chuyển giao tên miền khi có phán quyết hoặc quyết định xử lý vi phạm hợp lệ',
      ],
      documents: [
        'Bản khai đăng ký tên miền ".vn" và Giấy chứng nhận đăng ký doanh nghiệp / CCCD',
        'Tài liệu chứng minh quyền sở hữu thương hiệu (nếu đề nghị xử lý tranh chấp tên miền)',
      ],
      explanation:
        'Trung tâm Internet Việt Nam (VNNIC) — cơ quan quản lý tài nguyên tên miền quốc gia ".vn" và địa chỉ IP — trước thuộc Bộ TT&TT cũ, từ năm 2025 đã trực thuộc Bộ Khoa học và Công nghệ.',
      lawNote2025:
        'Theo NĐ 55/2025/NĐ-CP, VNNIC và quản lý tài nguyên Internet quốc gia ".vn" thuộc cơ cấu tổ chức của Bộ Khoa học và Công nghệ.',
    },
    tags: ['tên miền .vn', 'VNNIC', 'Internet', 'tài nguyên số', '2025'],
  },
  {
    id: 198,
    code: 'HS-198',
    chapter: 7,
    title: 'Xin cấp giấy phép sử dụng tần số bộ đàm cho khu nghỉ dưỡng',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Võ Quang Khải',
      age: 36,
      job: 'Trưởng bộ phận kỹ thuật resort biển',
      avatar: '📻',
      hometown: 'Đặc khu Phú Quốc, tỉnh An Giang',
      currentResidence: 'Đặc khu Phú Quốc, tỉnh An Giang',
    },
    situation:
      '"Khu resort của bên em mới mua 40 chiếc máy bộ đàm cầm tay công suất lớn dùng cho đội bảo vệ, xe điện và buồng phòng liên lạc nội bộ. Nghe nói tự ý dò sóng dùng bừa có thể gây nhiễu sóng hàng không và bị phạt nặng. Bên em phải xin cấp giấy phép sử dụng tần số vô tuyến điện ở cơ quan nào?"',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Tần số vô tuyến điện (hoặc Trung tâm Tần số vô tuyến điện khu vực — thuộc Bộ Khoa học và Công nghệ)',
      escalationPath: [
        'Kiểm tra thiết bị bộ đàm đã được chứng nhận hợp quy đúng băng tần cho phép tại Việt Nam',
        'Nộp hồ sơ đề nghị cấp Giấy phép sử dụng tần số và thiết bị vô tuyến điện trực tuyến trên Cổng DVCQG gửi Cục Tần số vô tuyến điện',
        'Nộp lệ phí cấp phép và phí sử dụng tần số vô tuyến điện, cài đặt đúng tần số được ấn định cho toàn bộ bộ đàm',
      ],
      documents: [
        'Bản khai đề nghị cấp Giấy phép sử dụng tần số và thiết bị vô tuyến điện (mạng thông tin vô tuyến điện nội bộ)',
        'Thông số kỹ thuật, giấy chứng nhận hợp quy của dòng máy bộ đàm',
        'Giấy chứng nhận đăng ký doanh nghiệp của đơn vị sử dụng',
      ],
      explanation:
        'Quản lý tài nguyên phổ tần số vô tuyến điện và cấp phép sử dụng máy bộ đàm, trạm phát sóng, thiết bị vô tuyến điện do Cục Tần số vô tuyến điện (chuyển từ Bộ TT&TT cũ sang Bộ Khoa học và Công nghệ từ 2025) đảm nhiệm.',
      lawNote2025:
        'Cục Tần số vô tuyến điện hiện là đơn vị trực thuộc Bộ Khoa học và Công nghệ theo NĐ 55/2025/NĐ-CP.',
    },
    tags: ['tần số vô tuyến', 'bộ đàm', 'Cục Tần số', '2025'],
  },

  // ==================== NHÓM BVHTTDL (BỘ VĂN HÓA, THỂ THAO & DU LỊCH) — 199..204 ====================
  {
    id: 199,
    code: 'HS-199',
    chapter: 7,
    title: 'Đăng ký bản quyền tác giả cho bài hát mới và mã nguồn phần mềm',
    difficulty: 'tricky',
    persona: {
      name: 'Phạm Khánh Linh',
      age: 25,
      job: 'Nhạc sĩ indie kiêm lập trình viên',
      avatar: '🎵',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Hoàn Kiếm, TP. Hà Nội',
    },
    situation:
      '"Em vừa sáng tác xong bản hit nhạc pop đầu tay và đồng thời viết xong mã nguồn (source code) một ứng dụng luyện thanh nhạc trên điện thoại. Trước khi tung lên mạng, em muốn đi đăng ký Giấy chứng nhận quyền tác giả cho cả bài hát lẫn phần mềm code để tránh bị đạo nhạc hay ăn cắp mã nguồn. Em nộp hồ sơ ở Bộ nào?"',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Bản quyền tác giả (Bộ Văn hóa, Thể thao và Du lịch) — nộp trực tiếp tại Hà Nội/TP.HCM/Đà Nẵng, qua bưu điện hoặc Cổng DVCQG',
      escalationPath: [
        'Hoàn thiện tờ khai đăng ký quyền tác giả (tác phẩm âm nhạc cho ca khúc; chương trình máy tính cho mã nguồn phần mềm)',
        'Nộp hồ sơ kèm 02 bản sao tác phẩm (bản ký âm/thu âm bài hát; bản in mã nguồn + đĩa CD/USB lưu phần mềm) tới Cục Bản quyền tác giả',
        'Nhận Giấy chứng nhận đăng ký quyền tác giả sau khoảng 15 ngày làm việc',
      ],
      documents: [
        'Tờ khai đăng ký quyền tác giả (mẫu riêng cho tác phẩm âm nhạc và chương trình máy tính)',
        '02 bản sao tác phẩm (bản nhạc có lời/đĩa ghi âm; bản in mã nguồn giao diện & file phần mềm)',
        'Giấy cam đoan của tác giả và bản sao CCCD',
      ],
      explanation:
        'Cú lừa siêu kinh điển: Dù là "mã nguồn phần mềm/code" nghe rất công nghệ, nhưng theo Luật Sở hữu trí tuệ, chương trình máy tính (code phần mềm), bài hát, tiểu thuyết, tranh vẽ đều là đối tượng của QUYỀN TÁC GIẢ — thuộc Cục Bản quyền tác giả (Bộ Văn hóa, Thể thao và Du lịch), KHÔNG phải Cục SHTT (Bộ KH&CN)!',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Kỹ sư Cục SHTT cười rạng rỡ: "Nghe chữ \'mã nguồn phần mềm\' dễ bị đánh lừa lắm bạn Linh ơi! Nhưng theo luật, code phần mềm, bài hát hay tiểu thuyết đều đăng ký Quyền tác giả ở Cục Bản quyền tác giả (Bộ VHTTDL); còn bên KH&CN tụi mình chỉ cấp bằng cho nhãn hiệu/logo thương mại và sáng chế kỹ thuật thôi!"',
        badgeTitle: 'Bẫy Code Phần Mềm: Bản Quyền ≠ SHTT',
        punchlineTip: 'Bài hát, sách, phim và CẢ mã nguồn phần mềm → Cục Bản quyền tác giả (Bộ VHTTDL)!',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BTP: {
        dialogue:
          'Công chức Tư pháp lắc đầu: "Công chứng bên em không cấp giấy chứng nhận bản quyền bài hát hay phần mềm được đâu em, phải gửi ra Cục Bản quyền tác giả (Bộ VHTTDL) mới có giá trị pháp lý toàn quốc!"',
        badgeTitle: 'Đi Công Chứng Bài Hát',
        punchlineTip: 'Đăng ký bản quyền tác giả nộp Cục Bản quyền tác giả — Bộ VHTTDL.',
        npcMood: 'confused',
        effectType: 'stamp-reject',
      },
    },
    tags: ['bản quyền tác giả', 'bài hát', 'mã nguồn phần mềm', 'Cục Bản quyền'],
  },
  {
    id: 200,
    code: 'HS-200',
    chapter: 7,
    title: 'Xin phép tổ chức đêm nhạc liveshow và treo băng rôn quảng cáo',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Minh Quân',
      age: 32,
      job: 'Đạo diễn sự kiện âm nhạc',
      avatar: '🎤',
      hometown: 'Phường Sài Gòn, TP.HCM',
      currentResidence: 'Phường Sài Gòn, TP.HCM',
      incidentLocation: 'Nhà hát và các tuyến phố tại TP.HCM',
    },
    situation:
      '"Công ty giải trí của mình dự định tổ chức một đêm nhạc liveshow bán vé có 5 ca sĩ nổi tiếng biểu diễn tại nhà hát thành phố, kèm theo kế hoạch treo 40 băng rôn quảng cáo chương trình dọc các tuyến đường xung quanh. Bên mình phải nộp hồ sơ xin chấp thuận tổ chức biểu diễn và thông báo sản phẩm quảng cáo ngoài trời ở cơ quan nào?"',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Văn hóa, Thể thao và Du lịch (tại Hà Nội & TP.HCM là Sở Văn hóa và Thể thao) nơi tổ chức đêm nhạc và treo băng rôn',
      escalationPath: [
        'Nộp hồ sơ đề nghị chấp thuận tổ chức biểu diễn nghệ thuật (kèm kịch bản, danh mục bài hát) trước ngày biểu diễn ít nhất 07 ngày làm việc',
        'Nộp hồ sơ thông báo sản phẩm quảng cáo trên băng rôn ngoài trời trước ít nhất 15 ngày trước khi thực hiện quảng cáo',
        'Thực hiện đúng danh mục tác phẩm được duyệt, nghĩa vụ bản quyền âm nhạc và tháo dỡ băng rôn đúng hạn',
      ],
      documents: [
        'Văn bản đề nghị tổ chức biểu diễn nghệ thuật & kịch bản, danh mục tác phẩm, danh sách nghệ sĩ',
        'Văn bản thông báo sản phẩm quảng cáo (kèm ma-két băng rôn, vị trí và thời gian treo)',
        'Giấy chứng nhận đăng ký doanh nghiệp tổ chức sự kiện',
      ],
      explanation:
        'Tổ chức biểu diễn nghệ thuật (liveshow, đêm nhạc, cuộc thi sắc đẹp) và tiếp nhận hồ sơ thông báo sản phẩm quảng cáo ngoài trời (băng rôn, bảng quảng cáo) là chức năng quản lý nhà nước chuyên ngành của Bộ Văn hóa, Thể thao và Du lịch (Sở VHTTDL / Sở VH&TT địa phương).',
    },
    tags: ['liveshow', 'biểu diễn nghệ thuật', 'băng rôn quảng cáo', 'Sở VHTTDL'],
  },
  {
    id: 201,
    code: 'HS-201',
    chapter: 7,
    title: 'Xin cấp Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Trần Thanh Tùng',
      age: 38,
      job: 'Chủ cơ sở kinh doanh giải trí',
      avatar: '🎙️',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Sơn Trà, TP. Đà Nẵng',
      incidentLocation: 'Cơ sở kinh doanh tại Phường Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      '"Mình vừa cải tạo xong tòa nhà 4 tầng làm quán karaoke gia đình, đã hoàn tất đăng ký doanh nghiệp, đã được Công an thẩm duyệt nghiệm thu PCCC và cấp Giấy chứng nhận đủ điều kiện về an ninh, trật tự rồi. Giờ bước cuối cùng là xin cấp Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke để chính thức mở cửa đón khách thì nộp cho ngành nào?"',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Văn hóa, Thể thao và Du lịch TP. Đà Nẵng (hoặc cơ quan được UBND cấp tỉnh phân cấp theo NĐ 148/2024/NĐ-CP)',
      escalationPath: [
        'Nộp hồ sơ đề nghị cấp Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke qua Trung tâm Phục vụ hành chính công cấp tỉnh hoặc trực tuyến',
        'Đoàn thẩm định thực tế địa điểm kiểm tra diện tích phòng hát (>=20m2 không kể công trình phụ), cửa kính không màu, không đặt chốt khóa bên trong, tiêu chuẩn âm thanh/ánh sáng',
        'Nhận Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke và niêm yết công khai tại cơ sở',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke',
        'Bản sao có chứng thực Giấy chứng nhận đủ điều kiện về ANTT (đã được Công an cấp)',
        'Giấy chứng nhận đăng ký doanh nghiệp/hộ kinh doanh',
      ],
      explanation:
        'Dù quán karaoke cần giấy PCCC và ANTT từ Công an làm điều kiện đầu vào, nhưng cơ quan thẩm định điều kiện hoạt động văn hóa và ký cấp "Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke/vũ trường" là ngành Văn hóa, Thể thao và Du lịch (Sở VHTTDL).',
    },
    tags: ['karaoke', 'giấy phép kinh doanh có điều kiện', 'Sở VHTTDL'],
  },
  {
    id: 202,
    code: 'HS-202',
    chapter: 7,
    title: 'Công ty du lịch bỏ rơi đoàn khách và khách sạn chặt chém giá phòng',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Đoàn Thị Thu Hà',
      age: 43,
      job: 'Kế toán trưởng',
      avatar: '🏖️',
      hometown: 'Phường Đống Đa, TP. Hà Nội',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
      incidentLocation: 'Khu du lịch biển tại Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      '"Nhóm gia đình 16 người nhà chị mua tour trọn gói đi Nha Trang nhưng đến nơi công ty du lịch tắt máy bỏ rơi không bố trí xe lẫn hướng dẫn viên. Cả đoàn tự đi tìm khách sạn 3 sao thì bị lễ tân đòi giá gấp 3 lần bảng giá niêm yết ngoài sảnh. Chị phải gọi đường dây nóng phản ánh tới Sở/Bộ nào?"',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đường dây nóng Sở Du lịch (tại các tỉnh/TP trọng điểm du lịch có Sở Du lịch riêng theo NĐ 150/2025) hoặc Sở VHTTDL tỉnh nơi xảy ra sự việc',
      escalationPath: [
        'Thu thập hợp đồng du lịch, biên lai chuyển khoản cho công ty lữ hành và ảnh chụp bảng niêm yết giá phòng khách sạn so với hóa đơn đòi thu',
        'Gọi đường dây nóng hỗ trợ du khách của Sở Du lịch / Sở VHTTDL địa phương (tỉnh trọng điểm du lịch được lập Sở Du lịch riêng theo NĐ 150/2025/NĐ-CP)',
        'Thanh tra du lịch kiểm tra giấy phép lữ hành, xử phạt khách sạn vi phạm niêm yết giá và chuyển cơ quan Công an nếu công ty du lịch có dấu hiệu lừa đảo chiếm đoạt tài sản bỏ trốn',
      ],
      documents: [
        'Hợp đồng tour du lịch, chương trình tour và chứng từ thanh toán',
        'Ảnh chụp bảng giá niêm yết của cơ sở lưu trú và hóa đơn/tin nhắn báo giá chặt chém',
        'Thông tin tên công ty lữ hành, mã số thuế, thông tin khách sạn',
      ],
      explanation:
        'Quản lý kinh doanh dịch vụ lữ hành, hướng dẫn viên du lịch và cơ sở lưu trú du lịch (khách sạn, resort) thuộc ngành Bộ Văn hóa, Thể thao và Du lịch. Lưu ý đặc thù địa phương theo NĐ 150/2025/NĐ-CP: các tỉnh trọng điểm du lịch có Sở Du lịch riêng, tỉnh khác gộp vào Sở VHTTDL.',
      lawNote2025:
        'NĐ 150/2025/NĐ-CP quy định Sở Du lịch là sở đặc thù: chỉ tỉnh có di sản UNESCO hoặc ngành du lịch chiếm >=10% GRDP mới lập Sở Du lịch riêng; tỉnh khác do Sở VHTTDL thực hiện.',
    },
    customWrongReactions: {
      BCT: {
        dialogue:
          'Kiểm soát viên QLTT góp ý: "Khách sạn chặt chém giá phòng với công ty lữ hành bỏ rơi khách giữa tour là quản lý chuyên ngành của Sở Du lịch / Sở VHTTDL (Bộ VHTTDL) chị Hà ạ! Gọi đường dây nóng hỗ trợ du khách của họ là có thanh tra du lịch xuống ngay!"',
        badgeTitle: 'Gọi Quản Lý Chợ Giải Cứu Tour',
        punchlineTip: 'Công ty du lịch lữ hành & khách sạn chặt chém → Sở Du lịch / Sở VHTTDL (Bộ VHTTDL).',
        npcMood: 'awkward',
        effectType: 'megaphone',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an hướng dẫn: "Nếu công ty du lịch biến mất ôm trọn tiền có dấu hiệu lừa đảo chiếm đoạt tài sản thì trình báo Công an hình sự, nhưng xử lý nhanh đoàn khách bị bỏ rơi và thanh tra khách sạn chặt chém giá phòng tại điểm du lịch phải gọi ngay Sở Du lịch / Sở VHTTDL chị nhé!"',
        badgeTitle: 'Báo Công An Kiểm Tra Giá Phòng',
        punchlineTip: 'Quản lý lữ hành & cơ sở lưu trú du lịch thuộc thẩm quyền Bộ VHTTDL.',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
    },
    tags: ['du lịch', 'lữ hành', 'khách sạn chặt chém', 'Sở Du lịch', 'NĐ 150/2025'],
  },
  {
    id: 203,
    code: 'HS-203',
    chapter: 7,
    title: 'Khiếu nại báo điện tử đăng sai sự thật và trang mạng bôi nhọ danh dự',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Lê Hoàng Yến',
      age: 34,
      job: 'Chủ tiệm bánh ngọt thủ công',
      avatar: '📰',
      hometown: 'Phường Bến Nghé, TP.HCM',
      currentResidence: 'Phường Bến Nghé, TP.HCM',
    },
    situation:
      '"Một trang báo mạng chưa hề liên hệ xác minh đã giật tít vu khống tiệm bánh của em dùng nguyên liệu hết hạn, kéo theo hàng loạt trang tin điện tử và kênh TikTok cắt ghép bôi nhọ danh dự khiến doanh thu tụt dốc không phanh. Em đã gửi văn bản yêu cầu đính chính nhưng họ phớt lờ. Sau năm 2025, cơ quan quản lý báo chí và thông tin điện tử nằm ở Bộ nào?"',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Báo chí / Cục Phát thanh, truyền hình và Thông tin điện tử (Bộ VHTTDL) hoặc Sở VHTTDL (Sở VH&TT) tại địa phương',
      escalationPath: [
        'Lập vi bằng (qua Thừa phát lại) ghi nhận nguyên trạng bài báo sai sự thật và các bài đăng/video bôi nhọ trên trang tin điện tử, mạng xã hội',
        'Gửi đơn khiếu nại tới cơ quan chủ quản báo chí đồng thời gửi Cục Báo chí (với báo chí) và Cục PTTH&TTĐT / Sở VHTTDL (với trang thông tin điện tử, tài khoản MXH)',
        'Yêu cầu cơ quan quản lý buộc gỡ bỏ, cải chính xin lỗi công khai và xử phạt hành chính; có thể khởi kiện dân sự tại TAND nếu đòi bồi thường thiệt hại doanh thu',
      ],
      documents: [
        'Đơn khiếu nại, phản ánh thông tin sai sự thật',
        'Vi bằng hoặc ảnh chụp màn hình đường link, thời gian đăng tải bài báo/kênh MXH',
        'Tài liệu chứng minh sự thật (hóa đơn nguyên liệu, kết quả kiểm nghiệm ATTP hợp lệ)',
        'Bản sao văn bản đã gửi tòa soạn yêu cầu cải chính',
      ],
      explanation:
        'Cập nhật cực quan trọng năm 2025: Toàn bộ mảng Báo chí, Xuất bản, Phát thanh — Truyền hình và Thông tin điện tử (quản lý nội dung mạng xã hội, tin giả, trang tin tổng hợp) đã chính thức chuyển từ Bộ TT&TT cũ về Bộ Văn hóa, Thể thao và Du lịch!',
      lawNote2025:
        'NĐ 43/2025/NĐ-CP: Cục Báo chí và Cục Phát thanh, truyền hình và Thông tin điện tử trực thuộc Bộ Văn hóa, Thể thao và Du lịch từ 01/03/2025.',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Chuyên viên Sở KH&CN xua tay: "Chị Yến ơi, nhắc lại bí kíp 2025 nhé: Bộ KH&CN tụi em chỉ nhận mảng Viễn thông, Bưu chính, Internet (hạ tầng) từ Bộ TT&TT cũ thôi! Còn Cục Báo chí với Cục Phát thanh Truyền hình & Thông tin điện tử xử lý tin giả/bôi nhọ trên mạng đã sang Bộ VHTTDL rồi!"',
        badgeTitle: 'Bẫy Chẻ Nhánh Báo Chí vs Viễn Thông',
        punchlineTip: 'Hạ tầng mạng/SIM/tên miền → Bộ KH&CN; Nội dung báo chí/MXH/xuất bản → Bộ VHTTDL!',
        npcMood: 'facepalm',
        effectType: 'stamp-reject',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an giải thích: "Nếu người đăng tin giả có hành vi vu khống cấu thành tội phạm hình sự hoặc tống tiền thì Công an thụ lý điều tra; còn khiếu nại tòa soạn báo chí đăng sai sự thật buộc cải chính và xử lý trang tin điện tử là thẩm quyền quản lý trực tiếp của Cục Báo chí / Cục PTTH&TTĐT (Bộ VHTTDL) chị nhé!"',
        badgeTitle: 'Báo Công An Bắt Tòa Soạn Cải Chính',
        punchlineTip: 'Khiếu nại báo chí & nội dung trang tin điện tử/MXH → Bộ VHTTDL (từ 2025).',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
      TAND: {
        dialogue:
          'Thư ký Tòa án nhắc nhẹ: "Chị muốn kiện đòi bồi thường tiền thiệt hại dân sự thì Tòa nhận đơn, nhưng muốn xử phạt hành chính và buộc báo chí/trang tin gỡ bài cải chính nhanh theo Luật Báo chí thì nộp trước tới Cục Báo chí / Cục PTTH&TTĐT (Bộ VHTTDL) chị ạ!"',
        badgeTitle: 'Kiện Thẳng Ra Tòa Quên Cục Báo Chí',
        punchlineTip: 'Quản lý báo chí & xử lý thông tin sai lệch trên trang tin/MXH thuộc Bộ VHTTDL.',
        npcMood: 'sweat',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['báo chí', 'tin giả', 'bôi nhọ', 'Cục Báo chí', 'PTTH&TTĐT', '2025'],
  },
  {
    id: 204,
    code: 'HS-204',
    chapter: 7,
    title: 'Xin cấp giấy phép xuất bản sách và tài liệu không kinh doanh',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Trí Dũng',
      age: 62,
      job: 'Nhà nghiên cứu văn hóa địa phương',
      avatar: '📚',
      hometown: 'Phường Thuận Hóa, TP. Huế',
      currentResidence: 'Phường Thuận Hóa, TP. Huế',
    },
    situation:
      '"Bác vừa hoàn thành bản thảo cuốn sách ảnh 250 trang ghi chép về ẩm thực và kiến trúc cổ xứ Huế, dự định tự bỏ kinh phí in 500 bản làm tài liệu không kinh doanh để tặng các thư viện và bạn bè (không bán). Trước kia mảng xuất bản thuộc Bộ TT&TT, giờ năm 2025 bác xin giấy phép xuất bản ở cơ quan thuộc Bộ nào?"',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Sở Văn hóa, Thể thao và Du lịch TP. Huế (với tài liệu không kinh doanh cấp địa phương) hoặc Cục Xuất bản, In và Phát hành (Bộ VHTTDL)',
      escalationPath: [
        'Chuẩn bị đơn đề nghị cấp Giấy phép xuất bản tài liệu không kinh doanh kèm 02 bản thảo hoàn chỉnh',
        'Nộp hồ sơ tại Sở VHTTDL (hoặc Cục Xuất bản, In và Phát hành nếu thuộc thẩm quyền Trung ương / liên kết qua một Nhà xuất bản hợp pháp nếu muốn in bán)',
        'Nhận giấy phép xuất bản, tiến hành in tại cơ sở in hợp pháp và nộp lưu chiểu đầy đủ trước khi phát hành',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy phép xuất bản tài liệu không kinh doanh',
        '02 bản thảo tài liệu (hoặc bản điện tử kèm thuyết minh nội dung)',
        'Bản sao CCCD của tác giả hoặc văn bản đề nghị của cơ quan, tổ chức',
      ],
      explanation:
        'Từ ngày 01/03/2025, Cục Xuất bản, In và Phát hành cùng chức năng cấp giấy phép xuất bản sách, tài liệu không kinh doanh đã chuyển từ Bộ TT&TT cũ sang Bộ Văn hóa, Thể thao và Du lịch.',
      lawNote2025:
        'NĐ 43/2025/NĐ-CP: Mảng Xuất bản, In và Phát hành thuộc Bộ Văn hóa, Thể thao và Du lịch quản lý thống nhất từ 2025.',
    },
    tags: ['xuất bản sách', 'Cục Xuất bản', 'tài liệu không kinh doanh', '2025'],
  },

  // ==================== NHÓM MULTI (LIÊN NGÀNH 2 CƠ QUAN) — 205..210 ====================
  {
    id: 205,
    code: 'HS-205',
    chapter: 7,
    title: 'Cây xăng vừa bơm thiếu đo lường vừa gian lận giá bán lẻ',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Phạm Minh Hải',
      age: 40,
      job: 'Tài xế xe tải giao hàng',
      avatar: '⛽',
      hometown: 'Phường Biên Hòa, tỉnh Đồng Nai',
      currentResidence: 'Phường Biên Hòa, tỉnh Đồng Nai',
      incidentLocation: 'Cửa hàng xăng dầu tư nhân dọc Quốc lộ 1, tỉnh Đồng Nai',
    },
    situation:
      '"Cây xăng tư nhân ở đầu tuyến quốc lộ làm ăn quá gian dối: vừa có dấu hiệu chỉnh cột bơm thiếu gần 15% lượng xăng thực tế (bình xe 60 lít mà bơm 70 lít chưa đầy), lại vừa tự ý bán cao hơn giá điều hành 1.500 đồng/lít và treo biển hết xăng găm hàng chờ tăng giá! Muốn xử lý triệt để cả lỗi đo lường lẫn lỗi gian lận thương mại này cần 2 ngành nào phối hợp?"',
    primaryAgencies: ['BKHCN', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN) VÀ Chi cục Quản lý thị trường (Sở Công Thương tỉnh Đồng Nai)',
      escalationPath: [
        'Ghi lại bằng chứng biên lai, bảng giá niêm yết, dung tích bình chứa và video lúc đổ xăng',
        'Báo đồng thời tới Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN) để mang bình chuẩn kiểm định độ chính xác trụ bơm/chip gian lận đo lường',
        'Báo Chi cục Quản lý thị trường (Sở Công Thương) kiểm tra điều kiện kinh doanh xăng dầu, xử phạt hành vi bán sai giá niêm yết và găm hàng trái phép',
      ],
      documents: [
        'Hóa đơn điện tử từng lần bán hàng / ảnh chụp đồng hồ cột bơm xăng',
        'Ảnh/video bảng giá bán cao hơn giá điều hành và tình trạng đóng trụ găm hàng',
        'Địa chỉ chính xác và tên thương nhân kinh doanh cửa hàng xăng dầu',
      ],
      explanation:
        'Đây là ca liên ngành mẫu mực tại cây xăng: phần "bơm thiếu lít / can thiệp IC cột đo" thuộc chuyên môn đo lường của Bộ KH&CN (Chi cục TCĐLCL); còn phần "bán vượt giá điều hành / găm hàng / vi phạm điều kiện kinh doanh xăng dầu" thuộc thẩm quyền quản lý thị trường của Bộ Công Thương (Chi cục QLTT thuộc Sở Công Thương).',
      lawNote2025:
        'Theo NĐ 40/2025/NĐ-CP, lực lượng QLTT tổ chức thành Chi cục QLTT trực thuộc Sở Công Thương địa phương, phối hợp chặt với Chi cục TCĐLCL (Sở KH&CN) trong kiểm tra xăng dầu.',
    },
    customWrongReactions: {
      BTC: {
        dialogue:
          'Chuyên viên Thuế giải thích: "Nếu cây xăng không xuất hóa đơn điện tử trốn thuế thì bên Tài chính tụi em nhảy vào phạt thuế ngay; nhưng bắt lỗi bơm thiếu lít là Bộ KH&CN, còn bắt lỗi găm hàng bán quá giá là Bộ Công Thương nhé bác!"',
        badgeTitle: 'Bắt Cây Xăng Bơm Thiếu Bằng Cục Thuế',
        punchlineTip: 'Bơm thiếu đo lường → BKHCN; Gian lận giá & găm hàng xăng dầu → BCT.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
      BCA: {
        dialogue:
          'Chiến sĩ Công an lắc đầu: "Khi nào cơ quan chuyên môn phát hiện đường dây buôn lậu xăng giả quy mô lớn có dấu hiệu hình sự thì chuyển Công an; còn kiểm định trụ đo và phạt găm hàng bán sai giá là bộ đôi KH&CN + Công Thương anh Hải ơi!"',
        badgeTitle: 'Chưa Đo Xăng Đã Gọi Hình Sự',
        punchlineTip: 'Bộ đôi xử lý cây xăng gian lận: BKHCN (đo lường) + BCT (QLTT, giá & điều kiện kinh doanh).',
        npcMood: 'sweat',
        effectType: 'whistle-shake',
      },
    },
    tags: ['cây xăng', 'đo lường', 'QLTT', 'liên ngành', 'BKHCN+BCT'],
  },
  {
    id: 206,
    code: 'HS-206',
    chapter: 7,
    title: 'Ban nhạc đăng ký bản quyền album ca khúc và độc quyền logo thương hiệu',
    difficulty: 'multi',
    persona: {
      name: 'Trần Nhật Minh',
      age: 26,
      job: 'Trưởng nhóm ban nhạc indie "Sóng Đêm"',
      avatar: '🎸',
      hometown: 'Phường Hai Bà Trưng, TP. Hà Nội',
      currentResidence: 'Phường Hai Bà Trưng, TP. Hà Nội',
    },
    situation:
      '"Ban nhạc tụi em chuẩn bị phát hành album đầu tay gồm 10 ca khúc tự sáng tác, đồng thời ra mắt bộ sưu tập áo thun, mũ lưỡi trai in logo và tên thương hiệu \'SÓNG ĐÊM\' để bán cho fan. Tụi em muốn bảo hộ trọn vẹn cả bản quyền 10 bài hát lẫn độc quyền thương hiệu/logo in lên quần áo thì phải nộp đơn ở 2 Bộ nào?"',
    primaryAgencies: ['BVHTTDL', 'BKHCN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Bản quyền tác giả (Bộ VHTTDL) cho 10 ca khúc VÀ Cục Sở hữu trí tuệ (Bộ KH&CN) cho nhãn hiệu/logo in áo',
      escalationPath: [
        'Nộp hồ sơ đăng ký Quyền tác giả cho 10 tác phẩm âm nhạc (và thiết kế bìa album) tại Cục Bản quyền tác giả — Bộ VHTTDL',
        'Nộp đơn đăng ký bảo hộ Nhãn hiệu/Logo "SÓNG ĐÊM" cho nhóm sản phẩm quần áo, giải trí (nhóm 25, nhóm 41) tại Cục Sở hữu trí tuệ — Bộ KH&CN',
        'Nhận đồng thời 2 loại văn bằng bảo hộ để chống cả đạo nhạc lẫn nhái áo merchandise',
      ],
      documents: [
        'Hồ sơ Cục Bản quyền: tờ khai, 02 bản ký âm/thu âm 10 ca khúc, giấy cam đoan tác giả',
        'Hồ sơ Cục SHTT: tờ khai đăng ký nhãn hiệu, 05 mẫu logo "SÓNG ĐÊM", danh mục nhóm hàng hóa/dịch vụ',
        'CCCD các thành viên hoặc giấy phép doanh nghiệp quản lý ban nhạc',
      ],
      explanation:
        'Bảo hộ sở hữu trí tuệ tại Việt Nam chia rạch ròi theo 2 nhánh Bộ: quyền tác giả tác phẩm âm nhạc nộp Cục Bản quyền tác giả (Bộ VHTTDL), còn quyền sở hữu công nghiệp cho nhãn hiệu/logo kinh doanh áo thun nộp Cục Sở hữu trí tuệ (Bộ KH&CN).',
    },
    customWrongReactions: {
      BCT: {
        dialogue:
          'Cán bộ Công Thương bật cười: "Bán áo thun thì cần hóa đơn rõ ràng, nhưng khâu cấp giấy khai sinh bản quyền bài hát là của Bộ VHTTDL, còn cấp độc quyền logo thương hiệu là của Bộ KH&CN nha mấy bạn rockstar!"',
        badgeTitle: 'Bán Merch Nhầm Bộ Bảo Hộ',
        punchlineTip: 'Ca khúc → Cục Bản quyền (BVHTTDL); Logo thương hiệu → Cục SHTT (BKHCN).',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BTP: {
        dialogue:
          'Công chức Tư pháp đẩy kính: "Hợp đồng phân chia doanh thu giữa các thành viên ban nhạc có thể công chứng, còn bảo hộ bài hát và logo phải gõ đúng hai cửa Bộ VHTTDL và Bộ KH&CN nhé!"',
        badgeTitle: 'Công Chứng Thay Bản Quyền',
        punchlineTip: 'Phân biệt bộ đôi SHTT: BVHTTDL (bản quyền tác giả) + BKHCN (nhãn hiệu/logo).',
        npcMood: 'confused',
        effectType: 'stamp-reject',
      },
    },
    tags: ['bản quyền ca khúc', 'nhãn hiệu logo', 'liên ngành', 'BVHTTDL+BKHCN'],
  },
  {
    id: 207,
    code: 'HS-207',
    chapter: 7,
    title: 'Tổ chức festival âm nhạc 15.000 khán giả: cấp phép biểu diễn và ANTT/PCCC',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Phương Thảo',
      age: 35,
      job: 'Giám đốc sản xuất lễ hội âm nhạc',
      avatar: '🎆',
      hometown: 'Phường Long Biên, TP. Hà Nội',
      currentResidence: 'Phường Sài Gòn, TP.HCM',
      incidentLocation: 'Công viên ven sông tại TP.HCM',
    },
    situation:
      '"Công ty mình chuẩn bị tổ chức đại nhạc hội ngoài trời quy mô 15.000 khán giả có sân khấu lớn, hệ thống âm thanh ánh sáng công suất cao và bắn pháo hoa tầm thấp kỹ thuật sân khấu. Ngoài việc xin chấp thuận nội dung biểu diễn nghệ thuật, tụi mình bắt buộc phải thẩm duyệt phương án PCCC và bảo đảm an ninh trật tự. Hai cơ quan chủ chốt phải làm việc là Bộ/ngành nào?"',
    primaryAgencies: ['BVHTTDL', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Văn hóa và Thể thao / Sở VHTTDL (cấp phép biểu diễn) VÀ Công an TP.HCM — Phòng Cảnh sát PCCC & CNCH, lực lượng bảo vệ ANTT (Bộ Công an)',
      escalationPath: [
        'Nộp hồ sơ xin chấp thuận tổ chức biểu diễn nghệ thuật (danh mục nghệ sĩ, kịch bản, bản quyền) tới Sở VHTTDL / Sở VH&TT',
        'Xây dựng và gửi phương án bảo đảm an ninh trật tự, phân luồng giao thông và phương án phòng cháy chữa cháy, cứu nạn cứu hộ tới Công an tỉnh/TP (Bộ Công an)',
        'Phối hợp kiểm tra hiện trường sân khấu, lối thoát nạn và bố trí lực lượng trực trước giờ mở cổng',
      ],
      documents: [
        'Hồ sơ đề nghị chấp thuận biểu diễn nghệ thuật (kịch bản, danh sách tiết mục, hợp đồng địa điểm)',
        'Phương án bảo đảm ANTT, kiểm soát đám đông và sơ đồ lối thoát hiểm PCCC',
        'Hợp đồng thuê đơn vị bảo vệ chuyên nghiệp và hồ sơ kỹ thuật an toàn thiết bị hiệu ứng sân khấu',
      ],
      explanation:
        'Sự kiện đại nhạc hội đông người luôn cần bộ đôi song hành: Sở VHTTDL (Bộ VHTTDL) kiểm duyệt và cấp phép biểu diễn nghệ thuật, còn lực lượng Công an (Bộ Công an) phê duyệt phương án PCCC, phân luồng giao thông và bảo vệ an ninh trật tự.',
    },
    tags: ['festival', 'đại nhạc hội', 'PCCC', 'ANTT', 'liên ngành', 'BVHTTDL+BCA'],
  },
  {
    id: 208,
    code: 'HS-208',
    chapter: 7,
    title: 'Mua xe tải cũ hết hạn đăng kiểm đồng thời đổi bằng lái hạng C',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Lê Thanh Sơn',
      age: 39,
      job: 'Tài xế xe tải chở nông sản',
      avatar: '🚚',
      hometown: 'Xã Di Linh, tỉnh Lâm Đồng',
      currentResidence: 'Xã Di Linh, tỉnh Lâm Đồng',
    },
    situation:
      '"Mình vừa mua lại chiếc xe tải 3,5 tấn cũ đã hết hạn đăng kiểm để tự chạy hàng nông sản. Trùng hợp là bằng lái xe hạng C của mình cũng chỉ còn 10 ngày nữa hết hạn phải đổi mới, cộng thêm thủ tục sang tên biển số xe. Sau đợt cải cách 2025, mình phải đi gõ cửa đúng 2 Bộ/ngành nào cho xong hết bộ thủ tục này?"',
    primaryAgencies: ['BXD', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Trung tâm Đăng kiểm xe cơ giới (Cục Đăng kiểm — Bộ Xây dựng) VÀ Phòng CSGT / Công an xã (Bộ Công an) để sang tên xe & đổi GPLX hạng C',
      escalationPath: [
        'Làm thủ tục sang tên xe tải tại Công an cấp xã/Phòng CSGT và nộp hồ sơ đổi GPLX hạng C trực tuyến (Cổng DVCQG — Bộ Công an) kèm giấy khám sức khỏe điện tử',
        'Đưa xe tải tới Trung tâm Đăng kiểm xe cơ giới (thuộc hệ thống Bộ Xây dựng) để kiểm định an toàn kỹ thuật, phanh, khí thải và dán tem đăng kiểm mới',
        'Hoàn tất cả bằng lái hợp lệ trên VNeID, đăng ký xe chính chủ và tem đăng kiểm trước khi lăn bánh',
      ],
      documents: [
        'Hồ sơ sang tên & đổi GPLX (BCA): CCCD, GPLX hạng C cũ, giấy khám sức khỏe lái xe, hợp đồng mua bán xe công chứng, chứng nhận thu hồi biển số',
        'Hồ sơ đăng kiểm (BXD): Giấy đăng ký xe mới (hoặc giấy hẹn hợp lệ), bảo hiểm TNDS bắt buộc, thông tin thiết bị giám sát hành trình',
      ],
      explanation:
        'Đây là "bài kiểm tra vàng" sau cải cách 2025: Trước năm 2025 cả đăng kiểm lẫn đổi bằng lái đều nằm ở Bộ GTVT cũ. Từ 01/03/2025 đã tách rạch ròi: Đăng kiểm xe (và phù hiệu xe tải) về Bộ Xây dựng; còn Đổi bằng lái hạng C và Đăng ký sang tên xe thuộc Bộ Công an!',
      lawNote2025:
        'Cải cách 2025: Bộ GTVT cũ hợp nhất vào Bộ Xây dựng (giữ Đăng kiểm, vận tải), còn GPLX chuyển sang Bộ Công an (NĐ 02/2025/NĐ-CP).',
    },
    customWrongReactions: {
      BCT: {
        dialogue:
          'Cán bộ Công Thương xua tay: "Anh Sơn chạy chở nông sản bán tự do chứ thủ tục đăng kiểm xe tải là của Bộ Xây dựng, còn đổi bằng lái hạng C với sang tên xe là của Bộ Công an nha anh!"',
        badgeTitle: 'Mang Xe Tải Vào Sở Công Thương',
        punchlineTip: 'Từ 2025: Đăng kiểm xe tải → BXD; Đổi GPLX & sang tên xe → BCA.',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BTC: {
        dialogue:
          'Chuyên viên Thuế nhắc nhẹ: "Anh chỉ ghé đóng lệ phí trước bạ xe tải bên thuế là xong, còn 2 cơ quan chính giải quyết đăng kiểm xe và đổi bằng lái hạng C là Bộ Xây dựng + Bộ Công an nhé!"',
        badgeTitle: 'Đóng Thuế Xong Quên Đổi Bằng',
        punchlineTip: 'Đăng kiểm xe cơ giới (BXD) + Đổi GPLX & đăng ký xe (BCA).',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
    },
    tags: ['đăng kiểm', 'đổi GPLX', 'sang tên xe', 'NĐ 02/2025', 'liên ngành', 'BXD+BCA'],
  },
  {
    id: 209,
    code: 'HS-209',
    chapter: 7,
    title: 'Đường dây dùng SIM rác mạo danh ngân hàng phát tán link lừa đảo OTP',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Thu Trang',
      age: 31,
      job: 'Chuyên viên chăm sóc khách hàng doanh nghiệp',
      avatar: '🚨',
      hometown: 'Phường Hải An, TP. Hải Phòng',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      '"Khách hàng bên em phản ánh hàng loạt tin nhắn từ đầu số lạ và SIM rác giả mạo tên thương hiệu công ty, chèn đường link độc hại lừa người dùng nhập mã OTP ngân hàng rồi chiếm đoạt mất hơn 200 triệu đồng. Để vừa chặn thu hồi ngay kho SIM rác/đầu số phát tán viễn thông, vừa điều tra bắt giữ đường dây lừa đảo mạng này thì cần 2 Bộ nào phối hợp?"',
    primaryAgencies: ['BKHCN', 'BCA'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Viễn thông / hệ thống 156–5656 (Bộ KH&CN) VÀ Cục An ninh mạng A05 / Phòng PA05 Công an tỉnh/TP (Bộ Công an)',
      escalationPath: [
        'Báo cáo khẩn danh sách số điện thoại, nội dung tin nhắn rác giả mạo tới Cục Viễn thông / Sở KH&CN (đầu số 156/5656) để yêu cầu các nhà mạng khóa thuê bao phát tán và kiểm tra xử phạt SIM không chính chủ',
        'Hướng dẫn nạn nhân và doanh nghiệp gửi đơn tố giác tội phạm kèm sao kê giao dịch, đường link lừa đảo tới Phòng PA05 / Cục A05 (Bộ Công an) để điều tra hành vi lừa đảo chiếm đoạt tài sản và tấn công mạng',
        'Phối hợp chặn tên miền/link giả mạo và truy vết dòng tiền chiếm đoạt',
      ],
      documents: [
        'Ảnh chụp tin nhắn lừa đảo, danh sách số điện thoại/đầu số phát tán và đường link độc hại',
        'Sao kê tài khoản ngân hàng bị trừ tiền của nạn nhân',
        'Đơn trình báo của doanh nghiệp bị mạo danh thương hiệu và người bị hại',
      ],
      explanation:
        'Sau cải cách 2025: Quản lý hạ tầng viễn thông, xử lý SIM rác và chặn đầu số spam thuộc Bộ KH&CN (Cục Viễn thông); còn điều tra tội phạm lừa đảo công nghệ cao, đánh cắp dữ liệu và an toàn thông tin mạng thuộc Bộ Công an (A05/PA05).',
      lawNote2025:
        'Phân công rõ từ 01/03/2025: Cục Viễn thông về Bộ KH&CN; An toàn thông tin mạng và tội phạm công nghệ cao quy về Bộ Công an.',
    },
    tags: ['SIM rác', 'lừa đảo OTP', 'A05', 'Cục Viễn thông', 'liên ngành', 'BKHCN+BCA'],
  },
  {
    id: 210,
    code: 'HS-210',
    chapter: 7,
    title: 'Tour du lịch "0 đồng" ép khách mua hàng giả không niêm yết giá',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Vũ Thị Hạnh',
      age: 56,
      job: 'Nội trợ đi du lịch cùng hội đồng niên',
      avatar: '🛍️',
      hometown: 'Phường Nam Định, tỉnh Ninh Bình',
      currentResidence: 'Phường Nam Định, tỉnh Ninh Bình',
      incidentLocation: 'Điểm mua sắm khép kín tại Phường Hạ Long, tỉnh Quảng Ninh',
    },
    situation:
      '"Nhóm các bác mua tour du lịch giá siêu rẻ đi Hạ Long, ai ngờ hướng dẫn viên bỏ luôn điểm tham quan trong lịch trình, nhốt cả đoàn vào một cửa hàng kín cửa bán sâm và đệm cao su nhái thương hiệu nước ngoài, không hề niêm yết giá và thái độ hù dọa ai không mua thì tự bắt xe về. Cần báo 2 cơ quan nào để vừa chấn chỉnh công ty lữ hành vừa dẹp điểm bán hàng giả này?"',
    primaryAgencies: ['BVHTTDL', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Du lịch / Sở VHTTDL tỉnh Quảng Ninh (Bộ VHTTDL) VÀ Chi cục Quản lý thị trường thuộc Sở Công Thương tỉnh Quảng Ninh (Bộ Công Thương)',
      escalationPath: [
        'Ghi lại địa chỉ cửa hàng, nhãn mác sản phẩm nghi giả, tên công ty lữ hành và thẻ hướng dẫn viên (nếu có)',
        'Báo Sở Du lịch / Sở VHTTDL kiểm tra giấy phép lữ hành, thẻ hướng dẫn viên và xử phạt hành vi tự ý cắt xén chương trình tour, ép buộc khách du lịch',
        'Báo Chi cục Quản lý thị trường (Sở Công Thương) kiểm tra đột xuất nguồn gốc hàng hóa, xử phạt bán hàng giả/hàng không rõ xuất xứ và không niêm yết giá',
      ],
      documents: [
        'Chương trình tour, hóa đơn thu tiền tour và thông tin công ty lữ hành',
        'Hóa đơn mua hàng, hình ảnh sản phẩm nghi giả mạo xuất xứ không có tem nhãn phụ tiếng Việt',
        'Địa chỉ cửa hàng và ảnh/video ghi nhận thái độ ép mua hàng',
      ],
      explanation:
        'Chống nạn "tour 0 đồng" luôn đòi hỏi sự phối hợp giữa 2 ngành: Sở Du lịch / Sở VHTTDL (Bộ VHTTDL) xử lý công ty lữ hành và hướng dẫn viên cắt tour ép khách; còn Chi cục Quản lý thị trường (Sở Công Thương — Bộ Công Thương) kiểm tra, tịch thu hàng giả, hàng nhái và phạt lỗi không niêm yết giá.',
      lawNote2025:
        'Quảng Ninh có Sở Du lịch đặc thù theo NĐ 150/2025/NĐ-CP và Chi cục QLTT trực thuộc Sở Công Thương theo NĐ 40/2025/NĐ-CP.',
    },
    tags: ['tour 0 đồng', 'lữ hành', 'hàng giả', 'QLTT', 'liên ngành', 'BVHTTDL+BCT'],
  },
];
