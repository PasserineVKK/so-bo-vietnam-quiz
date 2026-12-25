import type { Scenario } from '../../types/game';

export const CHAPTER_08_SCENARIOS: Scenario[] = [
  // ==================== NHÓM BQP (BỘ QUỐC PHÒNG) — 211..219 ====================
  {
    id: 211,
    code: 'HS-211',
    chapter: 8,
    title: 'Tạm trú ở TP.HCM nhưng nhận giấy gọi khám nghĩa vụ quân sự tại quê',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Văn Đức',
      age: 22,
      job: 'Nhân viên kỹ thuật IT mới ra trường',
      avatar: '🪖',
      hometown: 'Xã Nga Sơn, tỉnh Thanh Hóa',
      currentResidence: 'Phường Thủ Đức, TP.HCM',
    },
    situation:
      '"Em hộ khẩu thường trú ở Thanh Hóa, vào TP.HCM thuê trọ đi làm được 6 tháng và có đăng ký tạm trú. Hôm nay bố em ở quê gọi điện báo xã vừa gửi giấy gọi em về khám sơ tuyển nghĩa vụ quân sự. Em có thể xin khám ngay tại phường nơi em đang tạm trú ở TP.HCM không, hay phải về đâu và cơ quan nào quản lý?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'Ban Chỉ huy Quân sự xã nơi đăng ký THƯỜNG TRÚ (Xã Nga Sơn, tỉnh Thanh Hóa)',
      escalationPath: [
        'Liên hệ ngay với Ban Chỉ huy Quân sự xã nơi thường trú (cơ quan cấp phát lệnh gọi) để xác nhận thời gian, địa điểm khám sơ tuyển/khám sức khỏe NVQS',
        'Sắp xếp trở về nơi thường trú chấp hành lệnh gọi khám đúng lịch (trừ trường hợp đã làm thủ tục di chuyển đăng ký NVQS chính thức trước đó theo quy định)',
        'Tuyệt đối không tự ý bỏ khám hoặc đi khám dịch vụ bên ngoài gửi về vì sẽ bị xử phạt vi phạm hành chính về NVQS',
      ],
      documents: [
        'Giấy gọi khám sức khỏe nghĩa vụ quân sự bản gốc',
        'Thẻ Căn cước / CCCD gắn chip',
        'Giấy chứng nhận đăng ký nghĩa vụ quân sự (nếu có)',
      ],
      explanation:
        'Công dân trong độ tuổi thực hiện nghĩa vụ quân sự (18–25 tuổi, hoặc đến hết 27 tuổi nếu đã được tạm hoãn do học đại học/cao đẳng) được quản lý nguồn và gọi khám tại nơi đăng ký THƯỜNG TRÚ do Ban Chỉ huy Quân sự cấp xã (thuộc hệ thống Bộ Quốc phòng) thực hiện.',
      lawNote2025:
        'Từ 01/07/2025 (mô hình chính quyền 2 cấp, bỏ cấp huyện), Ban CHQS cấp xã/phường trực tiếp tiếp nhận đăng ký, quản lý nguồn và phối hợp Hội đồng NVQS tổ chức tuyển quân theo chỉ đạo của Bộ CHQS tỉnh.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Chiến sĩ Công an phường mỉm cười chào: "Đăng ký tạm trú thì đúng cửa Công an phường tụi em rồi, nhưng giấy gọi khám nghĩa vụ quân sự là việc của mấy anh áo lính bên Ban Chỉ huy Quân sự xã nơi thường trú (Bộ Quốc phòng) bạn Đức ơi!"',
        badgeTitle: 'Nhầm Công An Tạm Trú Thành Quân Sự',
        punchlineTip: 'Nghĩa vụ quân sự thuộc Bộ Quốc phòng và gắn với Ban CHQS xã nơi THƯỜNG TRÚ.',
        npcMood: 'salute',
        effectType: 'whistle-shake',
      },
      BYT: {
        dialogue:
          'Bác sĩ Sở Y tế xua tay: "Khám sức khỏe đi làm thì ra bệnh viện công được, chứ khám nghĩa vụ quân sự phải do Hội đồng khám theo lệnh gọi của Ban CHQS xã nơi thường trú (Bộ Quốc phòng) tổ chức mới hợp lệ em nhé!"',
        badgeTitle: 'Tự Mua Giấy Khám Thay Lệnh Gọi',
        punchlineTip: 'Khám NVQS do ngành Quốc phòng chủ trì theo lệnh gọi tại nơi thường trú.',
        npcMood: 'awkward',
        effectType: 'sweat-drop',
      },
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ đẩy kính: "Em ơi, bên anh tuyển công chức nhà nước thôi, còn lệnh nhập ngũ bảo vệ Tổ quốc là thẩm quyền của Ban CHQS xã và Bộ Quốc phòng nhé!"',
        badgeTitle: 'Nộp Lệnh Nhập Ngũ Cho Sở Nội Vụ',
        punchlineTip: 'Mọi thủ tục khám, hoãn, miễn NVQS đều thuộc hệ thống Bộ Quốc phòng.',
        npcMood: 'laughing',
        effectType: 'stamp-reject',
      },
    },
    tags: ['nghĩa vụ quân sự', 'thường trú', 'Ban CHQS xã', '2025'],
  },
  {
    id: 212,
    code: 'HS-212',
    chapter: 8,
    title: 'Sinh viên đại học chính quy xin tạm hoãn nghĩa vụ quân sự',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Hoàng Gia Huy',
      age: 19,
      job: 'Sinh viên năm nhất Đại học Bách khoa',
      avatar: '🎓',
      hometown: 'Xã Yên Phong, tỉnh Bắc Ninh',
      currentResidence: 'Phường Hai Bà Trưng, TP. Hà Nội',
    },
    situation:
      '"Em vừa đậu đại học hệ chính quy tại Hà Nội và chuẩn bị bước vào mùa tuyển quân. Nhà trường đã cấp cho em Giấy xác nhận đang là sinh viên hệ chính quy khóa 4 năm. Em cần nộp giấy này cho cơ quan nào để được xét tạm hoãn nghĩa vụ quân sự đúng quy định?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'Ban Chỉ huy Quân sự xã nơi THƯỜNG TRÚ (Xã Yên Phong, tỉnh Bắc Ninh)',
      escalationPath: [
        'Xin Giấy xác nhận đang theo học trình độ đại học hệ chính quy (trong một khóa đào tạo) có dấu đỏ của nhà trường',
        'Nộp bản gốc Giấy xác nhận cùng đơn xin tạm hoãn về Ban Chỉ huy Quân sự cấp xã nơi đăng ký thường trú trước kỳ xét duyệt tuyển quân hàng năm',
        'Thực hiện nộp lại giấy xác nhận vào đầu mỗi năm học để Ban CHQS xã cập nhật danh sách tạm hoãn hợp lệ',
      ],
      documents: [
        'Giấy xác nhận sinh viên đang theo học hệ đại học/cao đẳng chính quy do nhà trường cấp',
        'Đơn xin tạm hoãn gọi nhập ngũ (theo hướng dẫn địa phương)',
        'Bản sao CCCD và Giấy chứng nhận đăng ký NVQS',
      ],
      explanation:
        'Trường đại học chỉ là nơi cấp "Giấy xác nhận đang học", còn cơ quan có thẩm quyền tiếp nhận hồ sơ và trình xét duyệt tạm hoãn nghĩa vụ quân sự là Ban Chỉ huy Quân sự cấp xã nơi sinh viên đăng ký thường trú (thuộc hệ thống Bộ Quốc phòng).',
      lawNote2025:
        'Lưu ý: Sinh viên học liên thông hoặc chuyển sang ngành thứ hai không còn thuộc diện tạm hoãn; nộp hồ sơ trực tiếp về Ban CHQS cấp xã nơi thường trú (mô hình 2 cấp từ 01/07/2025).',
    },
    customWrongReactions: {
      BGDDT: {
        dialogue:
          'Cô chuyên viên Sở Giáo dục cười hiền: "Trường đại học cấp cho em tờ giấy xác nhận đang đi học là hết nhiệm vụ của ngành Giáo dục rồi! Muốn được hoãn nghĩa vụ quân sự, em phải mang tờ giấy đó nộp về Ban Chỉ huy Quân sự xã ở quê (Bộ Quốc phòng) nhé!"',
        badgeTitle: 'Xin Bộ Giáo Dục Ký Hoãn Nhập Ngũ',
        punchlineTip: 'Trường chỉ cấp giấy xác nhận; xét tạm hoãn NVQS thuộc Ban CHQS xã (Bộ Quốc phòng).',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an xã xua tay: "Em cầm giấy xác nhận sinh viên qua phòng Ban Chỉ huy Quân sự xã kế bên nộp nhé, Công an xã tụi anh chỉ quản lý cư trú chứ không xét duyệt danh sách hoãn NVQS!"',
        badgeTitle: 'Đi Nhầm Cửa Kế Bên Tại UBND Xã',
        punchlineTip: 'Hồ sơ tạm hoãn NVQS nộp cho Ban CHQS xã (Bộ Quốc phòng), không phải Công an xã.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['tạm hoãn NVQS', 'sinh viên', 'Ban CHQS xã', 'thường trú'],
  },
  {
    id: 213,
    code: 'HS-213',
    chapter: 8,
    title: 'Xin miễn gọi nhập ngũ do anh trai đang tại ngũ và gia cảnh đặc biệt',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Phạm Quốc Bảo',
      age: 20,
      job: 'Thợ sửa xe máy',
      avatar: '🛠️',
      hometown: 'Xã Nam Đàn, tỉnh Nghệ An',
      currentResidence: 'Xã Nam Đàn, tỉnh Nghệ An',
    },
    situation:
      '"Nhà em chỉ có hai anh em trai. Anh trai ruột của em hiện đang là hạ sĩ quan phục vụ tại ngũ trong quân đội, bố đã mất sớm, mình em ở nhà làm trụ cột nuôi mẹ bị tai biến mất sức lao động. Em có thuộc diện xin tạm hoãn hoặc miễn gọi nhập ngũ không, và nộp hồ sơ chứng minh hoàn cảnh gia đình ở đâu?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'Ban Chỉ huy Quân sự xã nơi THƯỜNG TRÚ (Xã Nam Đàn, tỉnh Nghệ An)',
      escalationPath: [
        'Xin giấy xác nhận của đơn vị quân đội nơi anh trai đang tại ngũ và giấy xác nhận mức độ khuyết tật/mất sức lao động của mẹ tại địa phương',
        'Nộp đơn đề nghị tạm hoãn/miễn gọi nhập ngũ kèm giấy tờ chứng minh tới Ban Chỉ huy Quân sự cấp xã nơi thường trú',
        'Hội đồng Nghĩa vụ quân sự thẩm tra thực tế gia cảnh, niêm yết công khai danh sách và ra quyết định tạm hoãn/miễn đúng Luật NVQS',
      ],
      documents: [
        'Đơn đề nghị xét tạm hoãn hoặc miễn gọi nhập ngũ',
        'Giấy xác nhận của đơn vị nơi anh/em ruột đang phục vụ tại ngũ',
        'Giấy xác nhận khuyết tật / biên bản giám định y khoa mất sức lao động của thân nhân (nếu xét diện lao động duy nhất)',
        'Bản sao CCCD và xác nhận thông tin cư trú hộ gia đình',
      ],
      explanation:
        'Công dân có anh, chị hoặc em ruột là hạ sĩ quan, binh sĩ đang phục vụ tại ngũ (hoặc là lao động duy nhất phải trực tiếp nuôi dưỡng thân nhân không còn khả năng lao động) thuộc diện được xem xét tạm hoãn/miễn gọi nhập ngũ theo Luật NVQS. Mọi hồ sơ nộp về Ban CHQS cấp xã nơi thường trú (Bộ Quốc phòng).',
      lawNote2025:
        'Từ 01/07/2025, UBND và Ban CHQS cấp xã tổ chức xét duyệt sơ tuyển, tổng hợp hồ sơ miễn/hoãn NVQS báo cáo Hội đồng NVQS cấp tỉnh theo mô hình 2 cấp.',
    },
    tags: ['miễn NVQS', 'tạm hoãn NVQS', 'gia cảnh', 'Ban CHQS xã'],
  },
  {
    id: 214,
    code: 'HS-214',
    chapter: 8,
    title: 'YouTuber xin cấp phép bay flycam/drone quay thắng cảnh trên cao',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Đinh Tuấn Kiệt',
      age: 27,
      job: 'YouTuber du lịch & nhiếp ảnh gia',
      avatar: '🚁',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Khu vực cầu Rồng và bán đảo Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      '"Kênh YouTube của mình sắp quay series giới thiệu cảnh đẹp Đà Nẵng từ trên cao bằng chiếc flycam nặng 900 gram. Mình biết khu vực gần sân bay và bán đảo có nhiều vùng cấm bay/hạn chế bay nếu cất cánh chui sẽ bị tịch thu máy và phạt nặng. Theo quy định mới năm 2025, mình phải nộp hồ sơ xin giấy phép bay flycam tới cơ quan nào?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cục Tác chiến — Bộ Tổng Tham mưu (Bộ Quốc phòng) (hoặc cơ quan quân sự được phân cấp theo Nghị định 288/2025/NĐ-CP tùy khu vực/độ cao bay)',
      escalationPath: [
        'Tra cứu bản đồ vùng cấm bay, khu vực hạn chế bay tàu bay không người lái do Bộ Quốc phòng công bố',
        'Nộp hồ sơ đề nghị cấp phép bay trực tuyến trên Hệ thống thông tin giải quyết TTHC Bộ Quốc phòng hoặc gửi về Cục Tác chiến — Bộ Tổng Tham mưu (chậm nhất 07 ngày làm việc trước ngày dự kiến bay)',
        'Nhận Giấy phép bay, hiệp đồng thông báo bay với cơ quan quản lý điều hành bay và lực lượng quân sự địa phương trước khi cất cánh',
      ],
      documents: [
        'Đơn đề nghị cấp phép bay tàu bay không người lái theo mẫu',
        'Ảnh chụp, tài liệu kỹ thuật và chứng nhận đăng ký phương tiện bay (flycam/drone)',
        'Bản đồ/tọa độ khu vực bay, độ cao bay, thời gian bay dự kiến',
        'Bản sao CCCD của người điều khiển / giấy phép kinh doanh (nếu là tổ chức)',
      ],
      explanation:
        'Toàn bộ vùng trời hoạt động của tàu bay không người lái (flycam, drone, UAV) đều thuộc quản lý quốc phòng — an ninh vùng trời của Bộ Quốc phòng! Nộp hồ sơ xin cấp phép bay gửi Cục Tác chiến — Bộ Tổng Tham mưu theo Luật Phòng không nhân dân và Nghị định 288/2025/NĐ-CP.',
      lawNote2025:
        'Cập nhật quan trọng: Luật Phòng không nhân dân (hiệu lực 01/07/2025) và Nghị định 288/2025/NĐ-CP quy định chặt chẽ việc đăng ký, cấp phép bay và điều kiện người điều khiển UAV/flycam dưới sự quản lý của Bộ Quốc phòng.',
    },
    customWrongReactions: {
      BVHTTDL: {
        dialogue:
          'Chuyên viên Sở Du lịch xua tay lia lịa: "Biết là anh Kiệt quay cảnh cầu Rồng đẹp lung linh quảng bá du lịch, nhưng bầu trời Đà Nẵng sát sân bay quốc tế là của Cục Tác chiến (Bộ Quốc phòng) duyệt bay theo NĐ 288/2025! Tụi em mà ký liều chắc phòng không bắn rụng mất!"',
        badgeTitle: 'Quay Du Lịch Nhưng Xin Nhầm Bầu Trời',
        punchlineTip: 'Xin phép bay flycam/drone nộp Cục Tác chiến — Bộ Tổng Tham mưu (Bộ Quốc phòng) theo NĐ 288/2025.',
        npcMood: 'shocked',
        effectType: 'megaphone',
      },
      BKHCN: {
        dialogue:
          'Kỹ sư Viễn thông cười trừ: "Flycam đúng là thiết bị công nghệ cao, nhưng Bộ KH&CN tụi mình chỉ lo tiêu chuẩn tần số thôi; còn cho phép cất cánh trên bầu trời ở tọa độ nào là quyền duy nhất của Bộ Quốc phòng (Cục Tác chiến) nhé!"',
        badgeTitle: 'Xin Phép Bay Ở Cục Tần Số',
        punchlineTip: 'Quản lý vùng trời và cấp phép bay UAV/flycam thuộc Bộ Quốc phòng.',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
      BCA: {
        dialogue:
          'Chiến sĩ Công an nhắc nhỏ: "Bác bay chui không phép thì tụi em phối hợp giữ thiết bị lập biên bản, chứ đơn vị thẩm định cấp phép bay flycam hợp pháp là Cục Tác chiến — Bộ Quốc phòng bác nhé!"',
        badgeTitle: 'Chưa Bay Đã Ra Đồn Xin Phép',
        punchlineTip: 'Cấp phép bay flycam/drone theo NĐ 288/2025 là thẩm quyền Bộ Quốc phòng.',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
    },
    tags: ['flycam', 'drone', 'UAV', 'Cục Tác chiến', 'NĐ 288/2025'],
  },
  {
    id: 215,
    code: 'HS-215',
    chapter: 8,
    title: 'Phát hiện hàng xóm tự ý dựng hàng rào lấn chiếm đất quốc phòng',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Lê Quang Vinh',
      age: 54,
      job: 'Tổ trưởng tổ dân phố',
      avatar: '🧱',
      hometown: 'Phường Cam Ranh, tỉnh Khánh Hòa',
      currentResidence: 'Phường Cam Ranh, tỉnh Khánh Hòa',
      incidentLocation: 'Khu vực tiếp giáp mốc giới doanh trại quân đội tại Phường Cam Ranh',
    },
    situation:
      '"Sát khu dân cư bác ở là khu đất quốc phòng đã cắm cọc mốc bê tông của đơn vị quân đội. Mấy hôm nay có một hộ tự ý nhổ cọc mốc, đổ vật liệu xây tường bao lấn sâu vào hơn 50m² đất doanh trại. Bác thay mặt tổ dân phố cần báo ngay cho cơ quan quản lý đất quốc phòng nào để phối hợp ngăn chặn?"',
    primaryAgencies: ['BQP'],
    acceptableAlternate: ['BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đơn vị quân đội trực tiếp quản lý khu đất quốc phòng / Bộ Chỉ huy Quân sự tỉnh Khánh Hòa (đồng thời thông báo UBND phường)',
      escalationPath: [
        'Chụp ảnh hiện trạng việc nhổ mốc giới, đổ vật liệu xây dựng trái phép trên đất quốc phòng',
        'Thông báo ngay tới Chỉ huy đơn vị quản lý đất quốc phòng và Ban CHQS phường / Bộ Chỉ huy Quân sự tỉnh (Bộ Quốc phòng)',
        'Đơn vị quân đội chủ trì phối hợp UBND phường và Sở Nông nghiệp & Môi trường lập biên bản đình chỉ thi công, buộc tháo dỡ trả lại nguyên trạng mốc giới đất quốc phòng',
      ],
      documents: [
        'Đơn phản ánh / thông tin tố giác hành vi lấn chiếm đất quốc phòng',
        'Hình ảnh, vị trí cột mốc giới quân đội bị xâm phạm',
      ],
      explanation:
        'Đất quốc phòng là đất đặc thù phục vụ nhiệm vụ quân sự, quốc phòng do Bộ Quốc phòng (Bộ CHQS tỉnh và các đơn vị quân đội được giao đất) trực tiếp quản lý, bảo vệ mốc giới và phối hợp chính quyền địa phương xử lý hành vi lấn chiếm theo Luật Đất đai 2024.',
    },
    tags: ['đất quốc phòng', 'lấn chiếm mốc giới', 'Bộ CHQS tỉnh'],
  },
  {
    id: 216,
    code: 'HS-216',
    chapter: 8,
    title: 'Xin giấy phép vào khu vực biên giới đất liền cho đoàn khảo sát',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'TS. Vũ Minh Châu',
      age: 44,
      job: 'Nhà nghiên cứu địa chất',
      avatar: '🧭',
      hometown: 'Phường Cầu Giấy, TP. Hà Nội',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Xã biên giới giáp ranh tại tỉnh Cao Bằng',
    },
    situation:
      '"Viện nghiên cứu của tôi sắp tổ chức đoàn khảo sát địa chất dài 5 ngày tại một xã vùng biên giới đất liền tỉnh Cao Bằng, trong đoàn có 2 chuyên gia địa chất người Nhật Bản đi cùng. Chúng tôi cần đăng ký, trình báo lưu trú và làm thủ tục ra vào khu vực biên giới tại lực lượng nào?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đồn Biên phòng quản lý địa bàn xã biên giới (thuộc Bộ đội Biên phòng — Bộ Quốc phòng; riêng giấy phép vào khu vực biên giới cho người nước ngoài còn liên thông với Phòng QLXNC Công an tỉnh)',
      escalationPath: [
        'Xin giấy phép vào khu vực biên giới đất liền theo đúng quy định (đối với thành viên nước ngoài và đoàn nghiên cứu có hoạt động chuyên môn tại vành đai biên giới)',
        'Trình báo trực tiếp tại Đồn Biên phòng phụ trách xã biên giới trước khi tiến hành khảo sát, ghi chép, quay phim tại khu vực biên giới',
        'Tuân thủ nghiêm hướng dẫn của cán bộ Biên phòng về phạm vi hoạt động và thời gian rời khỏi khu vực vành đai biên giới',
      ],
      documents: [
        'Công văn cử đoàn công tác của Viện nghiên cứu và danh sách thành viên',
        'CCCD (công dân Việt Nam), Hộ chiếu + Thị thực + Giấy phép vào khu vực biên giới (chuyên gia nước ngoài)',
        'Kế hoạch, bản đồ phạm vi khảo sát địa chất tại xã biên giới',
      ],
      explanation:
        'Bộ đội Biên phòng (Đồn Biên phòng, Bộ đội Biên phòng tỉnh) là lực lượng chuyên trách thuộc Bộ Quốc phòng trực tiếp quản lý, bảo vệ chủ quyền lãnh thổ biên giới quốc gia và kiểm soát người, phương tiện ra vào khu vực biên giới, vành đai biên giới.',
    },
    tags: ['biên giới', 'Đồn Biên phòng', 'Bộ đội Biên phòng', 'vành đai biên giới'],
  },
  {
    id: 217,
    code: 'HS-217',
    chapter: 8,
    title: 'Quân nhân xuất ngũ đăng ký dự bị động viên và nhận chế độ thẻ học nghề',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Tiến Đạt',
      age: 21,
      job: 'Quân nhân vừa hoàn thành NVQS',
      avatar: '🎖️',
      hometown: 'Xã Thạch Thất, TP. Hà Nội',
      currentResidence: 'Xã Thạch Thất, TP. Hà Nội',
    },
    situation:
      '"Em vừa hoàn thành 2 năm nghĩa vụ quân sự ở Lữ đoàn công binh, nay cầm quyết định xuất ngũ và Thẻ học nghề về lại quê nhà. Trong vòng 15 ngày làm việc kể từ ngày về địa phương, em phải đến cơ quan nào để đăng ký vào ngạch quân nhân dự bị động viên và được hướng dẫn sử dụng quyền lợi xuất ngũ?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'Ban Chỉ huy Quân sự xã nơi THƯỜNG TRÚ (Xã Thạch Thất, TP. Hà Nội)',
      escalationPath: [
        'Mang hồ sơ quân nhân xuất ngũ đến Ban Chỉ huy Quân sự xã/phường nơi cư trú trong vòng 15 ngày làm việc để đăng ký ngạch quân nhân dự bị động viên',
        'Nhận sổ đăng ký dự bị động viên và nắm thông báo lịch huấn luyện dự bị hằng năm (nếu có)',
        'Sử dụng Thẻ học nghề (có giá trị 12 tháng kể từ ngày cấp) tại cơ sở giáo dục nghề nghiệp hợp pháp để được miễn/hỗ trợ học phí theo chính sách của Bộ Quốc phòng',
      ],
      documents: [
        'Quyết định xuất ngũ bản gốc',
        'Hồ sơ quân nhân, Lý lịch quân nhân do đơn vị bàn giao',
        'Thẻ học nghề (nếu làm thủ tục tư vấn học nghề) và CCCD',
      ],
      explanation:
        'Công tác đăng ký, quản lý quân nhân dự bị động viên và triển khai chế độ chính sách đối với hạ sĩ quan, binh sĩ xuất ngũ (trợ cấp xuất ngũ, trợ cấp tạo việc làm, thẻ học nghề) thuộc hệ thống Bộ Quốc phòng, trực tiếp ở cơ sở là Ban CHQS cấp xã.',
      lawNote2025:
        'Từ 01/07/2025, sau khi bỏ Ban CHQS cấp huyện, Ban CHQS cấp xã trực tiếp tiếp nhận đăng ký ngạch dự bị động viên cho quân nhân xuất ngũ trở về địa phương.',
    },
    tags: ['xuất ngũ', 'dự bị động viên', 'thẻ học nghề', 'Ban CHQS xã'],
  },
  {
    id: 218,
    code: 'HS-218',
    chapter: 8,
    title: 'Đề nghị tra cứu thông tin và tìm kiếm quy tập hài cốt liệt sĩ',
    difficulty: 'basic',
    persona: {
      name: 'Bà Nguyễn Thị Mùi',
      age: 69,
      job: 'Thân nhân gia đình liệt sĩ',
      avatar: '🕯️',
      hometown: 'Xã Gio Linh, tỉnh Quảng Trị',
      currentResidence: 'Xã Gio Linh, tỉnh Quảng Trị',
    },
    situation:
      '"Anh trai bà hy sinh năm 1972 ở mặt trận miền Trung, gia đình vẫn giữ Giấy báo tử cũ có ghi phiên hiệu đơn vị và tọa độ khu vực mai táng ban đầu. Nay gia đình muốn gửi đơn đề nghị cơ quan chức năng trích lục hồ sơ quân nhân, hỗ trợ tìm kiếm quy tập và xác định danh tính hài cốt liệt sĩ thì gửi tới ngành nào?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'THUONG_TRU',
      firstStop: 'Bộ Chỉ huy Quân sự tỉnh (Ban Chính sách) hoặc Cục Chính sách — Tổng cục Chính trị (Bộ Quốc phòng) / Cổng thông tin điện tử về liệt sĩ, mộ liệt sĩ',
      escalationPath: [
        'Nộp đơn đề nghị trích lục thông tin liệt sĩ kèm bản sao Giấy báo tử tại Ban CHQS xã hoặc Bộ Chỉ huy Quân sự tỉnh (cơ quan thường trực Ban Chỉ đạo 515 cấp tỉnh)',
        'Cơ quan chính sách quân đội tra cứu hồ sơ lưu trữ đơn vị chiến đấu cũ để đối chiếu sơ đồ mộ chí và cung cấp thông tin chính thức cho gia đình',
        'Phối hợp các Đội quy tập hài cốt liệt sĩ (Bộ Quốc phòng) tổ chức khảo sát, quy tập và lấy mẫu giám định ADN xác định danh tính',
      ],
      documents: [
        'Đơn đề nghị trích lục thông tin / tìm kiếm quy tập hài cốt liệt sĩ',
        'Bản sao Giấy báo tử, Bằng Tổ quốc ghi công hoặc thư từ kỷ vật có ghi phiên hiệu đơn vị',
        'Bản sao CCCD của thân nhân liệt sĩ đứng đơn',
      ],
      explanation:
        'Công tác lưu trữ hồ sơ quân nhân hy sinh, giải mã phiên hiệu đơn vị, tổ chức các Đội tìm kiếm quy tập hài cốt liệt sĩ (Ban Chỉ đạo quốc gia 515) do Bộ Quốc phòng giữ vai trò cơ quan thường trực chủ trì (phối hợp với ngành Nội vụ về quản lý nghĩa trang & chế độ ưu đãi người có công).',
    },
    tags: ['hài cốt liệt sĩ', 'tìm kiếm quy tập', 'Ban Chỉ đạo 515', 'Bộ CHQS'],
  },
  {
    id: 219,
    code: 'HS-219',
    chapter: 8,
    title: 'Đăng ký máy bay không người lái (drone) phun thuốc trừ sâu cho vườn sầu riêng',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Y Blôk Niê',
      age: 35,
      job: 'Chủ trang trại sầu riêng',
      avatar: '🌾',
      hometown: 'Xã Krông Pắc, tỉnh Đắk Lắk',
      currentResidence: 'Xã Krông Pắc, tỉnh Đắk Lắk',
      incidentLocation: 'Vườn sầu riêng 15 ha tại Xã Krông Pắc, tỉnh Đắk Lắk',
    },
    situation:
      '"Trang trại sầu riêng nhà mình vừa đầu tư chiếc máy bay không người lái (drone nông nghiệp) tải trọng 40 lít chuyên bay phun thuốc bảo vệ thực vật. Nghe bảo theo Nghị định 288/2025/NĐ-CP mới ban hành thì dù là drone làm nông nghiệp bay tầm thấp vẫn phải đăng ký phương tiện bay và tuân thủ thủ tục cấp phép bay. Mình phải đăng ký và xin phép bay ở ngành nào?"',
    primaryAgencies: ['BQP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Bộ Chỉ huy Quân sự tỉnh Đắk Lắk / Cục Tác chiến — Bộ Tổng Tham mưu (Bộ Quốc phòng) theo phân cấp của Nghị định 288/2025/NĐ-CP',
      escalationPath: [
        'Hoàn thiện giấy tờ nguồn gốc hợp pháp, thông số kỹ thuật của máy bay nông nghiệp không người lái và chứng chỉ/điều kiện người điều khiển theo NĐ 288/2025/NĐ-CP',
        'Nộp hồ sơ đăng ký phương tiện bay và xin phép vùng bay nông nghiệp (được ưu tiên thủ tục rút gọn/thời hạn dài hơn với khu vực canh tác ngoài vùng cấm bay)',
        'Chỉ cất cánh trong phạm vi tọa độ, độ cao được cấp phép và tuân thủ thông báo điều hành bay địa phương',
      ],
      documents: [
        'Tờ khai đăng ký phương tiện bay không người lái và hóa đơn mua máy hợp pháp',
        'Đơn đề nghị cấp phép bay phục vụ sản xuất nông nghiệp (kèm tọa độ thửa vườn)',
        'CCCD và chứng chỉ điều khiển phương tiện bay theo quy định',
      ],
      explanation:
        'Dù là drone phun thuốc trừ sâu dùng trong nông nghiệp, bản chất thiết bị vẫn là tàu bay không người lái (UAV) hoạt động trên không phận! Do đó việc cấp phép bay và quản lý hoạt động bay thuộc thẩm quyền Bộ Quốc phòng theo Luật Phòng không nhân dân và NĐ 288/2025/NĐ-CP (chứ không phải Bộ Nông nghiệp và Môi trường).',
      lawNote2025:
        'NĐ 288/2025/NĐ-CP quản lý đồng bộ mọi phương tiện bay không người lái (kể cả drone nông nghiệp, vận chuyển hàng) dưới đầu mối Bộ Quốc phòng.',
    },
    customWrongReactions: {
      BNNMT: {
        dialogue:
          'Cán bộ Nông nghiệp cười vang: "Thuốc trừ sâu trong bình thì bên Nông nghiệp tụi mình kiểm tra chất lượng, chứ cái máy bay 40 ký bay vù vù trên bầu trời phải sang Bộ Quốc phòng (Bộ CHQS tỉnh / Cục Tác chiến) đăng ký và xin phép bay theo NĐ 288/2025 nhé bác!"',
        badgeTitle: 'Bẫy Drone Nông Nghiệp',
        punchlineTip: 'Mọi loại UAV/drone (kể cả drone phun thuốc nông nghiệp) đều do Bộ Quốc phòng quản lý bay!',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BKHCN: {
        dialogue:
          'Kỹ sư KH&CN lắc đầu: "Đúng là nông nghiệp công nghệ cao 4.0 thật, nhưng cấp phép bay cho máy bay không người lái vẫn phải gõ cửa Bộ Quốc phòng theo NĐ 288/2025/NĐ-CP bạn nhé!"',
        badgeTitle: 'Nhầm Drone Thành Thiết Bị Đo',
        punchlineTip: 'Cấp phép bay UAV/drone nông nghiệp thuộc Bộ Quốc phòng.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['drone nông nghiệp', 'UAV', 'NĐ 288/2025', 'cấp phép bay'],
  },

  // ==================== NHÓM BNG (BỘ NGOẠI GIAO) — 220..227 ====================
  {
    id: 220,
    code: 'HS-220',
    chapter: 8,
    title: 'Chứng nhận lãnh sự bằng đại học và giấy khai sinh để đi du học Đức',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Minh Anh',
      age: 22,
      job: 'Sinh viên vừa tốt nghiệp chuẩn bị du học',
      avatar: '🎓',
      hometown: 'Phường Đống Đa, TP. Hà Nội',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
    },
    situation:
      '"Em vừa nhận được thư mời nhập học thạc sĩ tại Đức. Đại sứ quán Đức yêu cầu Bằng tốt nghiệp Đại học, Bảng điểm và Giấy khai sinh do Việt Nam cấp phải có tem chứng nhận lãnh sự (hợp pháp hóa lãnh sự) của phía Việt Nam trước khi nộp xin visa. Em mang giấy tờ đi dán tem này ở Bộ nào?"',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Lãnh sự (Bộ Ngoại giao — Hà Nội) hoặc Sở Ngoại vụ TP.HCM (tỉnh khác có thể nộp qua Sở Ngoại vụ / Văn phòng UBND tỉnh được ủy quyền)',
      escalationPath: [
        'Kê khai trực tuyến Tờ khai chứng nhận lãnh sự trên Cổng thông tin điện tử về công tác lãnh sự (lanhsuvietnam.gov.vn) và in tờ khai',
        'Mang bản gốc giấy tờ, bản chụp và CCCD đến Cục Lãnh sự (40 Trần Phú, Hà Nội) hoặc Sở Ngoại vụ TP.HCM nộp hồ sơ (có thể gửi qua bưu điện công ích)',
        'Nhận giấy tờ đã dán tem chứng nhận lãnh sự của Bộ Ngoại giao Việt Nam, sau đó mang tới Đại sứ quán Đức hợp pháp hóa bước cuối',
      ],
      documents: [
        'Tờ khai chứng nhận/hợp pháp hóa lãnh sự (mẫu LS/HPH-2012/TK khai online)',
        'Bản chính + 01 bản chụp Bằng đại học, Bảng điểm, Giấy khai sinh cần chứng nhận',
        'Bản chính CCCD/Hộ chiếu (nếu nộp trực tiếp)',
      ],
      explanation:
        'Việc dán tem Chứng nhận lãnh sự cho giấy tờ Việt Nam mang ra nước ngoài sử dụng (để đi du học, xuất khẩu lao động, định cư, kết hôn) thuộc thẩm quyền duy nhất của Bộ Ngoại giao (Cục Lãnh sự Hà Nội và Sở Ngoại vụ TP.HCM).',
      lawNote2025:
        'Theo NĐ 150/2025/NĐ-CP, ngoài 2 đầu mối chính (Cục Lãnh sự HN & Sở Ngoại vụ TP.HCM), người dân ở tỉnh có thể gửi chuyển tiếp qua Sở Ngoại vụ tỉnh hoặc Văn phòng UBND tỉnh (nếu tỉnh không lập Sở Ngoại vụ riêng).',
    },
    customWrongReactions: {
      BTP: {
        dialogue:
          'Công chức Tư pháp đẩy kính: "Bên Tư pháp tụi em chỉ cấp bản sao hộ tịch và chứng thực bản dịch thôi em ơi! Còn dán tem Chứng nhận lãnh sự để nước Đức công nhận chữ ký, con dấu Việt Nam thì phải mang lên Cục Lãnh sự (Bộ Ngoại giao) nhé!"',
        badgeTitle: 'Nhầm Công Chứng Với Tem Lãnh Sự',
        punchlineTip: 'Chứng nhận/Hợp pháp hóa lãnh sự giấy tờ đi nước ngoài → Cục Lãnh sự (Bộ Ngoại giao).',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BGDDT: {
        dialogue:
          'Chuyên viên Sở Giáo dục xua tay: "Trường đại học cấp bằng cho em là xong phần Giáo dục, còn đóng dấu tem lãnh sự xác thực con dấu Việt Nam đi ra quốc tế là thẩm quyền của Bộ Ngoại giao em nhé!"',
        badgeTitle: 'Xin Bộ Giáo Dục Dán Tem Ngoại Giao',
        punchlineTip: 'Chứng nhận lãnh sự bằng cấp đi du học thuộc Cục Lãnh sự — Bộ Ngoại giao.',
        npcMood: 'laughing',
        effectType: 'paper-fly',
      },
      BCA: {
        dialogue:
          'Cán bộ Xuất nhập cảnh lắc đầu: "Bên Công an cấp hộ chiếu cho em bay qua Đức thôi, chứ hợp pháp hóa lãnh sự bằng đại học với giấy khai sinh phải sang Cục Lãnh sự — Bộ Ngoại giao!"',
        badgeTitle: 'Nhầm Cục XNC Thành Cục Lãnh Sự',
        punchlineTip: 'Hộ chiếu phổ thông → BCA; Chứng nhận/Hợp pháp hóa lãnh sự → BNG.',
        npcMood: 'confused',
        effectType: 'stamp-reject',
      },
    },
    tags: ['chứng nhận lãnh sự', 'hợp pháp hóa lãnh sự', 'du học', 'Cục Lãnh sự'],
  },
  {
    id: 221,
    code: 'HS-221',
    chapter: 8,
    title: 'Du khách Việt mất hộ chiếu ở Tokyo cần Giấy thông hành hồi hương',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Trần Bảo Ngọc',
      age: 29,
      job: 'Nhân viên marketing',
      avatar: '✈️',
      hometown: 'Phường Bến Thành, TP.HCM',
      currentResidence: 'Phường Bến Thành, TP.HCM',
      incidentLocation: 'Ga tàu điện Shinjuku, Tokyo, Nhật Bản',
    },
    situation:
      '"Em đang đi du lịch tự túc ở Tokyo (Nhật Bản) thì bị mất ba-lô đựng hộ chiếu gốc, chỉ còn 3 ngày nữa là tới chuyến bay về TP.HCM! Em đã ra đồn cảnh sát Nhật khai báo mất đồ lấy giấy xác nhận rồi. Giờ em phải chạy tới cơ quan nào của Việt Nam tại Nhật Bản để xin cấp Giấy thông hành về nước kịp chuyến bay?"',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'NUOC_NGOAI',
      locationRule: 'NUOC_NGOAI',
      firstStop: 'Đại sứ quán Việt Nam tại Nhật Bản (Tokyo) — trực thuộc Bộ Ngoại giao',
      escalationPath: [
        'Trình báo ngay cảnh sát Nhật Bản nơi mất hộ chiếu để lấy Giấy xác nhận trình báo mất tài sản (Police Report)',
        'Liên hệ ngay đường dây nóng bảo hộ công dân và đến trực tiếp Đại sứ quán Việt Nam tại Tokyo nộp đơn trình báo mất hộ chiếu và xin cấp hộ chiếu rút gọn / giấy thông hành hồi hương',
        'Nhận giấy tờ thông hành khẩn cấp sau khi xác minh nhân thân để kịp làm thủ tục xuất cảnh Nhật Bản và nhập cảnh Việt Nam',
      ],
      documents: [
        'Tờ khai đề nghị cấp hộ chiếu theo thủ tục rút gọn (tại ĐSQ)',
        'Giấy xác nhận trình báo mất hộ chiếu của cảnh sát Nhật Bản',
        'Ảnh chụp hộ chiếu cũ / CCCD / VNeID (nếu lưu trên điện thoại) và 02 ảnh thẻ 4x6 nền trắng',
        'Vé máy bay khứ hồi về Việt Nam',
      ],
      explanation:
        'Công dân Việt Nam đi du lịch, công tác bị mất hộ chiếu ở nước ngoài phải liên hệ ngay Cơ quan đại diện ngoại giao Việt Nam (Đại sứ quán / Tổng Lãnh sự quán thuộc Bộ Ngoại giao) tại quốc gia sở tại để được xác minh và cấp giấy tờ thông hành/hộ chiếu rút gọn về nước.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Xuất nhập cảnh gọi từ trong nước: "Em đang ở tận Tokyo rồi không chạy về Cục XNC Việt Nam làm hộ chiếu phổ thông được đâu! Tới gấp Đại sứ quán Việt Nam ở Tokyo (thuộc Bộ Ngoại giao) để xin hộ chiếu rút gọn về nước ngay nhé!"',
        badgeTitle: 'Mất Hộ Chiếu Ở Nhật Lại Gọi Công An Tỉnh',
        punchlineTip: 'Làm hộ chiếu trong nước → BCA; Mất hộ chiếu ở nước ngoài xin giấy hồi hương → ĐSQ/LSQ (Bộ Ngoại giao)!',
        npcMood: 'shocked',
        effectType: 'paper-fly',
      },
      BVHTTDL: {
        dialogue:
          'Chuyên viên Du lịch gãi đầu: "Đi du lịch tự túc mất hộ chiếu ở nước ngoài thì Sở Du lịch không in được hộ chiếu thay thế đâu bạn Ngọc ơi, gọi ngay Đại sứ quán Việt Nam tại Tokyo (Bộ Ngoại giao) nhé!"',
        badgeTitle: 'Hỏi Sở Du Lịch In Hộ Chiếu',
        punchlineTip: 'Bảo hộ công dân và cấp giấy thông hành ở nước ngoài thuộc Bộ Ngoại giao.',
        npcMood: 'sweat',
        effectType: 'sweat-drop',
      },
    },
    tags: ['mất hộ chiếu', 'Tokyo', 'giấy thông hành', 'Đại sứ quán', 'bảo hộ công dân'],
  },
  {
    id: 222,
    code: 'HS-222',
    chapter: 8,
    title: 'Cầu cứu giải cứu người thân bị lừa sang nước ngoài làm "việc nhẹ lương cao"',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Bà Lê Thị Tư',
      age: 55,
      job: 'Nông dân trồng lúa',
      avatar: '🆘',
      hometown: 'Xã Châu Phú, tỉnh An Giang',
      currentResidence: 'Xã Châu Phú, tỉnh An Giang',
      incidentLocation: 'Khu vực biên giới nước ngoài (bị giam lỏng ép làm việc trái phép)',
    },
    situation:
      '"Con trai cô nghe lời dụ dỗ trên mạng sang nước ngoài làm \'việc nhẹ lương cao 25 triệu/tháng\', ai ngờ vừa qua biên giới bị bọn xấu tịch thu hộ chiếu, nhốt trong khu sòng bạc ép gọi điện lừa đảo và đòi gia đình chuyển 150 triệu tiền chuộc mới thả về! Cô hoảng loạn quá, phải gọi tổng đài bảo hộ công dân của Bộ nào để phối hợp giải cứu con cô ở nước ngoài?"',
    primaryAgencies: ['BNG'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'NUOC_NGOAI',
      locationRule: 'NUOC_NGOAI',
      firstStop: 'Tổng đài Bảo hộ công dân (+84 981 84 84 84) — Cục Lãnh sự (Bộ Ngoại giao) và Đại sứ quán Việt Nam tại nước sở tại',
      escalationPath: [
        'Thu thập định vị GPS (nếu nạn nhân gửi được), địa chỉ tòa nhà, ảnh hộ chiếu/CCCD của nạn nhân và số điện thoại/tài khoản kẻ đòi tiền chuộc',
        'Gọi ngay Tổng đài Bảo hộ công dân (+84 981 84 84 84) của Bộ Ngoại giao hoặc đường dây nóng Đại sứ quán VN tại nước sở tại để đề nghị can thiệp với cảnh sát nước bạn giải cứu',
        'Đồng thời trình báo Công an địa phương tại Việt Nam để truy xét kẻ môi giới lừa đảo trong nước và phối hợp tiếp nhận công dân tại cửa khẩu',
      ],
      documents: [
        'Đơn đề nghị bảo hộ công dân, giải cứu người thân ở nước ngoài',
        'Bản sao CCCD/Hộ chiếu, ảnh chân dung rõ mặt của nạn nhân',
        'Tọa độ vị trí, tên khu vực/tòa nhà nơi nạn nhân bị giam giữ và bằng chứng tin nhắn cầu cứu',
      ],
      explanation:
        'Bảo hộ công dân Việt Nam bị lừa đảo, giam giữ trái phép ở nước ngoài là nhiệm vụ trọng tâm của Bộ Ngoại giao (Cục Lãnh sự — Tổng đài Bảo hộ công dân +84 981 84 84 84 và các Đại sứ quán Việt Nam ở nước sở tại) nhằm trực tiếp làm việc ngoại giao với chính quyền và cảnh sát nước bạn để giải cứu, đưa công dân về nước.',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ lo lắng giải thích: "Cô Tư ơi, bên Nội vụ quản lý lao động xuất khẩu hợp pháp có hợp đồng thôi; còn cháu bị lừa nhốt ở nước ngoài đòi tiền chuộc là tình huống giải cứu khẩn cấp, cô gọi ngay Tổng đài Bảo hộ công dân (+84 981 84 84 84) của Bộ Ngoại giao và báo Công an nhé!"',
        badgeTitle: 'Bẫy Việc Nhẹ Lương Cao ≠ XKLĐ Hợp Pháp',
        punchlineTip: 'Giải cứu người Việt bị lừa giam giữ ở nước ngoài → Tổng đài Bảo hộ công dân (Bộ Ngoại giao)!',
        npcMood: 'dramatic',
        effectType: 'siren-flash',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương hoảng hốt: "Đây là vụ buôn người, giam giữ công dân ở nước ngoài rồi cô ơi, liên hệ khẩn Tổng đài Bảo hộ công dân Cục Lãnh sự (Bộ Ngoại giao) ngay lập tức!"',
        badgeTitle: 'Gọi Nhầm Cửa Lúc Cấp Bách',
        punchlineTip: 'Bảo hộ công dân bị lừa ra nước ngoài thuộc Cục Lãnh sự & ĐSQ VN (Bộ Ngoại giao).',
        npcMood: 'shocked',
        effectType: 'siren-flash',
      },
    },
    tags: ['bảo hộ công dân', 'việc nhẹ lương cao', 'giải cứu', 'Tổng đài 981848484', 'Bộ Ngoại giao'],
  },
  {
    id: 223,
    code: 'HS-223',
    chapter: 8,
    title: 'Du học sinh Việt bị tai nạn giao thông nặng ở Paris cần hỗ trợ lãnh sự',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Ông Đặng Văn Hòa',
      age: 58,
      job: 'Giảng viên đại học',
      avatar: '🏥',
      hometown: 'Phường Xuân Hòa, TP.HCM',
      currentResidence: 'Phường Xuân Hòa, TP.HCM',
      incidentLocation: 'Bệnh viện công tại Paris, Cộng hòa Pháp',
    },
    situation:
      '"Con gái tôi đang học đại học tại Paris (Pháp) vừa bị tai nạn giao thông nghiêm trọng phải phẫu thuật cấp cứu, cháu không có người thân nào bên đó. Gia đình ở Việt Nam không biết tiếng Pháp và cần hỗ trợ xác minh tình trạng bệnh viện, thủ tục bảo hiểm, hỗ trợ cấp tốc giấy tờ để bố mẹ bay sang chăm con. Tôi liên hệ đầu mối nhà nước nào?"',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'NUOC_NGOAI',
      locationRule: 'NUOC_NGOAI',
      firstStop: 'Đại sứ quán Việt Nam tại Pháp (Paris) và Cục Lãnh sự — Tổng đài Bảo hộ công dân (Bộ Ngoại giao)',
      escalationPath: [
        'Gọi ngay đường dây nóng bảo hộ công dân của Đại sứ quán Việt Nam tại Pháp và Cục Lãnh sự (Bộ Ngoại giao)',
        'Cán bộ lãnh sự liên hệ bệnh viện tại Paris nắm tình hình sức khỏe, kết nối hội sinh viên/cộng đồng người Việt hỗ trợ phiên dịch và chăm sóc tạm thời',
        'Cơ quan đại diện hỗ trợ công hàm/xác nhận nhân đạo cần thiết giúp gia đình đẩy nhanh thủ tục xin thị thực khẩn sang Pháp chăm sóc con',
      ],
      documents: [
        'Thông tin cá nhân, số hộ chiếu, địa chỉ trường học và tên bệnh viện nơi du học sinh đang cấp cứu tại Pháp',
        'Giấy tờ chứng minh quan hệ cha mẹ — con (giấy khai sinh) và hộ chiếu của phụ huynh',
      ],
      explanation:
        'Hỗ trợ công dân Việt Nam gặp tai nạn nghiêm trọng, thiên tai, bệnh tật nguy kịch hoặc tử vong ở nước ngoài (thăm hỏi lãnh sự, liên hệ bệnh viện, hỗ trợ hậu sự/đưa thi hài về nước) là chức năng bảo hộ công dân của Bộ Ngoại giao thông qua Đại sứ quán/Lãnh sự quán VN tại nước sở tại.',
    },
    tags: ['du học sinh', 'tai nạn ở nước ngoài', 'Paris', 'thăm lãnh sự', 'Bộ Ngoại giao'],
  },
  {
    id: 224,
    code: 'HS-224',
    chapter: 8,
    title: 'Công dân Việt bị cảnh sát nước ngoài tạm giữ vì quá hạn cư trú',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Lan',
      age: 37,
      job: 'Công nhân may',
      avatar: '🛂',
      hometown: 'Xã Đức Thọ, tỉnh Hà Tĩnh',
      currentResidence: 'Xã Đức Thọ, tỉnh Hà Tĩnh',
      incidentLocation: 'Trại tạm giữ người nước ngoài tại Hàn Quốc',
    },
    situation:
      '"Em trai chị đi lao động ở Hàn Quốc nhưng bị quá hạn thị thực nên vừa bị cảnh sát xuất nhập cảnh Hàn Quốc kiểm tra tạm giữ chờ trục xuất. Gia đình lo lắng không liên lạc được, muốn nhờ cơ quan chức năng Việt Nam thực hiện quyền thăm lãnh sự, kiểm tra tình trạng sức khỏe và bảo đảm em được đối xử nhân đạo đúng luật quốc tế."',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'NUOC_NGOAI',
      locationRule: 'NUOC_NGOAI',
      firstStop: 'Đại sứ quán Việt Nam tại Hàn Quốc (Seoul) / Tổng Lãnh sự quán Việt Nam tại Busan và Cục Lãnh sự (Bộ Ngoại giao)',
      escalationPath: [
        'Gửi thông tin nhân thân, số hộ chiếu và nơi nghi ngờ bị tạm giữ tới Đại sứ quán VN tại Hàn Quốc hoặc Cục Lãnh sự (Bộ Ngoại giao)',
        'Cơ quan đại diện ngoại giao VN gửi công hàm yêu cầu phía Hàn Quốc thông báo chính thức và tiến hành thăm lãnh sự theo Công ước Viên về quan hệ lãnh sự',
        'Bảo đảm quyền lợi hợp pháp, phiên dịch, chăm sóc y tế và cấp giấy tờ hồi hương nếu công dân bị mất hộ chiếu trước khi về nước',
      ],
      documents: [
        'Đơn đề nghị hỗ trợ thăm lãnh sự của thân nhân',
        'Bản chụp hộ chiếu, CCCD và thẻ cư trú cũ của người bị tạm giữ',
        'Thông tin liên hệ của thân nhân tại Việt Nam',
      ],
      explanation:
        'Khi công dân Việt Nam bị bắt giữ, tạm giam hoặc trục xuất ở nước ngoài, Đại sứ quán/Lãnh sự quán Việt Nam (Bộ Ngoại giao) có trách nhiệm thực hiện thăm lãnh sự, giám sát việc đối xử nhân đạo và bảo vệ quyền, lợi ích hợp pháp của công dân theo luật pháp nước sở tại và điều ước quốc tế.',
    },
    tags: ['tạm giữ ở nước ngoài', 'thăm lãnh sự', 'Hàn Quốc', 'bảo hộ công dân'],
  },
  {
    id: 225,
    code: 'HS-225',
    chapter: 8,
    title: 'Hợp pháp hóa lãnh sự giấy đăng ký kết hôn cấp tại Mỹ để dùng ở Việt Nam',
    difficulty: 'tricky',
    persona: {
      name: 'Lê Minh Phương',
      age: 31,
      job: 'Dược sĩ',
      avatar: '💍',
      hometown: 'Phường Bình Thạnh, TP.HCM',
      currentResidence: 'Phường Bình Thạnh, TP.HCM',
    },
    situation:
      '"Vợ chồng mình làm thủ tục đăng ký kết hôn tại bang California (Hoa Kỳ) năm ngoái. Nay hai vợ chồng về TP.HCM sinh sống, muốn mang Giấy chứng nhận kết hôn bản tiếng Anh do chính quyền Mỹ cấp đi ghi chú kết hôn vào sổ hộ tịch Việt Nam. Trước khi nộp UBND phường, mình cần mang giấy tờ Mỹ đó đi hợp pháp hóa lãnh sự ở cơ quan nào của Việt Nam?"',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Tổng Lãnh sự quán / Đại sứ quán Việt Nam tại Mỹ HOẶC Sở Ngoại vụ TP.HCM / Cục Lãnh sự Hà Nội (sau khi giấy tờ đã được cơ quan ngoại giao Mỹ chứng nhận)',
      escalationPath: [
        'Xin xác nhận của cơ quan có thẩm quyền phía Hoa Kỳ (Thư ký bang/Bộ Ngoại giao Mỹ hoặc Lãnh sự quán Mỹ tại TP.HCM)',
        'Nộp hồ sơ đề nghị Hợp pháp hóa lãnh sự tại Sở Ngoại vụ TP.HCM (hoặc Cục Lãnh sự HN / cơ quan đại diện VN tại Mỹ)',
        'Dịch thuật công chứng sang tiếng Việt rồi nộp UBND cấp xã để ghi chú kết hôn hợp pháp tại Việt Nam',
      ],
      documents: [
        'Tờ khai hợp pháp hóa lãnh sự (mẫu LS/HPH-2012/TK)',
        'Bản chính Giấy chứng nhận kết hôn nước ngoài đã có chứng nhận của cơ quan ngoại giao nước cấp',
        '01 bản chụp giấy tờ và bản dịch tiếng Việt (nếu nộp kèm)',
        'CCCD/Hộ chiếu người nộp hồ sơ',
      ],
      explanation:
        'Giấy tờ do cơ quan nước ngoài cấp muốn được công nhận và sử dụng hợp pháp tại Việt Nam (trừ trường hợp được miễn theo điều ước quốc tế) bắt buộc phải qua bước Hợp pháp hóa lãnh sự tại cơ quan thuộc Bộ Ngoại giao (ĐSQ/LSQ VN ở nước ngoài hoặc Cục Lãnh sự HN / Sở Ngoại vụ TP.HCM).',
    },
    tags: ['hợp pháp hóa lãnh sự', 'giấy tờ nước ngoài', 'Sở Ngoại vụ TP.HCM'],
  },
  {
    id: 226,
    code: 'HS-226',
    chapter: 8,
    title: 'Nộp hồ sơ chứng nhận lãnh sự tại tỉnh không có Sở Ngoại vụ riêng',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Văn Thắng',
      age: 36,
      job: 'Kỹ sư xây dựng chuẩn bị sang Nhật làm việc',
      avatar: '📑',
      hometown: 'Phường Long Châu, tỉnh Vĩnh Long',
      currentResidence: 'Phường Long Châu, tỉnh Vĩnh Long',
    },
    situation:
      '"Mình sống ở Vĩnh Long, cần chứng nhận lãnh sự bộ hồ sơ bằng cấp và lý lịch tư pháp để đi làm kỹ sư ở Nhật nhưng bận việc không lên TP.HCM ngay được. Mình tìm mãi không thấy Sở Ngoại vụ tỉnh Vĩnh Long đâu — hóa ra theo Nghị định 150/2025/NĐ-CP tỉnh không lập Sở Ngoại vụ riêng thì Văn phòng UBND tỉnh kiêm nhiệm tiếp nhận. Nhưng về quản lý ngành dọc, nghiệp vụ chứng nhận lãnh sự này thuộc Bộ nào?"',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Văn phòng UBND tỉnh Vĩnh Long (đơn vị kiêm nhiệm chức năng ngoại vụ tại Trung tâm Phục vụ hành chính công tỉnh) chuyển tiếp lên Sở Ngoại vụ TP.HCM / Cục Lãnh sự (Bộ Ngoại giao)',
      escalationPath: [
        'Khai tờ khai chứng nhận lãnh sự trực tuyến trên cổng lanhsuvietnam.gov.vn',
        'Nộp hồ sơ tại bộ phận tiếp nhận chức năng ngoại vụ thuộc Văn phòng UBND tỉnh (hoặc gửi trực tiếp qua bưu chính công ích tới Sở Ngoại vụ TP.HCM / Cục Lãnh sự Hà Nội)',
        'Nhận lại bộ hồ sơ đã dán tem chứng nhận lãnh sự của Bộ Ngoại giao',
      ],
      documents: [
        'Tờ khai chứng nhận lãnh sự in từ cổng trực tuyến Bộ Ngoại giao',
        'Bản chính + bản sao giấy tờ cần chứng nhận lãnh sự',
        'Bản sao CCCD và phiếu hẹn trả kết quả qua bưu điện (nếu đăng ký)',
      ],
      explanation:
        'Theo Nghị định 150/2025/NĐ-CP, Sở Ngoại vụ là một trong các sở đặc thù — chỉ các tỉnh đáp ứng tiêu chí biên giới/đối ngoại trọng điểm mới thành lập Sở Ngoại vụ riêng; các tỉnh khác giao Văn phòng UBND tỉnh kiêm nhiệm mảng đối ngoại dưới sự hướng dẫn nghiệp vụ của Bộ Ngoại giao.',
      lawNote2025:
        'NĐ 150/2025/NĐ-CP (hiệu lực 16/06/2025): Tỉnh không lập Sở Ngoại vụ riêng thì Văn phòng UBND tỉnh thực hiện chức năng tham mưu ngoại vụ và đầu mối tiếp nhận hồ sơ chuyển Bộ Ngoại giao.',
    },
    customWrongReactions: {
      BTP: {
        dialogue:
          'Chuyên viên Sở Tư pháp giải thích: "Tỉnh không có Sở Ngoại vụ thì Văn phòng UBND tỉnh kiêm nhiệm thay theo NĐ 150/2025, chứ không chuyển sang Sở Tư pháp đâu anh Thắng — còn cơ quan Bộ chủ quản nghiệp vụ chứng nhận lãnh sự vẫn là Bộ Ngoại giao nhé!"',
        badgeTitle: 'Không Thấy Sở Ngoại Vụ Liền Sang Tư Pháp',
        punchlineTip: 'Tỉnh không có Sở Ngoại vụ → VP UBND tỉnh kiêm nhiệm, ngành dọc vẫn là Bộ Ngoại giao!',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG nhắc khéo: "Đúng là ở tỉnh thì Văn phòng UBND tỉnh kiêm nhiệm tiếp nhận, nhưng cấp Bộ quản lý chuyên ngành chứng nhận lãnh sự là Bộ Ngoại giao, không phải Văn phòng Chính phủ anh nhé!"',
        badgeTitle: 'Nhầm VP UBND Tỉnh Với VP Chính Phủ',
        punchlineTip: 'Nghiệp vụ ngoại vụ & chứng nhận lãnh sự thuộc Bộ Ngoại giao (địa phương không có Sở Ngoại vụ do VP UBND tỉnh kiêm nhiệm).',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
    },
    tags: ['NĐ 150/2025', 'Sở Ngoại vụ đặc thù', 'Văn phòng UBND tỉnh', 'chứng nhận lãnh sự'],
  },
  {
    id: 227,
    code: 'HS-227',
    chapter: 8,
    title: 'Cán bộ công tác nước ngoài xin cấp Hộ chiếu công vụ',
    difficulty: 'basic',
    persona: {
      name: 'Trần Quang Huy',
      age: 40,
      job: 'Chuyên viên cơ quan quản lý nhà nước',
      avatar: '🛂',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Ba Đình, TP. Hà Nội',
    },
    situation:
      '"Tôi vừa có quyết định cử đi dự hội nghị hợp tác song phương tại Thụy Sĩ theo đoàn công tác chính thức của cơ quan nhà nước. Tôi cần làm thủ tục xin cấp Hộ chiếu công vụ (bìa xanh lá đậm) và công hàm xin thị thực. Khác với hộ chiếu phổ thông làm ở Công an, Hộ chiếu công vụ do Bộ nào cấp?"',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Lãnh sự (Bộ Ngoại giao — Hà Nội) hoặc Sở Ngoại vụ TP.HCM (và cơ quan ngoại vụ tỉnh được ủy quyền tiếp nhận)',
      escalationPath: [
        'Cơ quan chủ quản ban hành quyết định cử đi công tác nước ngoài đúng thẩm quyền',
        'Khai tờ khai cấp hộ chiếu ngoại giao/công vụ điện tử và nộp hồ sơ tại Cục Lãnh sự (Bộ Ngoại giao) hoặc Sở Ngoại vụ TP.HCM',
        'Nhận Hộ chiếu công vụ gắn chip điện tử và công hàm hỗ trợ xin thị thực (nếu cần)',
      ],
      documents: [
        'Tờ khai đề nghị cấp hộ chiếu ngoại giao, hộ chiếu công vụ (mẫu điện tử)',
        'Bản chính Quyết định cử đi công tác nước ngoài của cơ quan có thẩm quyền',
        '02 ảnh chân dung 4x6 nền trắng và bản sao CCCD',
      ],
      explanation:
        'Hãy phân biệt rõ 2 loại hộ chiếu: Hộ chiếu phổ thông (bìa tím than) của công dân nói chung do Bộ Công an (Cục QLXNC) cấp; còn Hộ chiếu ngoại giao (bìa nâu đỏ) và Hộ chiếu công vụ (bìa xanh lá đậm) do Bộ Ngoại giao (Cục Lãnh sự / Sở Ngoại vụ TP.HCM) cấp!',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Quản lý xuất nhập cảnh mỉm cười: "Hộ chiếu phổ thông bìa tím than đi du lịch, công tác cá nhân thì tụi em cấp, còn Hộ chiếu công vụ bìa xanh lá và Hộ chiếu ngoại giao là độc quyền của Cục Lãnh sự — Bộ Ngoại giao anh Huy ạ!"',
        badgeTitle: 'Bẫy Phân Biệt Hai Loại Hộ Chiếu',
        punchlineTip: 'Hộ chiếu phổ thông → BCA; Hộ chiếu ngoại giao & Hộ chiếu công vụ → Bộ Ngoại giao.',
        npcMood: 'laughing',
        effectType: 'stamp-reject',
      },
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu: "Đúng là công chức nhà nước đi công tác thật, nhưng cơ quan in và cấp Hộ chiếu công vụ là Cục Lãnh sự thuộc Bộ Ngoại giao anh nhé!"',
        badgeTitle: 'Xin Sở Nội Vụ Cấp Hộ Chiếu',
        punchlineTip: 'Cấp hộ chiếu ngoại giao, hộ chiếu công vụ thuộc Bộ Ngoại giao.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['hộ chiếu công vụ', 'hộ chiếu ngoại giao', 'Cục Lãnh sự', 'Bộ Ngoại giao'],
  },

  // ==================== NHÓM BDTTG (BỘ DÂN TỘC VÀ TÔN GIÁO) — 228..235 ====================
  {
    id: 228,
    code: 'HS-228',
    chapter: 8,
    title: 'Hộ đồng bào dân tộc thiểu số xin hỗ trợ nhà ở, đất ở và nước sạch miền núi',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Giàng A Páo',
      age: 34,
      job: 'Nông dân trồng ngô vùng cao',
      avatar: '🏔️',
      hometown: 'Xã Mộc Châu, tỉnh Sơn La',
      currentResidence: 'Xã Mộc Châu, tỉnh Sơn La',
    },
    situation:
      '"Gia đình em là hộ nghèo người dân tộc Mông ở bản vùng cao, nhà gỗ cũ bị sạt lở hư hỏng nặng, chưa có bồn chứa nước sinh hoạt sạch và muốn vay vốn ưu đãi chuyển đổi sang trồng cây ăn quả theo Chương trình mục tiêu quốc gia phát triển vùng đồng bào dân tộc thiểu số. Sau sắp xếp bộ máy 2025, cơ quan cấp Bộ nào chủ trì chính sách này?"',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'UBND xã nơi thường trú (Xã Mộc Châu, tỉnh Sơn La) -> tổng hợp gửi Sở Dân tộc và Tôn giáo tỉnh Sơn La (ngành dọc Bộ Dân tộc và Tôn giáo)',
      escalationPath: [
        'Đăng ký nhu cầu thụ hưởng chính sách hỗ trợ nhà ở, đất ở, nước sinh hoạt phân tán tại cuộc họp bình xét công khai của bản/thôn',
        'UBND cấp xã thẩm tra đối tượng hộ nghèo DTTS, niêm yết công khai danh sách và trình Sở Dân tộc và Tôn giáo phê duyệt phân bổ nguồn vốn',
        'Nhận kinh phí hỗ trợ và phối hợp Ngân hàng Chính sách xã hội giải ngân khoản vay ưu đãi chuyển đổi nghề',
      ],
      documents: [
        'Đơn đề nghị hỗ trợ nhà ở / nước sinh hoạt phân tán theo mẫu Chương trình MTQG',
        'Giấy chứng nhận hộ nghèo/cận nghèo đồng bào dân tộc thiểu số tại xã',
        'Bản sao CCCD của chủ hộ',
      ],
      explanation:
        'Từ tháng 03/2025, Ủy ban Dân tộc trước đây được nâng cấp và hợp nhất với Ban Tôn giáo Chính phủ để thành lập Bộ hoàn toàn mới: Bộ Dân tộc và Tôn giáo — cơ quan chủ trì Chương trình MTQG phát triển kinh tế – xã hội vùng đồng bào dân tộc thiểu số và miền núi!',
      lawNote2025:
        'Bộ mới năm 2025 (Nghị quyết 176/2025/QH15 & NĐ 41/2025/NĐ-CP): Thành lập Bộ Dân tộc và Tôn giáo (tại các tỉnh miền núi/nhiều DTTS có Sở Dân tộc và Tôn giáo trực thuộc UBND tỉnh).',
    },
    tags: ['dân tộc thiểu số', 'hỗ trợ nhà ở', 'nước sạch', 'Bộ mới 2025', 'BDTTG'],
  },
  {
    id: 229,
    code: 'HS-229',
    chapter: 8,
    title: 'Đề xuất hỗ trợ bảo tồn tiếng nói, chữ viết và lễ hội bản sắc đồng bào DTTS',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Già làng Ama Kông',
      age: 67,
      job: 'Người có uy tín trong cộng đồng người Ê Đê',
      avatar: '🪘',
      hometown: 'Xã Ea Kar, tỉnh Đắk Lắk',
      currentResidence: 'Xã Ea Kar, tỉnh Đắk Lắk',
    },
    situation:
      '"Trong buôn mình bây giờ lớp trẻ ít biết đọc chữ Ê Đê cổ và nhiều nghi lễ truyền thống của bà con dân tộc có nguy cơ mai một. Già làng và bà con muốn gửi đề án xin nguồn lực chính sách dân tộc để mở lớp truyền dạy tiếng nói, chữ viết và khôi phục lễ hội đặc thù của đồng bào DTTS thì liên hệ Sở/Bộ nào chủ trì chính sách dân tộc?"',
    primaryAgencies: ['BDTTG'],
    acceptableAlternate: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Dân tộc và Tôn giáo tỉnh Đắk Lắk (thông qua UBND xã nơi có buôn làng)',
      escalationPath: [
        'Tổ chức họp buôn, thống nhất nhu cầu mở lớp truyền dạy tiếng nói, chữ viết và khôi phục sinh hoạt văn hóa truyền thống gửi UBND xã',
        'UBND xã tổng hợp trình Sở Dân tộc và Tôn giáo tỉnh (đồng thời phối hợp Sở VHTTDL về chuyên môn di sản/lễ hội)',
        'Phê duyệt kinh phí hỗ trợ nghệ nhân, tài liệu song ngữ từ nguồn Chương trình bảo tồn giá trị văn hóa vùng đồng bào DTTS',
      ],
      documents: [
        'Tờ trình/kiến nghị của cộng đồng buôn làng và người có uy tín',
        'Kế hoạch dự kiến mở lớp truyền dạy chữ viết, tiếng nói và danh sách nghệ nhân hướng dẫn',
      ],
      explanation:
        'Bảo tồn và phát huy tiếng nói, chữ viết, bản sắc truyền thống và chính sách đối với đồng bào dân tộc thiểu số là nhiệm vụ nòng cốt của Bộ Dân tộc và Tôn giáo (Sở Dân tộc và Tôn giáo tại tỉnh, phối hợp ngành Văn hóa trong mảng di sản).',
      lawNote2025:
        'Tại các tỉnh Tây Nguyên và miền núi đủ tiêu chí theo NĐ 150/2025/NĐ-CP đều thành lập Sở Dân tộc và Tôn giáo trực thuộc UBND tỉnh.',
    },
    tags: ['bảo tồn ngôn ngữ DTTS', 'lễ hội dân tộc', 'Sở Dân tộc và Tôn giáo'],
  },
  {
    id: 230,
    code: 'HS-230',
    chapter: 8,
    title: 'Đăng ký điểm sinh hoạt tôn giáo tập trung cho cộng đồng tín đồ mới',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Mục sư Nguyễn Văn An',
      age: 46,
      job: 'Đại diện nhóm tín đồ Tin Lành',
      avatar: '🕊️',
      hometown: 'Phường Pleiku, tỉnh Gia Lai',
      currentResidence: 'Phường Pleiku, tỉnh Gia Lai',
      incidentLocation: 'Địa điểm dự kiến sinh hoạt tại Phường Pleiku, tỉnh Gia Lai',
    },
    situation:
      '"Nhóm khoảng 50 tín đồ Tin Lành tại khu dân cư mới của chúng tôi muốn lập một điểm nhóm sinh hoạt tôn giáo tập trung vào sáng Chủ nhật đúng pháp luật. Trước đây mảng quản lý nhà nước về tôn giáo nằm ở Bộ Nội vụ (Ban Tôn giáo Chính phủ), nhưng từ năm 2025 công tác tôn giáo đã chuyển về Bộ nào?"',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND phường nơi đặt địa điểm sinh hoạt (theo hướng dẫn chuyên môn ngành Bộ Dân tộc và Tôn giáo / Sở Dân tộc và Tôn giáo tỉnh)',
      escalationPath: [
        'Chuẩn bị địa điểm sinh hoạt hợp pháp (giấy tờ nhà đất hoặc hợp đồng thuê mượn hợp lệ, bảo đảm an toàn PCCC) và danh sách người đại diện nhóm',
        'Nộp hồ sơ đăng ký sinh hoạt tôn giáo tập trung tại Trung tâm Phục vụ hành chính công cấp xã (UBND phường)',
        'UBND cấp xã xem xét, lấy ý kiến phối hợp chuyên môn (khi cần) và trả văn bản chấp thuận trong thời hạn 20 ngày theo Luật Tín ngưỡng, tôn giáo',
      ],
      documents: [
        'Văn bản đăng ký sinh hoạt tôn giáo tập trung (ghi rõ tên tổ chức tôn giáo, nội dung, thời gian, số lượng người tham gia)',
        'Giấy tờ chứng minh có địa điểm hợp pháp để làm nơi sinh hoạt tôn giáo',
        'Sơ yếu lý lịch của người đại diện nhóm',
        'Văn bản chấp thuận của tổ chức tôn giáo (nếu nhóm trực thuộc tổ chức đã được công nhận)',
      ],
      explanation:
        'Thay đổi siêu lớn của cải cách bộ máy 2025: Toàn bộ Ban Tôn giáo Chính phủ và chức năng quản lý nhà nước về tín ngưỡng, tôn giáo đã chính thức chuyển từ Bộ Nội vụ sang Bộ mới thành lập là Bộ Dân tộc và Tôn giáo!',
      lawNote2025:
        'Từ 01/03/2025 (NĐ 41/2025/NĐ-CP): Bộ Dân tộc và Tôn giáo tiếp nhận nguyên trạng Ban Tôn giáo Chính phủ từ Bộ Nội vụ.',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ mỉm cười cập nhật: "Ôi mục sư nhớ lịch cũ trước năm 2025 rồi! Từ tháng 3/2025, Ban Tôn giáo Chính phủ đã chính thức chuyển từ Bộ Nội vụ sang Bộ Dân tộc và Tôn giáo — bộ hoàn toàn mới đấy ạ! (Chỉ tỉnh nào không lập Sở DT&TG riêng thì Sở Nội vụ mới kiêm nhiệm tiếp nhận thôi!)"',
        badgeTitle: 'Bẫy Luật Cũ: Tôn Giáo Đã Rời Bộ Nội Vụ!',
        punchlineTip: 'Từ 2025: Công tác Tín ngưỡng, Tôn giáo chuyển từ Bộ Nội vụ → Bộ Dân tộc và Tôn giáo!',
        npcMood: 'laughing',
        effectType: 'paper-fly',
      },
      BVHTTDL: {
        dialogue:
          'Chuyên viên Văn hóa giải thích: "Lễ hội văn hóa dân gian hay di tích chùa chiền thì tụi em có phối hợp bảo tồn, còn đăng ký điểm sinh hoạt tôn giáo tập trung là thẩm quyền chuyên ngành của Bộ Dân tộc và Tôn giáo mục sư nhé!"',
        badgeTitle: 'Nhầm Tôn Giáo Sang Văn Hóa',
        punchlineTip: 'Đăng ký sinh hoạt tôn giáo tập trung thuộc quản lý của Bộ Dân tộc và Tôn giáo.',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an phường nhẹ nhàng nói: "Sinh hoạt tôn giáo hợp pháp là quyền tự do tín ngưỡng của công dân, mục sư cứ nộp hồ sơ đăng ký ở UBND phường theo ngành Bộ Dân tộc và Tôn giáo, không phải lên Công an xin phép đâu ạ!"',
        badgeTitle: 'Đi Xin Công An Phép Đọc Kinh',
        punchlineTip: 'Thủ tục đăng ký điểm sinh hoạt tôn giáo thuộc UBND xã & Bộ Dân tộc và Tôn giáo.',
        npcMood: 'sweat',
        effectType: 'whistle-shake',
      },
    },
    tags: ['tôn giáo', 'sinh hoạt tôn giáo tập trung', 'chuyển từ BNV', 'BDTTG', '2025'],
  },
  {
    id: 231,
    code: 'HS-231',
    chapter: 8,
    title: 'Thủ tục thông báo phong phẩm và bổ nhiệm chức sắc tôn giáo',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Thượng tọa Thích Minh Đức',
      age: 52,
      job: 'Đại diện Ban Trị sự Giáo hội cấp tỉnh',
      avatar: '🪷',
      hometown: 'Phường Thuận Hóa, TP. Huế',
      currentResidence: 'Phường Thuận Hóa, TP. Huế',
    },
    situation:
      '"Ban Trị sự Giáo hội Phật giáo tỉnh chuẩn bị thực hiện nghi lễ tấn phong giáo phẩm và bổ nhiệm tân trụ trì cho 3 ngôi chùa trên địa bàn. Theo Luật Tín ngưỡng, tôn giáo, tổ chức tôn giáo phải gửi văn bản đăng ký/thông báo việc phong phẩm, bổ nhiệm chức sắc tôn giáo tới cơ quan chuyên môn thuộc Bộ nào từ năm 2025?"',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Dân tộc và Tôn giáo tỉnh/TP (hoặc Ban Tôn giáo Chính phủ — Bộ Dân tộc và Tôn giáo đối với chức sắc có phạm vi hoạt động nhiều tỉnh)',
      escalationPath: [
        'Tổ chức tôn giáo chuẩn bị hồ sơ thông báo/đăng ký phong phẩm, bổ nhiệm, bầu cử chức sắc, chức việc theo đúng Hiến chương đã đăng ký',
        'Nộp hồ sơ tới Sở Dân tộc và Tôn giáo (chậm nhất 20 ngày trước khi phong phẩm hoặc theo thời hạn thông báo sau bổ nhiệm quy định trong Luật Tín ngưỡng, tôn giáo)',
        'Tiếp nhận kết quả chấp thuận / xác nhận thông báo và công bố quyết định bổ nhiệm trụ trì hợp pháp',
      ],
      documents: [
        'Văn bản đăng ký phong phẩm hoặc thông báo bổ nhiệm chức sắc, chức việc tôn giáo',
        'Danh sách trích ngang, sơ yếu lý lịch, phiếu lý lịch tư pháp (nếu thuộc diện yêu cầu) của người dự kiến phong phẩm',
        'Bản tóm tắt quá trình hoạt động tôn giáo của chức sắc',
      ],
      explanation:
        'Toàn bộ thủ tục hành chính về phong phẩm, bổ nhiệm, bầu cử, suy cử, thuyên chuyển chức sắc và chức việc tôn giáo nay thuộc hệ thống quản lý của Bộ Dân tộc và Tôn giáo (Ban Tôn giáo Chính phủ ở Trung ương và Sở Dân tộc & Tôn giáo ở địa phương).',
      lawNote2025:
        'Từ năm 2025, chức năng quản lý chức sắc, tổ chức tôn giáo đã chuyển trọn từ Bộ Nội vụ sang Bộ Dân tộc và Tôn giáo.',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ chắp tay lịch sự: "Thưa thầy, từ năm 2025 việc phong phẩm, bổ nhiệm trụ trì hay chức sắc tôn giáo đã chuyển sang Bộ Dân tộc và Tôn giáo (Sở Dân tộc và Tôn giáo) tiếp nhận rồi ạ, bên Nội vụ chỉ còn lo công chức, viên chức nhà nước thôi!"',
        badgeTitle: 'Bổ Nhiệm Trụ Trì Nhầm Ngạch Công Chức',
        punchlineTip: 'Phong phẩm, bổ nhiệm chức sắc tôn giáo → Bộ Dân tộc và Tôn giáo (từ 2025).',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BTP: {
        dialogue:
          'Công chức Tư pháp lắc đầu nhẹ: "Hồ sơ bổ nhiệm chức sắc tôn giáo không phải hồ sơ hộ tịch hay công chứng hợp đồng ạ, xin gửi sang Sở Dân tộc và Tôn giáo (Bộ Dân tộc và Tôn giáo)!"',
        badgeTitle: 'Gửi Giáo Phẩm Sang Tư Pháp',
        punchlineTip: 'Thủ tục chức sắc tôn giáo thuộc Bộ Dân tộc và Tôn giáo.',
        npcMood: 'confused',
        effectType: 'paper-fly',
      },
    },
    tags: ['chức sắc tôn giáo', 'phong phẩm', 'bổ nhiệm trụ trì', 'BDTTG', '2025'],
  },
  {
    id: 232,
    code: 'HS-232',
    chapter: 8,
    title: 'Xin tổ chức Đại lễ tôn giáo quy mô liên tỉnh thu hút hàng vạn tín đồ',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Linh mục Giuse Phạm Văn Bình',
      age: 49,
      job: 'Trưởng ban tổ chức Đại lễ hành hương',
      avatar: '⛪',
      hometown: 'Phường Hải Lăng, tỉnh Quảng Trị',
      currentResidence: 'Phường Hải Lăng, tỉnh Quảng Trị',
      incidentLocation: 'Trung tâm hành hương tại tỉnh Quảng Trị',
    },
    situation:
      '"Giáo phận dự kiến tổ chức kỳ Đại lễ hành hương tôn giáo quy mô lớn kéo dài 3 ngày, mời đông đảo tín đồ và chức sắc từ nhiều tỉnh thành trên cả nước về tham dự (ước tính khoảng 30.000 người). Để thông báo/đề nghị chấp thuận tổ chức cuộc lễ tôn giáo ngoài cơ sở tôn giáo quy mô nhiều tỉnh, Ban tổ chức nộp hồ sơ tới cơ quan nào?"',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Ban Tôn giáo Chính phủ (Bộ Dân tộc và Tôn giáo) đối với cuộc lễ có người tham dự đến từ nhiều tỉnh (hoặc UBND cấp tỉnh / Sở Dân tộc và Tôn giáo với quy mô trong một tỉnh)',
      escalationPath: [
        'Lập kế hoạch chi tiết nội dung chương trình Đại lễ, thời gian, địa điểm, dự kiến số lượng người tham dự và phương án y tế/ANTT/vệ sinh môi trường',
        'Nộp văn bản đề nghị chấp thuận tổ chức cuộc lễ tôn giáo ngoài cơ sở tôn giáo chậm nhất 45 ngày (cấp Trung ương) hoặc 25 ngày (cấp tỉnh) trước ngày diễn ra',
        'Sau khi có văn bản chấp thuận của cơ quan quản lý nhà nước về tín ngưỡng, tôn giáo, phối hợp chính quyền địa phương và Công an bảo đảm an toàn cho Đại lễ',
      ],
      documents: [
        'Văn bản đề nghị tổ chức cuộc lễ tôn giáo quy mô lớn ngoài cơ sở tôn giáo',
        'Chương trình chi tiết, danh sách chức sắc chủ trì và quy mô dự kiến',
        'Phương án phối hợp bảo đảm an ninh trật tự, PCCC, y tế và giao thông',
      ],
      explanation:
        'Theo Luật Tín ngưỡng, tôn giáo, việc tổ chức cuộc lễ, giảng đạo ngoài cơ sở tôn giáo quy mô lớn nhiều tỉnh phải gửi văn bản đề nghị chấp thuận tới Ban Tôn giáo Chính phủ — cơ quan nay trực thuộc Bộ Dân tộc và Tôn giáo từ năm 2025.',
      lawNote2025:
        'Ban Tôn giáo Chính phủ là tổ chức thuộc Bộ Dân tộc và Tôn giáo từ 01/03/2025 theo NĐ 41/2025/NĐ-CP.',
    },
    tags: ['đại lễ tôn giáo', 'Ban Tôn giáo Chính phủ', 'BDTTG', '2025'],
  },
  {
    id: 233,
    code: 'HS-233',
    chapter: 8,
    title: 'Thủ tục tôn giáo tại tỉnh đồng bằng không lập Sở Dân tộc & Tôn giáo riêng',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Vũ Minh Tâm',
      age: 57,
      job: 'Trưởng ban hành giáo giáo xứ',
      avatar: '🏛️',
      hometown: 'Phường Phố Hiến, tỉnh Hưng Yên',
      currentResidence: 'Phường Phố Hiến, tỉnh Hưng Yên',
    },
    situation:
      '"Giáo xứ ở Hưng Yên muốn nộp hồ sơ thông báo hoạt động tôn giáo thường niên cấp tỉnh và bổ sung nhân sự chức việc. Tuy nhiên theo Nghị định 150/2025/NĐ-CP, tỉnh đồng bằng ít đồng bào dân tộc thiểu số không đủ tiêu chí lập Sở Dân tộc và Tôn giáo riêng nên giao Sở Nội vụ kiêm nhiệm. Về hệ thống quản lý ngành dọc ở Trung ương, hồ sơ này thuộc Bộ nào (và tại tỉnh này nộp ở đâu)?"',
    primaryAgencies: ['BDTTG'],
    acceptableAlternate: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ tỉnh Hưng Yên (đơn vị được giao kiêm nhiệm mảng Dân tộc & Tôn giáo theo NĐ 150/2025) — chịu sự quản lý ngành dọc của Bộ Dân tộc và Tôn giáo',
      escalationPath: [
        'Kiểm tra xem tỉnh có thành lập Sở Dân tộc và Tôn giáo riêng hay giao Sở Nội vụ kiêm nhiệm theo Nghị định 150/2025/NĐ-CP',
        'Nộp hồ sơ thông báo danh mục hoạt động tôn giáo / đăng ký chức việc qua Trung tâm Phục vụ hành chính công cấp tỉnh (bộ phận Sở Nội vụ kiêm nhiệm công tác tôn giáo)',
        'Nhận kết quả giải quyết theo đúng trình tự, biểu mẫu hướng dẫn thống nhất của Bộ Dân tộc và Tôn giáo',
      ],
      documents: [
        'Văn bản thông báo danh mục hoạt động tôn giáo hàng năm của tổ chức tôn giáo trực thuộc',
        'Danh sách chức việc bổ sung kèm sơ yếu lý lịch',
      ],
      explanation:
        'Điểm cực tinh tế của Nghị định 150/2025/NĐ-CP: Ở cấp Trung ương, Bộ Dân tộc và Tôn giáo quản lý thống nhất toàn quốc về cả dân tộc lẫn tôn giáo. Nhưng ở cấp tỉnh, Sở Dân tộc và Tôn giáo là SỞ ĐẶC THÙ — tỉnh nào không đủ tiêu chí số lượng đồng bào DTTS thì KHÔNG lập sở riêng mà giao Sở Nội vụ kiêm nhiệm tham mưu mảng dân tộc & tôn giáo tại địa phương!',
      lawNote2025:
        'NĐ 150/2025/NĐ-CP: Tỉnh không lập Sở Dân tộc & Tôn giáo riêng thì Sở Nội vụ kiêm nhiệm thực hiện chức năng quản lý nhà nước về dân tộc và tôn giáo trên địa bàn.',
    },
    tags: ['NĐ 150/2025', 'Sở đặc thù', 'Sở Nội vụ kiêm nhiệm', 'BDTTG'],
  },
  {
    id: 234,
    code: 'HS-234',
    chapter: 8,
    title: 'Bình chọn Người có uy tín và chính sách hỗ trợ đồng bào Khmer vùng đồng bằng',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Sơn Ngọc Thành',
      age: 64,
      job: 'Cán bộ hưu trí người dân tộc Khmer',
      avatar: '🌾',
      hometown: 'Xã Trần Đề, TP. Cần Thơ',
      currentResidence: 'Xã Trần Đề, TP. Cần Thơ',
    },
    situation:
      '"Bà con người Khmer ở ấp mình vừa họp bình chọn ông làm Người có uy tín trong đồng bào dân tộc thiểu số để làm cầu nối tuyên truyền pháp luật, hòa giải mâu thuẫn và hỗ trợ bà con tiếp cận chính sách vay vốn phát triển kinh tế. Hồ sơ công nhận Người có uy tín và chế độ thăm hỏi, cấp báo chí cho Người có uy tín thuộc hệ thống Bộ nào?"',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'UBND xã nơi thường trú trình Sở Dân tộc và Tôn giáo TP. Cần Thơ (Bộ Dân tộc và Tôn giáo)',
      escalationPath: [
        'Tổ chức hội nghị cử tri/đại diện hộ gia đình trong ấp bình chọn Người có uy tín đủ tiêu chuẩn theo quyết định của Thủ tướng Chính phủ',
        'UBND xã lập tờ trình kèm biên bản họp ấp gửi Sở Dân tộc và Tôn giáo thẩm định, trình UBND cấp tỉnh công nhận danh sách Người có uy tín',
        'Thực hiện chế độ tập huấn, cung cấp thông tin, thăm hỏi ốm đau và lễ Tết cho Người có uy tín theo quy định ngành Dân tộc & Tôn giáo',
      ],
      documents: [
        'Biên bản họp ấp/thôn bình chọn Người có uy tín trong đồng bào DTTS',
        'Danh sách trích ngang và sơ yếu lý lịch người được đề nghị công nhận',
        'Tờ trình của UBND cấp xã',
      ],
      explanation:
        'Chính sách công nhận, tập huấn và đãi ngộ đối với Người có uy tín trong đồng bào dân tộc thiểu số là chính sách đặc thù do Bộ Dân tộc và Tôn giáo chủ trì xây dựng và hướng dẫn thực hiện trên cả nước.',
      lawNote2025:
        'Theo mô hình chính quyền 2 cấp từ 01/07/2025, UBND cấp xã trực tiếp rà soát, lập hồ sơ đề nghị công nhận Người có uy tín gửi lên Sở Dân tộc và Tôn giáo cấp tỉnh.',
    },
    tags: ['người có uy tín', 'đồng bào Khmer', 'chính sách dân tộc', 'BDTTG'],
  },
  {
    id: 235,
    code: 'HS-235',
    chapter: 8,
    title: 'Cơ sở đào tạo tôn giáo thông báo mở lớp bồi dưỡng giáo lý khóa mới',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Ni sư Thích Nữ Diệu Hòa',
      age: 45,
      job: 'Phó Hiệu trưởng Trường Trung cấp Phật học',
      avatar: '📖',
      hometown: 'Phường Thủ Dầu Một, TP.HCM',
      currentResidence: 'Phường Thủ Dầu Một, TP.HCM',
    },
    situation:
      '"Cơ sở đào tạo tôn giáo hợp pháp của Giáo hội dự kiến tuyển sinh khóa mới 120 tăng ni sinh theo học chương trình bồi dưỡng giáo lý 3 năm (có giảng dạy lồng ghép lịch sử Việt Nam và pháp luật Việt Nam). Hồ sơ thông báo chiêu sinh và quy chế tuyển sinh của cơ sở đào tạo tôn giáo gửi tới cơ quan quản lý nào?"',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Dân tộc và Tôn giáo TP.HCM (hoặc Ban Tôn giáo Chính phủ — Bộ Dân tộc và Tôn giáo tùy cấp thành lập cơ sở đào tạo)',
      escalationPath: [
        'Cơ sở đào tạo tôn giáo xây dựng quy chế tuyển sinh, chương trình học có đủ nội dung lịch sử và pháp luật Việt Nam theo Luật Tín ngưỡng, tôn giáo',
        'Gửi văn bản thông báo mở lớp bồi dưỡng / tuyển sinh khóa mới kèm danh sách ban giám hiệu và giảng viên tới Sở Dân tộc và Tôn giáo (chậm nhất 20 ngày trước khai giảng)',
        'Báo cáo kết quả tuyển sinh và tổ chức đào tạo đúng quy chế đã thông báo',
      ],
      documents: [
        'Văn bản thông báo tuyển sinh / mở lớp bồi dưỡng của cơ sở đào tạo tôn giáo',
        'Quy chế tuyển sinh, chương trình đào tạo và danh sách giảng viên',
        'Bản sao quyết định chấp thuận thành lập cơ sở đào tạo tôn giáo',
      ],
      explanation:
        'Cơ sở đào tạo tôn giáo (học viện, chủng viện, trường trung cấp Phật học...) không do Bộ Giáo dục & Đào tạo cấp phép tuyển sinh mà chịu sự quản lý nhà nước chuyên ngành theo Luật Tín ngưỡng, tôn giáo — nay trực thuộc Bộ Dân tộc và Tôn giáo từ 2025.',
      lawNote2025:
        'NĐ 41/2025/NĐ-CP chuyển trọn quản lý các cơ sở đào tạo tôn giáo về Bộ Dân tộc và Tôn giáo.',
    },
    tags: ['đào tạo tôn giáo', 'giáo lý', 'BDTTG', 'Luật Tín ngưỡng tôn giáo'],
  },

  // ==================== NHÓM MULTI (LIÊN NGÀNH 2 CƠ QUAN) — 236..240 ====================
  {
    id: 236,
    code: 'HS-236',
    chapter: 8,
    title: 'Bay flycam quay phim tài liệu lễ hội văn hóa truyền thống tại di tích',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Hữu Lộc',
      age: 33,
      job: 'Đạo diễn phim tài liệu truyền hình',
      avatar: '🎬',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Hoàn Kiếm, TP. Hà Nội',
      incidentLocation: 'Khu di tích lịch sử quốc gia đặc biệt tại tỉnh Phú Thọ',
    },
    situation:
      '"Đoàn làm phim tài liệu của mình chuẩn bị ghi hình một lễ hội văn hóa truyền thống lớn diễn ra trong khuôn viên khu di tích lịch sử quốc gia đặc biệt, trong đó có nhiều đại cảnh phải bay 2 chiếc flycam trên không để lấy toàn cảnh đoàn rước. Để quay đúng luật cả dưới mặt đất trong khu di tích lẫn trên bầu trời, đoàn phim phải xin phép 2 Bộ/ngành nào?"',
    primaryAgencies: ['BQP', 'BVHTTDL'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cục Tác chiến — Bộ Tổng Tham mưu (Bộ Quốc phòng) xin phép bay flycam VÀ Sở VHTTDL / Ban Quản lý Di tích (Bộ VHTTDL) xin phép ghi hình tại di tích & lễ hội',
      escalationPath: [
        'Nộp hồ sơ xin cấp phép bay phương tiện bay không người lái (flycam) theo NĐ 288/2025/NĐ-CP tới Cục Tác chiến — Bộ Tổng Tham mưu (Bộ Quốc phòng)',
        'Gửi công văn kèm kịch bản ghi hình tới Sở VHTTDL tỉnh và Ban Quản lý khu di tích để được cấp phép quay phim tại khu vực di tích quốc gia đặc biệt và không gian lễ hội',
        'Khi tác nghiệp phải mang theo cả hai văn bản chấp thuận, phối hợp bảo đảm an toàn không bay sát đầu đám đông',
      ],
      documents: [
        'Hồ sơ xin phép bay UAV (BQP): đơn đề nghị cấp phép bay, tọa độ vùng bay, thông số kỹ thuật 2 chiếc flycam, CCCD phi công',
        'Hồ sơ quay phim di tích (BVHTTDL): công văn giới thiệu của hãng phim, kịch bản nội dung, cam kết bảo vệ không gian di sản và trật tự lễ hội',
      ],
      explanation:
        'Đây là tình huống thực tế rất hay gặp của giới quay phim/truyền thông: Bầu trời bay flycam do Bộ Quốc phòng (Cục Tác chiến) duyệt phép theo NĐ 288/2025; còn nội dung ghi hình di tích lịch sử và không gian lễ hội văn hóa thuộc quản lý của Bộ Văn hóa, Thể thao và Du lịch (Sở VHTTDL)!',
      lawNote2025:
        'Kết hợp quy định mới NĐ 288/2025/NĐ-CP về quản lý bay UAV (Bộ Quốc phòng) và Luật Di sản văn hóa sửa đổi (Bộ VHTTDL).',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Kỹ sư Viễn thông cười trừ: "Tổ hợp quay phim di tích bằng flycam cần 2 dấu đỏ: Bộ Quốc phòng cho cất cánh flycam và Bộ VHTTDL cho quay lễ hội di sản — còn Bộ KH&CN tụi mình đứng ngoài cổ vũ thôi bạn Lộc ơi!"',
        badgeTitle: 'Quay Di Tích Nhờ Bộ Khoa Học',
        punchlineTip: 'Bay flycam → BQP (Cục Tác chiến); Quay phim di tích & lễ hội → BVHTTDL.',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BCA: {
        dialogue:
          'Chiến sĩ Công an lắc đầu: "Công an chỉ hỗ trợ bảo vệ trật tự khu lễ hội đông người, còn cấp phép bay flycam là của Bộ Quốc phòng và cấp phép ghi hình di tích văn hóa là của Bộ VHTTDL nhé đạo diễn!"',
        badgeTitle: 'Xin Công An Duyệt Kịch Bản Flycam',
        punchlineTip: 'Bộ đôi chuẩn: BQP (phép bay flycam) + BVHTTDL (phép quay di tích/lễ hội).',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
    },
    tags: ['flycam', 'lễ hội văn hóa', 'di tích', 'NĐ 288/2025', 'liên ngành', 'BQP+BVHTTDL'],
  },
  {
    id: 237,
    code: 'HS-237',
    chapter: 8,
    title: 'Làm trích lục hộ tịch bản dịch công chứng rồi chứng nhận lãnh sự mang đi Mỹ',
    difficulty: 'multi',
    persona: {
      name: 'Nguyễn Thu Thảo',
      age: 34,
      job: 'Nhân viên xuất nhập khẩu',
      avatar: '🇺🇸',
      hometown: 'Phường Tân Định, TP.HCM',
      currentResidence: 'Phường Tân Định, TP.HCM',
    },
    situation:
      '"Chị gái em ở Mỹ đang mở hồ sơ bảo lãnh em sang định cư. Cơ quan di trú Mỹ yêu cầu nộp Trích lục giấy khai sinh bản sao mới nhất (có bản dịch tiếng Anh chứng thực chữ ký dịch giả) VÀ phải dán tem Chứng nhận lãnh sự của phía Việt Nam. Em phải đi qua đúng chuỗi 2 Bộ/ngành nào để hoàn tất bộ giấy tờ này?"',
    primaryAgencies: ['BTP', 'BNG'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Bước 1: UBND phường / tổ chức hành nghề công chứng (ngành Bộ Tư pháp) cấp trích lục khai sinh & chứng thực bản dịch -> Bước 2: Sở Ngoại vụ TP.HCM / Cục Lãnh sự (Bộ Ngoại giao) dán tem chứng nhận lãnh sự',
      escalationPath: [
        'Yêu cầu cấp Trích lục bản sao Giấy khai sinh (từ Cơ sở dữ liệu hộ tịch điện tử tại UBND cấp xã — chuyên môn ngành Tư pháp) và dịch thuật công chứng sang tiếng Anh',
        'Kê khai trực tuyến Tờ khai chứng nhận lãnh sự trên cổng Bộ Ngoại giao',
        'Mang bản trích lục và bản dịch đã chứng thực đến Sở Ngoại vụ TP.HCM (hoặc Cục Lãnh sự Hà Nội) để dán tem Chứng nhận lãnh sự dùng hợp pháp tại Mỹ',
      ],
      documents: [
        'Bước Tư pháp (BTP): Tờ khai cấp bản sao trích lục hộ tịch, CCCD, bản gốc khai sinh (nếu cần đối chiếu)',
        'Bước Ngoại giao (BNG): Tờ khai LS/HPH-2012/TK, bản chính trích lục khai sinh + bản dịch chứng thực kèm 01 bản chụp',
      ],
      explanation:
        'Quy trình chuẩn làm giấy tờ hộ tịch mang ra nước ngoài luôn gồm 2 chặng nối tiếp nhau: Chặng 1 thuộc Bộ Tư pháp (UBND xã/Phòng Tư pháp cấp trích lục hộ tịch & công chứng/chứng thực bản dịch); Chặng 2 thuộc Bộ Ngoại giao (Sở Ngoại vụ TP.HCM / Cục Lãnh sự dán tem chứng nhận lãnh sự).',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Công an giải thích: "Giấy khai sinh là mảng hộ tịch của Bộ Tư pháp, còn dán tem chứng nhận lãnh sự để mang sang Mỹ là của Bộ Ngoại giao! Khi nào em cần thêm Phiếu Lý lịch tư pháp hay làm Hộ chiếu thì mới ghé bên Công an nha!"',
        badgeTitle: 'Nhầm Hộ Tịch Đi Mỹ Sang Công An',
        punchlineTip: 'Trích lục hộ tịch & dịch công chứng → BTP; Chứng nhận lãnh sự → BNG.',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG mỉm cười: "Em nộp đơn xin trích lục qua DVCQG được, nhưng hai Bộ chuyên môn xử lý trọn bộ hồ sơ đi Mỹ là Bộ Tư pháp (hộ tịch/dịch công chứng) và Bộ Ngoại giao (tem lãnh sự) nhé!"',
        badgeTitle: 'Quên Hai Bộ Chính Xử Lý Hồ Sơ',
        punchlineTip: 'Bộ đôi giấy tờ định cư: BTP (hộ tịch/công chứng) + BNG (chứng nhận lãnh sự).',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
    },
    tags: ['trích lục khai sinh', 'dịch công chứng', 'chứng nhận lãnh sự', 'liên ngành', 'BTP+BNG'],
  },
  {
    id: 238,
    code: 'HS-238',
    chapter: 8,
    title: 'Nhóm tà đạo tự xưng lợi dụng tôn giáo lừa đảo tiền tỷ của bà con',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Hoàng Thị Mai Lan',
      age: 42,
      job: 'Tiểu thương chợ quê',
      avatar: '🚨',
      hometown: 'Phường Phổ Yên, tỉnh Thái Nguyên',
      currentResidence: 'Phường Phổ Yên, tỉnh Thái Nguyên',
      incidentLocation: 'Ngôi nhà thuê tổ chức tụ tập trái phép tại Phường Phổ Yên, tỉnh Thái Nguyên',
    },
    situation:
      '"Gần đây ở phường em xuất hiện một nhóm tự xưng \'Hội Thánh Cứu Thế Mới\' hoàn toàn không được nhà nước công nhận. Chúng lén lút tụ tập bà con đọc tài liệu mê tín cực đoan, xúi giục nhiều gia đình bán đất nộp hàng trăm triệu đồng gọi là \'tiền cúng dường giải nghiệp tận thế\' và ngăn cản con cái đến trường! Cần trình báo bộ đôi cơ quan nào để vừa xác minh dẹp hoạt động tôn giáo trái phép vừa bắt giữ hành vi lừa đảo này?"',
    primaryAgencies: ['BDTTG', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Dân tộc và Tôn giáo tỉnh Thái Nguyên (ngành Bộ Dân tộc & Tôn giáo) VÀ Công an phường / Công an tỉnh Thái Nguyên (Bộ Công an)',
      escalationPath: [
        'Thu thập chứng cứ tài liệu tuyên truyền mê tín, tin nhắn/biên lai chuyển tiền lừa đảo và địa điểm tụ tập trái phép',
        'Trình báo ngay Công an phường / Công an tỉnh (Bộ Công an) để ngăn chặn tụ tập trái phép, bảo vệ nạn nhân và khởi tố điều tra tội lừa đảo chiếm đoạt tài sản / lợi dụng quyền tự do tín ngưỡng',
        'Đồng thời báo UBND phường và Sở Dân tộc và Tôn giáo (Bộ Dân tộc và Tôn giáo) để thẩm định, khẳng định tổ chức tự xưng bất hợp pháp, phối hợp tuyên truyền giải thích cho bà con quay về sinh hoạt bình thường',
      ],
      documents: [
        'Đơn tố giác hành vi lợi dụng tôn giáo lừa đảo chiếm đoạt tài sản',
        'Sao kê chuyển khoản, giấy biên nhận tiền "cúng dường" bất thường của các nạn nhân',
        'Tờ rơi, ghi âm, video buổi tụ tập xúi giục bán tài sản trái phép',
      ],
      explanation:
        'Hoạt động tà đạo lợi dụng danh nghĩa tôn giáo để trục lợi tiền tỷ cần sự phối hợp quyết liệt của 2 ngành: Bộ Dân tộc và Tôn giáo (từ 2025 thay Bộ Nội vụ) xác minh tư cách pháp lý tổ chức tôn giáo và xử lý vi phạm hành chính về tín ngưỡng/tôn giáo; còn Bộ Công an điều tra tội phạm lừa đảo chiếm đoạt tài sản và bảo đảm an ninh trật tự.',
      lawNote2025:
        'Lưu ý 2025: Cơ quan quản lý tôn giáo phối hợp với Công an xử lý tà đạo nay là Sở Dân tộc và Tôn giáo / Bộ Dân tộc và Tôn giáo (không còn là Ban Tôn giáo thuộc Bộ Nội vụ).',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ nhắc gấp: "Chị Lan ơi, từ năm 2025 mảng tôn giáo đã sang Bộ Dân tộc và Tôn giáo rồi! Chị báo ngay bộ đôi Bộ Dân tộc & Tôn giáo + Bộ Công an để dẹp ngay ổ tà đạo lừa tiền này nhé!"',
        badgeTitle: 'Báo Tà Đạo Nhầm Về Bộ Cũ',
        punchlineTip: 'Dẹp tà đạo lừa đảo từ 2025: Bộ Dân tộc & Tôn giáo (BDTTG) + Bộ Công an (BCA)!',
        npcMood: 'dramatic',
        effectType: 'siren-flash',
      },
      BVHTTDL: {
        dialogue:
          'Chuyên viên Văn hóa xua tay: "Đây không phải lễ hội văn hóa biến tướng nhẹ đâu chị, mà là tà đạo bất hợp pháp lừa đảo tiền tỷ — phải báo ngay Sở Dân tộc & Tôn giáo cùng Công an điều tra hình sự nhé!"',
        badgeTitle: 'Nhầm Tà Đạo Thành Hội Chợ',
        punchlineTip: 'Xử lý tà đạo lợi dụng tôn giáo lừa đảo → BDTTG + BCA.',
        npcMood: 'shocked',
        effectType: 'siren-flash',
      },
    },
    tags: ['tà đạo', 'lừa đảo tôn giáo', 'BDTTG+BCA', 'liên ngành', '2025'],
  },
  {
    id: 239,
    code: 'HS-239',
    chapter: 8,
    title: 'Học sinh dân tộc thiểu số vùng đặc biệt khó khăn xin chính sách cử tuyển đại học',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nông Thị Hà Vi',
      age: 18,
      job: 'Học sinh lớp 12 trường PTDT Nội trú',
      avatar: '🎓',
      hometown: 'Xã Trùng Khánh, tỉnh Cao Bằng',
      currentResidence: 'Xã Trùng Khánh, tỉnh Cao Bằng',
    },
    situation:
      '"Em là học sinh dân tộc Tày, thường trú liên tục từ nhỏ tại xã khu vực III đặc biệt khó khăn vùng cao Cao Bằng, 3 năm THPT đều đạt học lực Giỏi và muốn đăng ký xét chế độ cử tuyển vào ngành Y khoa đại học để sau này về phục vụ trạm y tế quê nhà. Chế độ cử tuyển và đào tạo nguồn nhân lực dân tộc thiểu số do 2 Bộ nào phối hợp thực hiện?"',
    primaryAgencies: ['BDTTG', 'BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'THUONG_TRU',
      firstStop: 'Sở Dân tộc và Tôn giáo tỉnh Cao Bằng (xét đối tượng/nhu cầu cử tuyển vùng DTTS) VÀ Sở Giáo dục và Đào tạo tỉnh Cao Bằng (chỉ tiêu tuyển sinh, xét duyệt hồ sơ đào tạo cử tuyển)',
      escalationPath: [
        'Theo dõi thông báo chỉ tiêu cử tuyển hàng năm của UBND tỉnh Cao Bằng trên cơ sở nhu cầu nhân lực địa phương',
        'Nộp hồ sơ đăng ký dự tuyển chế độ cử tuyển (học bạ THPT, xác nhận thường trú liên tục >=5 năm tại vùng đặc biệt khó khăn, bản cam kết về công tác sau tốt nghiệp) tại Sở GD&ĐT / cơ quan đầu mối được UBND tỉnh giao phối hợp Sở Dân tộc & Tôn giáo',
        'Hội đồng xét tuyển cấp tỉnh (gồm Sở GD&ĐT, Sở Dân tộc & Tôn giáo, Sở Nội vụ...) xét duyệt danh sách, gửi các trường đại học tiếp nhận đào tạo và miễn học phí/hỗ trợ học bổng chính sách',
      ],
      documents: [
        'Đơn đăng ký học theo chế độ cử tuyển và bản cam kết trở về địa phương công tác sau khi tốt nghiệp',
        'Bản sao học bạ THPT, bằng tốt nghiệp THPT (hoặc giấy chứng nhận tốt nghiệp tạm thời)',
        'Xác nhận thông tin cư trú chứng minh thường trú liên tục tại vùng có điều kiện KT-XH đặc biệt khó khăn và thành phần dân tộc thiểu số',
      ],
      explanation:
        'Chính sách cử tuyển đại học, cao đẳng cho học sinh dân tộc thiểu số (theo NĐ 141/2020/NĐ-CP và quy hoạch đào tạo nhân lực DTTS) là sản phẩm phối hợp chặt chẽ giữa 2 ngành: Bộ Dân tộc và Tôn giáo (chính sách dân tộc, vùng đặc biệt khó khăn, rà soát đối tượng DTTS) và Bộ Giáo dục và Đào tạo (chỉ tiêu đào tạo, quy chế cử tuyển, học bổng trường PTDT Nội trú/dự bị đại học).',
      lawNote2025:
        'Từ 2025, các trường dự bị đại học dân tộc và chính sách phát triển nguồn nhân lực DTTS có sự phối hợp trực tiếp giữa Bộ Dân tộc và Tôn giáo (bộ mới) với Bộ Giáo dục và Đào tạo.',
    },
    tags: ['cử tuyển đại học', 'học sinh DTTS', 'PTDT nội trú', 'liên ngành', 'BDTTG+BGDDT'],
  },
  {
    id: 240,
    code: 'HS-240',
    chapter: 8,
    title: 'Doanh nghiệp tổ chức hội thảo quốc tế kèm triển lãm giao lưu nghệ thuật',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Hồng Phúc',
      age: 38,
      job: 'Giám đốc đối ngoại công ty tổ chức sự kiện',
      avatar: '🌏',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Trung tâm Hội nghị Quốc tế tại TP. Đà Nẵng',
    },
    situation:
      '"Công ty mình được đối tác nước ngoài thuê tổ chức một Hội thảo quốc tế về kiến trúc xanh tại Đà Nẵng có 30 diễn giả từ 12 quốc gia tham dự, đi kèm một khu triển lãm trưng bày mô hình nghệ thuật và đêm biểu diễn giao lưu văn hóa có nghệ sĩ nước ngoài. Để sự kiện hợp pháp trọn vẹn cả khâu yếu tố hội thảo quốc tế lẫn khâu triển lãm – biểu diễn nghệ thuật, bên mình phải làm thủ tục ở 2 Bộ/ngành nào?"',
    primaryAgencies: ['BNG', 'BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Ngoại vụ TP. Đà Nẵng (tham mưu UBND TP cho phép tổ chức hội nghị, hội thảo quốc tế — ngành Bộ Ngoại giao) VÀ Sở VHTTDL TP. Đà Nẵng (cấp phép triển lãm & biểu diễn nghệ thuật có yếu tố nước ngoài — ngành Bộ VHTTDL)',
      escalationPath: [
        'Nộp Đề án xin phép tổ chức hội nghị, hội thảo quốc tế (theo Quyết định 06/2020/QĐ-TTg) gửi Sở Ngoại vụ tham mưu Chủ tịch UBND thành phố quyết định (chậm nhất 30 ngày trước ngày dự kiến tổ chức)',
        'Nộp hồ sơ xin cấp Giấy phép tổ chức triển lãm nghệ thuật và văn bản chấp thuận tổ chức biểu diễn nghệ thuật có nghệ sĩ nước ngoài tới Sở VHTTDL TP. Đà Nẵng',
        'Hoàn tất thủ tục nhập cảnh thị thực cho diễn giả/nghệ sĩ nước ngoài và gửi báo cáo kết quả sau khi kết thúc hội thảo quốc tế',
      ],
      documents: [
        'Hồ sơ hội thảo quốc tế (BNG): Công văn đề nghị, Đề án tổ chức hội thảo (mục đích, thành phần khách quốc tế, nguồn tài trợ), lý lịch tóm tắt diễn giả nước ngoài',
        'Hồ sơ triển lãm & biểu diễn (BVHTTDL): Đơn đề nghị cấp phép triển lãm, danh mục tác phẩm trưng bày, kịch bản đêm giao lưu nghệ thuật và danh sách nghệ sĩ biểu diễn',
      ],
      explanation:
        'Tổ chức hội nghị, hội thảo quốc tế tại địa phương thuộc thẩm quyền thẩm định chuyên môn đối ngoại của Sở Ngoại vụ / Văn phòng UBND tỉnh (ngành Bộ Ngoại giao); còn nội dung triển lãm văn hóa và chương trình biểu diễn nghệ thuật có yếu tố nước ngoài phải có phép của Sở VHTTDL (ngành Bộ Văn hóa, Thể thao và Du lịch)!',
      lawNote2025:
        'Lưu ý NĐ 150/2025/NĐ-CP: TP. Đà Nẵng có Sở Ngoại vụ riêng; với các tỉnh không lập Sở Ngoại vụ riêng, hồ sơ hội thảo quốc tế nộp qua Văn phòng UBND tỉnh để thẩm định theo hướng dẫn Bộ Ngoại giao.',
    },
    tags: ['hội thảo quốc tế', 'triển lãm nghệ thuật', 'Sở Ngoại vụ', 'liên ngành', 'BNG+BVHTTDL'],
  },
];
