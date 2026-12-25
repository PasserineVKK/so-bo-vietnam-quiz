import type { Scenario } from '../../types/game';

export const CHAPTER_04_SCENARIOS: Scenario[] = [
  // ========================
  // NHÓM BNV (91 -> 102)
  // ========================
  {
    id: 91,
    code: 'HS-091',
    chapter: 4,
    title: 'Công ty may nợ lương công nhân 3 tháng liên tiếp',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Thu Hà',
      age: 31,
      job: 'Công nhân tổ may chuyền 4',
      avatar: '🧵',
      hometown: 'Xã Diễn Châu, tỉnh Nghệ An',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
      incidentLocation: 'Nhà máy may đặt tại Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Suốt 3 tháng nay công ty may nơi chị Hà làm việc liên tục khất lần không trả lương cho hơn 200 công nhân khiến nhiều gia đình không còn tiền đóng trọ và mua sữa cho con. Cả xưởng thống nhất gửi đơn tố cáo hành vi nợ lương kéo dài tới cơ quan quản lý nhà nước về lao động nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hồ Chí Minh (bộ phận Lao động — Tiền lương) & Hòa giải viên lao động cấp xã',
      escalationPath: [
        'Gửi đơn yêu cầu giải quyết tranh chấp/nợ lương tới UBND phường nơi đặt nhà máy (Hòa giải viên lao động) và Sở Nội vụ',
        'Sở Nội vụ cử đoàn thanh tra lao động kiểm tra bảng công, quỹ lương và lập biên bản xử phạt công ty nợ lương',
        'Buộc doanh nghiệp trả đủ lương kèm lãi chậm trả; nếu công ty vẫn chây ì thì công nhân khởi kiện ra TAND khu vực',
      ],
      documents: [
        'Đơn tố cáo / kiến nghị tập thể của người lao động bị nợ lương',
        'Bản sao Hợp đồng lao động, thẻ công nhân, bảng chấm công và tin nhắn thông báo hoãn lương',
        'Sao kê tài khoản ngân hàng chứng minh 3 tháng không nhận được lương',
      ],
      explanation:
        'Từ 01/03/2025, toàn bộ mảng Lao động, Tiền lương và Quan hệ lao động đã chuyển từ Bộ LĐ-TB&XH cũ sang Bộ Nội vụ (Sở Nội vụ cấp tỉnh). Khi công ty nợ lương, người lao động gửi đơn tới cơ quan quản lý lao động nơi doanh nghiệp đặt trụ sở.',
      lawNote2025:
        'Cập nhật 2025 (NĐ 25/2025/NĐ-CP): Không còn Bộ/Sở LĐ-TB&XH — khiếu nại nợ lương, tranh chấp lao động gửi về Sở Nội vụ / Bộ Nội vụ!',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Tài chính đẩy kính: "Tiền lương công ty tư nhân nợ công nhân không nằm trong ngân sách nhà nước đâu chị Hà ơi! Từ 2025 mảng Lao động — Tiền lương chuyển về Sở Nội vụ (Bộ Nội vụ) thanh tra xử phạt công ty nợ lương nhé!"',
        badgeTitle: 'Đòi Lương Công Ty Ở Kho Bạc',
        punchlineTip: 'Thanh tra công ty nợ lương thuộc Bộ Nội vụ (Sở Nội vụ); Bộ Tài chính chỉ lo Thuế & BHXH.',
        effectType: 'paper-fly',
      },
      BCA: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công an khuyên: "Nếu chủ bỏ trốn lừa đảo thì báo tụi em, còn công ty vẫn hoạt động mà nợ lương công nhân thì chị gửi đơn lên Sở Nội vụ (bộ phận Lao động) thanh tra ép trả lương kèm tiền lãi nhé!"',
        badgeTitle: 'Báo Hình Sự Đòi Lương Tháng',
        punchlineTip: 'Công ty nợ lương gửi đơn tố cáo về Sở Nội vụ (Bộ Nội vụ).',
        effectType: 'whistle-shake',
      },
      BCT: {
        npcMood: 'laughing',
        dialogue:
          'Kiểm soát viên Công Thương xua tay: "Áo quần may ra bán ngoài chợ thì tụi anh quản lý, còn công ty nợ lương công nhân may áo thì chị sang Sở Nội vụ — Bộ Nội vụ tố cáo mới đúng chỗ nha!"',
        badgeTitle: 'Hỏi Quản Lý Thị Trường Tiền Lương',
        punchlineTip: 'Mảng lao động, tiền lương thuộc thẩm quyền Bộ Nội vụ từ năm 2025.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['nợ lương', 'công nhân', 'lao động tiền lương', 'luật 2025', 'BNV'],
  },
  {
    id: 92,
    code: 'HS-092',
    chapter: 4,
    title: 'Công ty sa thải nhân viên nữ đang mang thai tháng thứ 5',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đỗ Ngọc Trâm',
      age: 28,
      job: 'Nhân viên chăm sóc khách hàng',
      avatar: '🤰',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Sơn Trà, TP. Đà Nẵng',
      incidentLocation: 'Trụ sở công ty tại Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Vừa biết chị Trâm mang thai tháng thứ 5, giám đốc nhân sự viện cớ "cơ cấu lại phòng ban" rồi gửi email đơn phương chấm dứt hợp đồng lao động, đuổi việc ngay trong tuần dù chị không hề vi phạm kỷ luật. Chị Trâm muốn tố cáo hành vi sa thải lao động nữ mang thai trái Bộ luật Lao động để cơ quan nhà nước xử phạt công ty thì gửi đến ngành nào?',
    primaryAgencies: ['BNV'],
    acceptableAlternate: ['TAND'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Đà Nẵng (Thanh tra lao động nơi công ty đặt trụ sở)',
      escalationPath: [
        'Lưu toàn bộ email/quyết định cho nghỉ việc, giấy khám thai và gửi đơn tố cáo tới Sở Nội vụ nơi công ty đặt trụ sở',
        'Sở Nội vụ kiểm tra, xử phạt hành chính công ty vì vi phạm điều cấm sa thải lao động nữ mang thai (Điều 37 & 137 BLLĐ)',
        'Nếu công ty không nhận lại làm việc và bồi thường thỏa đáng, chị Trâm có quyền khởi kiện thẳng ra TAND khu vực (không cần hòa giải trước)',
      ],
      documents: [
        'Đơn tố cáo hành vi sa thải lao động nữ mang thai trái pháp luật',
        'Hợp đồng lao động và Quyết định/Email thông báo chấm dứt HĐLĐ',
        'Sổ khám thai / Giấy siêu âm của cơ sở y tế xác nhận đang mang thai',
      ],
      explanation:
        'Bộ luật Lao động nghiêm cấm người sử dụng lao động đơn phương chấm dứt HĐLĐ hoặc sa thải lao động nữ đang mang thai, nghỉ thai sản hay nuôi con dưới 12 tháng tuổi. Cơ quan quản lý và xử phạt vi phạm lao động từ 2025 là Sở Nội vụ (Bộ Nội vụ); đồng thời chị Trâm có thể khởi kiện dân sự đòi bồi thường tại Tòa án nhân dân.',
      lawNote2025:
        'Từ 01/03/2025, thanh tra và xử phạt vi phạm Bộ luật Lao động chuyển từ LĐ-TB&XH sang Bộ Nội vụ (Sở Nội vụ).',
    },
    tags: ['sa thải mang thai', 'bảo vệ lao động nữ', 'luật lao động', 'BNV'],
  },
  {
    id: 93,
    code: 'HS-093',
    chapter: 4,
    title: 'Công ty giữ bằng đại học bản gốc làm tin trái phép',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trần Hữu Nghĩa',
      age: 24,
      job: 'Kỹ sư mới ra trường',
      avatar: '🎓',
      hometown: 'Xã Đô Lương, tỉnh Nghệ An',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Công ty xây lắp tại Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Ngày nhận việc, phòng hành chính bắt anh Nghĩa nộp bản gốc bằng tốt nghiệp Đại học để "chống nhảy việc" trong 2 năm. Nay anh báo nghỉ đúng quy định 30 ngày nhưng công ty vẫn khóa tủ giữ rịt bằng gốc, đòi đóng 15 triệu đồng mới trả. Anh Nghĩa tố cáo hành vi giữ giấy tờ tùy thân/văn bằng bản gốc trái luật này tới Bộ nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hà Nội (phụ trách Lao động — Việc làm nơi công ty đặt trụ sở)',
      escalationPath: [
        'Thu thập biên bản bàn giao bằng gốc hoặc tin nhắn/ghi âm đòi tiền chuộc bằng rồi gửi đơn tố cáo lên Sở Nội vụ',
        'Thanh tra lao động kiểm tra đột xuất, lập biên bản xử phạt công ty (mức phạt lên tới 40–50 triệu đồng theo NĐ 12/2022)',
        'Áp dụng biện pháp khắc phục hậu quả buộc công ty hoàn trả ngay bản gốc bằng Đại học cho người lao động',
      ],
      documents: [
        'Đơn tố cáo hành vi giữ bản chính văn bằng trái Điều 17 Bộ luật Lao động',
        'Giấy biên nhận hồ sơ lúc vào làm việc, Hợp đồng lao động và đơn xin nghỉ việc có xác nhận',
        'Tin nhắn, email hoặc ghi âm thể hiện công ty từ chối trả bằng gốc',
      ],
      explanation:
        'Điều 17 Bộ luật Lao động 2019 cấm tuyệt đối doanh nghiệp giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của người lao động. Thẩm quyền thanh tra, xử phạt và buộc trả lại bằng gốc thuộc Sở Nội vụ — Bộ Nội vụ (tiếp nhận mảng lao động từ 2025).',
      lawNote2025:
        'Mảng thanh tra thực thi Bộ luật Lao động đã chuyển sang Bộ Nội vụ / Sở Nội vụ từ 01/03/2025.',
    },
    customWrongReactions: {
      BGDDT: {
        npcMood: 'laughing',
        dialogue:
          'Cô chuyên viên Sở Giáo dục xua tay: "Trường đại học cấp bằng cho em là xong nhiệm vụ bên giáo dục rồi! Còn sếp công ty giữ trái phép bằng gốc để ép nhân viên là vi phạm Luật Lao động — em tố cáo lên Sở Nội vụ (Bộ Nội vụ) nhé!"',
        badgeTitle: 'Nhờ Cô Giáo Đi Đòi Bằng Ở Công Ty',
        punchlineTip: 'Doanh nghiệp giữ bằng gốc trái luật bị xử phạt bởi ngành Lao động — Bộ Nội vụ.',
        effectType: 'paper-fly',
      },
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an giải thích: "Giữ bằng gốc khi tuyển dụng là vi phạm hành chính cực rõ trong Bộ luật Lao động anh Nghĩa ơi! Anh gửi đơn kèm biên nhận lên Sở Nội vụ họ xuống phạt mấy chục triệu là công ty vội trả bằng liền!"',
        badgeTitle: 'Khám Xét Tủ Hồ Sơ Nhân Sự',
        punchlineTip: 'Hành vi giữ bản gốc văn bằng của người lao động thuộc thẩm quyền xử phạt của Sở Nội vụ.',
        effectType: 'whistle-shake',
      },
    },
    tags: ['giữ bằng gốc', 'vi phạm lao động', 'Điều 17 BLLĐ', 'BNV'],
  },
  {
    id: 94,
    code: 'HS-094',
    chapter: 4,
    title: 'Đi làm 9 tháng công ty cố tình không ký Hợp đồng lao động',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Lê Minh Thư',
      age: 23,
      job: 'Nhân viên trực fanpage bán hàng',
      avatar: '💻',
      hometown: 'Phường Tuy Hòa, tỉnh Đắk Lắk',
      currentResidence: 'Phường Tân Bình, TP. Hồ Chí Minh',
      incidentLocation: 'Cửa hàng công ty thương mại tại Phường Tân Bình, TP. Hồ Chí Minh',
    },
    situation:
      'Minh Thư đi làm full-time 8 tiếng/ngày, chấm công vân tay đều đặn suốt 9 tháng tại một công ty mỹ phẩm, nhưng lần nào hỏi ký Hợp đồng lao động thì sếp cũng bảo "làm cộng tác viên cho gọn" để né quyền lợi ngày phép và chế độ. Minh Thư muốn phản ánh hành vi sử dụng lao động không giao kết HĐLĐ đúng luật tới ngành nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hồ Chí Minh (bộ phận Thanh tra Lao động)',
      escalationPath: [
        'Tập hợp bằng chứng làm việc thực tế (bảng chấm công, tin nhắn giao việc, sao kê chuyển lương hàng tháng)',
        'Gửi đơn phản ánh tới Sở Nội vụ nơi doanh nghiệp đặt trụ sở',
        'Cơ quan lao động kiểm tra, xử phạt hành vi không giao kết HĐLĐ bằng văn bản và buộc công ty ký hợp đồng đúng quy định',
      ],
      documents: [
        'Đơn phản ánh hành vi không ký hợp đồng lao động',
        'Ảnh chụp bảng chấm công, lịch ca trực, tin nhắn chỉ đạo công việc',
        'Sao kê tài khoản nhận lương cố định hàng tháng từ công ty',
      ],
      explanation:
        'Theo Bộ luật Lao động, cứ có sự quản lý, điều hành, giám sát và trả lương thì bản chất là quan hệ lao động — doanh nghiệp bắt buộc phải ký Hợp đồng lao động bằng văn bản (nếu làm từ 1 tháng trở lên). Quản lý và xử phạt vi phạm này thuộc Bộ Nội vụ (Sở Nội vụ).',
    },
    tags: ['không ký HĐLĐ', 'quan hệ lao động', 'cộng tác viên trá hình', 'BNV'],
  },
  {
    id: 95,
    code: 'HS-095',
    chapter: 4,
    title: 'Xưởng cơ khí không trang bị bảo hộ, dây điện hở trần nguy hiểm',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Bùi Quang Hải',
      age: 35,
      job: 'Thợ hàn kết cấu thép',
      avatar: '🥽',
      hometown: 'Xã Thủy Nguyên, TP. Hải Phòng',
      currentResidence: 'Xã Thủy Nguyên, TP. Hải Phòng',
      incidentLocation: 'Xưởng cơ khí tại khu công nghiệp thuộc TP. Hải Phòng',
    },
    situation:
      'Xưởng hàn nơi anh Hải làm việc bắt công nhân leo giàn giáo cao 6m không có dây đai an toàn, máy cắt công suất lớn không có chụp bảo vệ, dây điện 3 pha câu nối trần trụi sát vũng nước mà quản đốc mặc kệ không chịu huấn luyện an toàn lao động. Anh Hải cần báo cơ quan nào thanh tra đột xuất về An toàn, vệ sinh lao động?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hải Phòng (phụ trách An toàn, vệ sinh lao động)',
      escalationPath: [
        'Chụp ảnh hiện trường mất an toàn và gửi đơn tố cáo ẩn danh/chính danh đến Sở Nội vụ nơi có nhà xưởng',
        'Đoàn thanh tra An toàn vệ sinh lao động kiểm tra thiết bị yêu cầu nghiêm ngặt, hồ sơ huấn luyện ATVSLĐ và phương tiện bảo hộ',
        'Xử phạt doanh nghiệp, đình chỉ sử dụng máy móc/giàn giáo mất an toàn cho đến khi khắc phục đạt chuẩn',
      ],
      documents: [
        'Đơn phản ánh vi phạm quy định An toàn, vệ sinh lao động',
        'Ảnh chụp giàn giáo không dây an toàn, máy móc không che chắn, hệ thống điện mất an toàn',
      ],
      explanation:
        'Công tác quản lý nhà nước về An toàn, vệ sinh lao động (ATVSLĐ), kiểm định kỹ thuật an toàn máy móc và thanh tra điều kiện làm việc tại nhà xưởng/công trường đã được chuyển từ Bộ LĐ-TB&XH cũ sang Bộ Nội vụ (Sở Nội vụ cấp tỉnh) từ năm 2025.',
      lawNote2025:
        'Từ 01/03/2025 (NĐ 25/2025/NĐ-CP), Cục An toàn lao động chuyển về thuộc Bộ Nội vụ.',
    },
    customWrongReactions: {
      BYT: {
        npcMood: 'awkward',
        dialogue:
          'Bác sĩ Sở Y tế nhắc nhẹ: "Khám bệnh nghề nghiệp hay cấp cứu chấn thương thì qua bên Y tế tụi anh, còn thanh tra dây đai an toàn, máy cắt, giàn giáo và huấn luyện An toàn vệ sinh lao động tại xưởng là thẩm quyền của Sở Nội vụ (Bộ Nội vụ) nhé!"',
        badgeTitle: 'Nhờ Bác Sĩ Kiểm Định Giàn Giáo',
        punchlineTip: 'Thanh tra An toàn vệ sinh lao động tại nơi làm việc thuộc Bộ Nội vụ.',
        effectType: 'sweat-drop',
      },
      BCT: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Công Thương lắc đầu: "Quản lý an toàn lao động, bảo hộ cá nhân cho công nhân xưởng hàn thuộc mảng An toàn lao động của Bộ Nội vụ (Sở Nội vụ) anh Hải ơi, bên em không thanh tra đồ bảo hộ đâu!"',
        badgeTitle: 'Kêu Công Thương Phát Mũ Bảo Hộ',
        punchlineTip: 'An toàn, vệ sinh lao động do Sở Nội vụ / Bộ Nội vụ quản lý.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['an toàn lao động', 'ATVSLĐ', 'bảo hộ lao động', 'luật 2025', 'BNV'],
  },
  {
    id: 96,
    code: 'HS-096',
    chapter: 4,
    title: 'Nộp hồ sơ xét quyết định hưởng trợ cấp thất nghiệp',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Hoàng Yến Nhi',
      age: 30,
      job: 'Nhân viên xuất nhập khẩu vừa nghỉ việc',
      avatar: '📋',
      hometown: 'Phường Phủ Lý, tỉnh Ninh Bình',
      currentResidence: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
      incidentLocation: 'Nơi làm việc cũ tại Phường Bến Nghé, TP. Hồ Chí Minh',
    },
    situation:
      'Yến Nhi vừa nghỉ việc đúng luật sau 4 năm đóng bảo hiểm thất nghiệp đầy đủ và đã chốt xong sổ BHXH. Trong vòng 3 tháng kể từ ngày nghỉ việc, chị muốn nộp hồ sơ đề nghị xét duyệt và ban hành Quyết định hưởng trợ cấp thất nghiệp (cũng như nhận tư vấn giới thiệu việc làm mới) thì nộp tại đơn vị trực thuộc Bộ nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Trung tâm Dịch vụ việc làm trực thuộc Sở Nội vụ (ở bất kỳ tỉnh/TP nào nơi muốn nhận, hoặc nộp online trên Cổng DVCQG)',
      escalationPath: [
        'Trong vòng 03 tháng kể từ ngày chấm dứt HĐLĐ, nộp hồ sơ đề nghị hưởng trợ cấp thất nghiệp tại Trung tâm Dịch vụ việc làm (Sở Nội vụ) hoặc qua Cổng DVCQG',
        'Trong 20 ngày làm việc, Sở Nội vụ thẩm định và ban hành Quyết định hưởng trợ cấp thất nghiệp',
        'Hàng tháng thực hiện thông báo tìm kiếm việc làm tại Trung tâm DVVL (cơ quan BHXH sẽ căn cứ Quyết định để chuyển tiền)',
      ],
      documents: [
        'Đề nghị hưởng trợ cấp thất nghiệp theo mẫu quy định',
        'Bản chính/bản sao chứng thực Quyết định thôi việc hoặc thông báo chấm dứt HĐLĐ',
        'Sổ BHXH đã chốt đầy đủ thời gian đóng bảo hiểm thất nghiệp',
        'CCCD và số tài khoản ngân hàng chính chủ',
      ],
      explanation:
        'Cực kỳ nhiều người nhầm nộp hồ sơ xin Quyết định trợ cấp thất nghiệp ở cơ quan BHXH! Thực tế: Trung tâm Dịch vụ việc làm (từ 2025 trực thuộc Sở Nội vụ — Bộ Nội vụ) mới là nơi tiếp nhận hồ sơ, xét duyệt và ra Quyết định hưởng trợ cấp thất nghiệp (và được chọn nộp ở bất cứ tỉnh/TP nào thuận tiện trên toàn quốc!).',
      lawNote2025:
        'Từ 01/03/2025, hệ thống Trung tâm Dịch vụ việc làm chuyển từ Sở LĐ-TB&XH cũ sang trực thuộc Sở Nội vụ (Bộ Nội vụ).',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'laughing',
        dialogue:
          'Cán bộ BHXH (Bộ Tài chính) cười thân thiện: "Bên em đúng là nơi chuyển tiền trợ cấp thất nghiệp vào tài khoản chị Nhi thật, NHƯNG muốn có Quyết định hưởng thì chị phải nộp hồ sơ xét duyệt ở Trung tâm Dịch vụ việc làm (thuộc Sở Nội vụ — Bộ Nội vụ) trước đã nha!"',
        badgeTitle: 'Đòi Tiền Trước Khi Có Quyết Định',
        punchlineTip: 'Nộp hồ sơ & ra Quyết định hưởng BHTN: Trung tâm DVVL (Bộ Nội vụ). Chi trả tiền: BHXH (Bộ Tài chính).',
        effectType: 'paper-fly',
      },
      BTP: {
        npcMood: 'confused',
        dialogue:
          'Công chức Tư pháp lắc đầu: "Hồ sơ xin trợ cấp thất nghiệp không nộp ở Tư pháp chị ơi, chị mang sổ BHXH đã chốt qua Trung tâm Dịch vụ việc làm của Sở Nội vụ (hoặc nộp online Cổng DVCQG) nhé!"',
        badgeTitle: 'Khai Báo Thất Nghiệp Ở Tư Pháp',
        punchlineTip: 'Xét duyệt hưởng trợ cấp thất nghiệp do Trung tâm Dịch vụ việc làm (Sở Nội vụ) thực hiện.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['trợ cấp thất nghiệp', 'Trung tâm DVVL', 'toàn quốc', 'luật 2025', 'BNV'],
  },
  {
    id: 97,
    code: 'HS-097',
    chapter: 4,
    title: 'Xin Giấy phép lao động (Work Permit) cho giáo viên nước ngoài',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Phan Quỳnh Anh',
      age: 33,
      job: 'Quản lý nhân sự trung tâm Anh ngữ',
      avatar: '🇬🇧',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Tây Hồ, TP. Hà Nội',
      incidentLocation: 'Trung tâm ngoại ngữ tại Phường Tây Hồ, TP. Hà Nội',
    },
    situation:
      'Trung tâm Anh ngữ nơi chị Quỳnh Anh làm việc chuẩn bị tuyển một giáo viên bản ngữ quốc tịch Anh sang giảng dạy hợp đồng 2 năm. Để thầy giáo được làm việc hợp pháp tại Việt Nam, công ty phải nộp hồ sơ giải trình nhu cầu và xin cấp Giấy phép lao động (Work Permit) tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hà Nội (Phòng Lao động — Việc làm) hoặc Cục Việc làm — Bộ Nội vụ (trường hợp đặc thù)',
      escalationPath: [
        'Đăng tuyển dụng lao động Việt Nam trên cổng thông tin việc làm và nộp báo cáo giải trình nhu cầu sử dụng lao động nước ngoài',
        'Nộp bộ hồ sơ đề nghị cấp Giấy phép lao động (Work Permit) qua Cổng DVCQG tới Sở Nội vụ nơi người nước ngoài làm việc',
        'Nhận Giấy phép lao động bản cứng để tiến hành ký HĐLĐ và xin Thẻ tạm trú',
      ],
      documents: [
        'Văn bản đề nghị cấp Giấy phép lao động (Mẫu số 11/PLI)',
        'Giấy khám sức khỏe đủ điều kiện làm việc và Phiếu Lý lịch tư pháp (đã hợp pháp hóa lãnh sự)',
        'Bằng đại học, chứng chỉ giảng dạy quốc tế (TESOL/CELTA) và xác nhận kinh nghiệm làm việc',
        'Bản sao hộ chiếu còn hạn và 02 ảnh màu 4x6',
      ],
      explanation:
        'Cấp, gia hạn và cấp lại Giấy phép lao động (Work Permit) cho người nước ngoài làm việc tại Việt Nam thuộc thẩm quyền quản lý việc làm của Bộ Nội vụ (Sở Nội vụ tỉnh/TP nơi doanh nghiệp đóng trụ sở — chuyển từ Bộ LĐ-TB&XH cũ sang từ 01/03/2025).',
      lawNote2025:
        'Từ 01/03/2025, Cục Việc làm và mảng cấp Work Permit cho lao động nước ngoài chuyển trọn sang Bộ Nội vụ (Sở Nội vụ).',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Xuất nhập cảnh giải thích: "Visa với Thẻ tạm trú cho thầy giáo người Anh thì qua bên Công an tụi em, nhưng Giấy phép lao động (Work Permit) phải xin ở Sở Nội vụ (Bộ Nội vụ) trước nhé chị Quỳnh Anh!"',
        badgeTitle: 'Nhầm Work Permit Với Visa',
        punchlineTip: 'Work Permit (Giấy phép lao động) -> Bộ Nội vụ; Visa/Thẻ tạm trú -> Bộ Công an.',
        effectType: 'stamp-reject',
      },
      BNG: {
        npcMood: 'confused',
        dialogue:
          'Chuyên viên Lãnh sự đẩy kính: "Bên Ngoại giao chỉ hợp pháp hóa lãnh sự bằng cấp nước ngoài cho thầy thôi, còn cấp Giấy phép lao động (Work Permit) làm việc ở Việt Nam là thẩm quyền của Bộ Nội vụ ạ!"',
        badgeTitle: 'Xin Phép Đi Dạy Ở Bộ Ngoại Giao',
        punchlineTip: 'Cấp Work Permit cho người nước ngoài thuộc Sở Nội vụ / Bộ Nội vụ.',
        effectType: 'paper-fly',
      },
      BGDDT: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Sở Giáo dục cười xòa: "Bên mình cấp phép hoạt động trung tâm ngoại ngữ thôi, còn giấy phép lao động cho người nước ngoài thì dù là giáo viên hay kỹ sư đều nộp Sở Nội vụ (Bộ Nội vụ) nhé!"',
        badgeTitle: 'Xin Work Permit Tại Phòng Giáo Vụ',
        punchlineTip: 'Mọi Giấy phép lao động người nước ngoài đều thuộc Bộ Nội vụ.',
        effectType: 'sweat-drop',
      },
    },
    tags: ['Work Permit', 'giấy phép lao động', 'người nước ngoài', 'luật 2025', 'BNV'],
  },
  {
    id: 98,
    code: 'HS-098',
    chapter: 4,
    title: 'Nộp hồ sơ đăng ký thi tuyển công chức cấp tỉnh',
    difficulty: 'basic',
    persona: {
      name: 'Bạn Phạm Đức Mạnh',
      age: 23,
      job: 'Cử nhân Hành chính công mới tốt nghiệp',
      avatar: '📚',
      hometown: 'Phường Hoa Lư, tỉnh Ninh Bình',
      currentResidence: 'Phường Hoa Lư, tỉnh Ninh Bình',
    },
    situation:
      'Tốt nghiệp đại học loại giỏi ngành Hành chính công, Đức Mạnh muốn theo dõi chỉ tiêu tuyển dụng, điều kiện dự thi và nộp phiếu đăng ký thi tuyển công chức làm việc tại các cơ quan hành chính của tỉnh Ninh Bình. Cơ quan nào chủ trì tổ chức kỳ thi tuyển công chức, viên chức này?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Sở Nội vụ tỉnh Ninh Bình (cơ quan tham mưu tổ chức thi tuyển công chức, viên chức)',
      escalationPath: [
        'Theo dõi thông báo tuyển dụng công chức công khai trên Cổng thông tin điện tử Sở Nội vụ tỉnh',
        'Nộp Phiếu đăng ký dự tuyển trong thời hạn 30 ngày kể từ ngày thông báo tuyển dụng',
        'Tham dự kỳ kiểm định chất lượng đầu vào công chức (vòng 1) và thi môn nghiệp vụ chuyên ngành (vòng 2)',
      ],
      documents: [
        'Phiếu đăng ký dự tuyển công chức theo mẫu ban hành kèm Nghị định tuyển dụng',
        'Bản sao văn bằng, bảng điểm tốt nghiệp đại học và chứng chỉ ưu tiên (nếu có)',
        'CCCD và ảnh thẻ theo thông báo kỳ thi',
      ],
      explanation:
        'Quản lý đội ngũ cán bộ, công chức, viên chức, biên chế nhà nước và tổ chức thi tuyển công chức/viên chức là chức năng truyền thống cốt lõi của Bộ Nội vụ (Sở Nội vụ tại các tỉnh, thành phố).',
    },
    tags: ['thi tuyển công chức', 'viên chức', 'biên chế', 'BNV'],
  },
  {
    id: 99,
    code: 'HS-099',
    chapter: 4,
    title: 'Làm hồ sơ trợ cấp thờ cúng liệt sĩ & chế độ thương binh',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chú Nguyễn Văn Thành',
      age: 59,
      job: 'Con trai gia đình liệt sĩ',
      avatar: '🎖️',
      hometown: 'Phường Đông Hà, tỉnh Quảng Trị',
      currentResidence: 'Phường Đông Hà, tỉnh Quảng Trị',
    },
    situation:
      'Mẹ chú Thành (vợ liệt sĩ) vừa qua đời, nay họ hàng thống nhất ủy quyền cho chú đứng ra trực tiếp thờ cúng người cha liệt sĩ. Chú muốn làm thủ tục hưởng trợ cấp thờ cúng liệt sĩ hàng năm và hỏi thêm chế độ điều dưỡng cho bác ruột là thương binh hạng 2/4. Từ năm 2025, mảng chính sách Người có công thuộc quản lý của Bộ nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'UBND phường Đông Hà (nơi thường trú) → chuyển Sở Nội vụ tỉnh Quảng Trị thẩm định',
      escalationPath: [
        'Nộp bản khai đề nghị hưởng trợ cấp thờ cúng liệt sĩ cùng biên bản ủy quyền gia đình tại UBND phường nơi thường trú',
        'UBND phường xác nhận và chuyển hồ sơ lên Sở Nội vụ tỉnh thẩm định, ra quyết định chi trả chế độ ưu đãi người có công',
        'Nhận tiền trợ cấp thờ cúng hàng năm (mức theo chuẩn trợ cấp ưu đãi người có công hiện hành)',
      ],
      documents: [
        'Bản khai đề nghị hưởng trợ cấp thờ cúng liệt sĩ (Mẫu theo Pháp lệnh Ưu đãi người có công)',
        'Biên bản ủy quyền của thân nhân liệt sĩ có xác nhận của UBND cấp xã',
        'Bản sao Bằng Tổ quốc ghi công / hồ sơ gốc liệt sĩ và CCCD của người thờ cúng',
      ],
      explanation:
        'Một thay đổi cực quan trọng năm 2025: Cục Người có công và toàn bộ chính sách ưu đãi thương binh, bệnh binh, gia đình liệt sĩ, Mẹ Việt Nam Anh hùng đã chuyển từ Bộ LĐ-TB&XH cũ sang Bộ Nội vụ (Sở Nội vụ cấp tỉnh, tiếp nhận cơ sở tại UBND cấp xã nơi thường trú)!',
      lawNote2025:
        'Cập nhật 2025 (NĐ 25/2025/NĐ-CP): Chế độ Người có công với cách mạng thuộc Bộ Nội vụ — không nhầm sang Bộ Quốc phòng hay Bộ Y tế!',
    },
    customWrongReactions: {
      BQP: {
        npcMood: 'salute',
        dialogue:
          'Chiến sĩ Ban CHQS nghiêm trang chào chú: "Tìm kiếm quy tập hài cốt hay xác nhận phiên hiệu quân nhân tại ngũ thì bên Quân đội tụi cháu lo, còn chế độ trợ cấp thờ cúng liệt sĩ và ưu đãi người có công đã chuyển về UBND xã và Sở Nội vụ (Bộ Nội vụ) giải quyết chú Thành ạ!"',
        badgeTitle: 'Gõ Nhầm Doanh Trại Xin Trợ Cấp',
        punchlineTip: 'Chế độ ưu đãi người có công, thương binh, liệt sĩ từ 2025 thuộc Bộ Nội vụ.',
        effectType: 'stamp-reject',
      },
      BYT: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Y tế giải thích nhẹ nhàng: "Mảng Bảo trợ xã hội (hộ nghèo, khuyết tật, người già không lương hưu) mới chuyển về Bộ Y tế chú ơi, còn mảng Người có công — thương binh liệt sĩ là chuyển về Bộ Nội vụ (Sở Nội vụ) ạ!"',
        badgeTitle: 'Nhầm Người Có Công Với Bảo Trợ XH',
        punchlineTip: 'Phân biệt 2025: Người có công -> Bộ Nội vụ; Bảo trợ xã hội & Trẻ em -> Bộ Y tế!',
        effectType: 'paper-fly',
      },
      BTC: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Tài chính lắc đầu: "Bộ Tài chính bố trí ngân sách chung thôi chú ơi, còn thẩm định hồ sơ và giải quyết chế độ thờ cúng liệt sĩ, thương binh là trách nhiệm của Sở Nội vụ (Bộ Nội vụ) ạ!"',
        badgeTitle: 'Xin Trợ Cấp Liệt Sĩ Tại Phòng Thuế',
        punchlineTip: 'Hồ sơ ưu đãi người có công nộp tại UBND xã nơi thường trú -> Sở Nội vụ (Bộ Nội vụ).',
        effectType: 'sweat-drop',
      },
    },
    tags: ['người có công', 'liệt sĩ', 'thương binh', 'thường trú', 'luật 2025', 'BNV'],
  },
  {
    id: 100,
    code: 'HS-100',
    chapter: 4,
    title: 'Xin cấp phép thành lập Quỹ từ thiện khuyến học cấp tỉnh',
    difficulty: 'tricky',
    persona: {
      name: 'Ông Vũ Hoàng Nam',
      age: 52,
      job: 'Chủ doanh nghiệp xuất khẩu cà phê',
      avatar: '🤝',
      hometown: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
      currentResidence: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
    },
    situation:
      'Ông Nam cùng 5 doanh nhân địa phương góp vốn điều lệ ban đầu 2 tỷ đồng để thành lập một Quỹ xã hội, từ thiện chuyên cấp học bổng cho trẻ em vùng sâu trong phạm vi tỉnh Lâm Đồng hoạt động minh bạch, có tư cách pháp nhân và con dấu riêng. Hồ sơ xin cấp giấy phép thành lập và công nhận điều lệ quỹ nộp tới cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ tỉnh Lâm Đồng (thẩm định trình Chủ tịch UBND tỉnh cấp phép)',
      escalationPath: [
        'Lập Ban sáng lập quỹ, xác nhận số dư tài khoản phong tỏa đóng góp vốn điều lệ tại ngân hàng',
        'Nộp hồ sơ đề nghị cấp giấy phép thành lập và công nhận điều lệ quỹ tại Sở Nội vụ tỉnh',
        'Sở Nội vụ thẩm định, trình Chủ tịch UBND tỉnh cấp Giấy phép thành lập Quỹ từ thiện phạm vi tỉnh (phạm vi toàn quốc nộp Bộ Nội vụ)',
      ],
      documents: [
        'Đơn đề nghị thành lập Quỹ xã hội / Quỹ từ thiện',
        'Dự thảo Điều lệ quỹ và tài liệu chứng minh tài sản đóng góp thành lập quỹ',
        'Sơ yếu lý lịch, phiếu lý lịch tư pháp của các sáng lập viên',
        'Giấy tờ chứng minh trụ sở hoạt động dự kiến của quỹ',
      ],
      explanation:
        'Quản lý nhà nước về tổ chức phi chính phủ, hội nghề nghiệp, quỹ xã hội và quỹ từ thiện (thẩm định thành lập, công nhận điều lệ) thuộc thẩm quyền của Bộ Nội vụ (cấp toàn quốc) và Sở Nội vụ trình UBND tỉnh (cấp tỉnh).',
    },
    tags: ['thành lập quỹ từ thiện', 'hội nghề nghiệp', 'pháp nhân', 'BNV'],
  },
  {
    id: 101,
    code: 'HS-101',
    chapter: 4,
    title: 'Ép công nhân tăng ca 60 giờ/tháng không trả 150% lương OT',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trương Văn Lợi',
      age: 27,
      job: 'Công nhân đóng gói thủy sản',
      avatar: '⏱️',
      hometown: 'Phường Vị Thanh, TP. Cần Thơ',
      currentResidence: 'Phường Cái Răng, TP. Cần Thơ',
      incidentLocation: 'Xưởng chế biến thủy sản tại Phường Cái Răng, TP. Cần Thơ',
    },
    situation:
      'Mùa cao điểm xuất hàng, xưởng nơi anh Lợi làm ép toàn bộ tổ đóng gói tăng ca tới 60 giờ/tháng mà không hề hỏi ý kiến đồng ý của công nhân, ai mệt xin nghỉ sớm liền bị dọa trừ tiền chuyên cần, lại chỉ tính tiền giờ tăng ca bằng 100% lương thường thay vì tối thiểu 150%. Anh Lợi gửi đơn tố cáo tới ngành nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Cần Thơ (Thanh tra lao động) & Ban Quản lý Khu công nghiệp',
      escalationPath: [
        'Lưu giữ bảng chấm công tăng ca, phiếu lương các tháng và gửi đơn tố cáo lên Sở Nội vụ nơi đặt nhà xưởng',
        'Thanh tra lao động kiểm tra vi phạm thời giờ làm thêm (ép buộc tăng ca, trả thiếu 150%–200% lương làm thêm giờ)',
        'Xử phạt doanh nghiệp và buộc truy trả đủ phần chênh lệch tiền tăng ca cho công nhân',
      ],
      documents: [
        'Đơn phản ánh hành vi ép tăng ca và trả sai lương làm thêm giờ',
        'Bảng chấm công, lịch phân ca tăng ca và phiếu lương hàng tháng',
      ],
      explanation:
        'Mọi quy định về thời giờ làm việc, giới hạn giờ làm thêm (OT), quyền đồng ý của người lao động khi tăng ca và đơn giá tiền lương làm thêm giờ (150% ngày thường, 200% ngày nghỉ, 300% ngày lễ) đều do Bộ Nội vụ (Sở Nội vụ) quản lý và thanh tra.',
    },
    tags: ['tăng ca OT', 'tiền lương', 'thời giờ làm việc', 'BNV'],
  },
  {
    id: 102,
    code: 'HS-102',
    chapter: 4,
    title: 'Kiểm tra công ty môi giới xuất khẩu lao động Nhật Bản thật hay lậu',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Anh Nguyễn Văn Khang',
      age: 26,
      job: 'Thanh niên chuẩn bị đi xuất khẩu lao động',
      avatar: '✈️',
      hometown: 'Xã Can Lộc, tỉnh Hà Tĩnh',
      currentResidence: 'Xã Can Lộc, tỉnh Hà Tĩnh',
    },
    situation:
      'Có người quen giới thiệu cho anh Khang một công ty tư vấn đi làm việc tại Nhật Bản theo hợp đồng thực tập sinh, đòi đóng trước 120 triệu đồng tiền cọc dịch vụ. Sợ gặp công ty "ma" lừa đảo, anh Khang muốn tra cứu xem doanh nghiệp đó có Giấy phép hoạt động dịch vụ đưa người lao động Việt Nam đi làm việc ở nước ngoài hay không thì kiểm tra ở Bộ nào?',
    primaryAgencies: ['BNV'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Quản lý lao động ngoài nước — Bộ Nội vụ (tra cứu trực tuyến tại dolab.gov.vn) hoặc Sở Nội vụ tỉnh',
      escalationPath: [
        'Tra cứu danh sách doanh nghiệp được cấp phép xuất khẩu lao động trên website Cục Quản lý lao động ngoài nước (Bộ Nội vụ)',
        'Hỏi trực tiếp Sở Nội vụ / Trung tâm Dịch vụ việc làm tỉnh để xác nhận đơn hàng hợp pháp và mức phí trần đúng luật',
        'Nếu phát hiện công ty không phép thu tiền trái quy định, báo ngay Sở Nội vụ và Công an để ngăn chặn lừa đảo',
      ],
      documents: [
        'Tên chính xác, mã số doanh nghiệp của công ty môi giới',
        'Bản chụp thông báo tuyển dụng, hợp đồng tư vấn và yêu cầu mức phí',
      ],
      explanation:
        'Từ năm 2025, Cục Quản lý lao động ngoài nước (cấp phép và giám sát các công ty xuất khẩu lao động) đã chuyển từ Bộ LĐ-TB&XH cũ sang trực thuộc Bộ Nội vụ!',
      lawNote2025:
        'Theo NĐ 25/2025/NĐ-CP năm 2025, Cục Quản lý lao động ngoài nước chính thức trực thuộc Bộ Nội vụ.',
    },
    tags: ['xuất khẩu lao động', 'Cục QLLĐNN', 'tra cứu giấy phép', 'luật 2025', 'BNV'],
  },

  // ========================
  // NHÓM BTC - BHXH & THUẾ (103 -> 113)
  // ========================
  {
    id: 103,
    code: 'HS-103',
    chapter: 4,
    title: 'Cụ ông 62 tuổi làm thủ tục xin hưởng trợ cấp lương hưu',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Cụ Trần Văn Hảo',
      age: 62,
      job: 'Cựu thợ sửa máy bơm nghỉ việc chờ hưu',
      avatar: '👴',
      hometown: 'Phường Nam Định, tỉnh Ninh Bình',
      currentResidence: 'Phường Nam Định, tỉnh Ninh Bình',
    },
    situation:
      'Cụ Hảo vừa tròn 62 tuổi và đã đóng Bảo hiểm xã hội đủ 16 năm (đủ điều kiện hưởng lương hưu theo Luật BHXH 2024 mới chỉ yêu cầu tối thiểu 15 năm từ 01/07/2025!). Cụ mừng rỡ ôm cuốn sổ BHXH đi làm thủ tục giải quyết hưởng chế độ lương hưu hàng tháng thì phải gõ cửa cơ quan trực thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Cơ quan Bảo hiểm xã hội cơ sở / khu vực nơi cư trú (BHXH Việt Nam — trực thuộc Bộ Tài chính)',
      escalationPath: [
        'Nộp hồ sơ đề nghị hưởng lương hưu trực tiếp tại cơ quan BHXH nơi cư trú (hoặc nộp trực tuyến qua Cổng DVC BHXH / VssID)',
        'Cơ quan BHXH đối chiếu quá trình đóng trên sổ BHXH, tính tỷ lệ hưởng lương hưu và ban hành Quyết định hưởng chế độ hưu trí',
        'Nhận lương hưu hàng tháng qua tài khoản ngân hàng hoặc bưu điện kèm thẻ BHYT hưu trí miễn phí',
      ],
      documents: [
        'Sổ Bảo hiểm xã hội bản chính đã chốt đầy đủ thời gian đóng',
        'Đơn đề nghị hưởng lương hưu (đối với người đang bảo lưu thời gian đóng) hoặc Quyết định nghỉ việc hưởng hưu của đơn vị',
        'CCCD / VNeID và thông tin tài khoản ngân hàng nhận lương hưu',
      ],
      explanation:
        'Cú "bẻ lái" tổ chức siêu quan trọng năm 2025: Bảo hiểm xã hội Việt Nam nay chính thức là đơn vị đặc thù trực thuộc Bộ Tài chính (theo NĐ 29/2025/NĐ-CP & QĐ 391/QĐ-BTC)! Mọi thủ tục giải quyết lương hưu, chốt sổ BHXH đều thuộc hệ thống BHXH — Bộ Tài chính.',
      lawNote2025:
        'Cập nhật kép 2025: (1) BHXH Việt Nam trực thuộc Bộ Tài chính từ 01/03/2025 (NĐ 29/2025/NĐ-CP & QĐ 391/QĐ-BTC); (2) Luật BHXH 2024 (hiệu lực 01/07/2025) giảm điều kiện hưởng lương hưu từ 20 năm xuống chỉ còn 15 năm đóng BHXH!',
    },
    customWrongReactions: {
      BQP: {
        npcRole: 'Chiến sĩ Trực ban Ban CHQS',
        npcAvatar: '🫡',
        npcMood: 'laughing',
        dialogue:
          'Cụ ơi, tuổi của cụ hơi vượt kỳ vọng rồi ạ, chúng cháu không cho cụ nhập ngũ được! Còn chuyện lương hưu thì cụ sang bên Bảo hiểm xã hội (Bộ Tài chính) giúp cháu nha!',
        badgeTitle: 'Cụ Già 62 Tuổi Xin Nhập Ngũ',
        punchlineTip: 'Lương hưu từ quỹ BHXH nộp tại cơ quan Bảo hiểm xã hội — trực thuộc Bộ Tài chính từ 2025!',
        effectType: 'confetti-oops',
      },
      BNV: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Nội vụ lễ phép mời cụ ngồi: "Chuyện lương đi làm với công chức thì bên cháu lo, nhưng giải quyết chế độ lương hưu hàng tháng là của Bảo hiểm xã hội Việt Nam — từ 2025 trực thuộc Bộ Tài chính cụ Hảo ạ!"',
        badgeTitle: 'Xin Lương Hưu Ở Sở Nội Vụ',
        punchlineTip: 'BHXH Việt Nam (lương hưu, thai sản, BHYT) trực thuộc Bộ Tài chính, không phải Bộ Nội vụ.',
        effectType: 'paper-fly',
      },
      BYT: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Y tế giải thích nhẹ: "Cụ có đóng BHXH 16 năm rồi thì được hưởng lương hưu ở Bảo hiểm xã hội (Bộ Tài chính) cao hơn nhiều cụ ơi! Bên Y tế tụi cháu chỉ lo trợ cấp hưu trí xã hội cho các cụ trên 75 tuổi không có lương hưu thôi ạ!"',
        badgeTitle: 'Nhầm Lương Hưu Với Trợ Cấp Xã Hội',
        punchlineTip: 'Lương hưu có đóng BHXH -> BHXH (Bộ Tài chính); Trợ cấp hưu trí xã hội (không lương hưu) -> Bộ Y tế.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['lương hưu', 'BHXH Việt Nam', '15 năm BHXH', 'luật 2025', 'BTC'],
  },
  {
    id: 104,
    code: 'HS-104',
    chapter: 4,
    title: 'Công ty trừ 10,5% lương hàng tháng nhưng trốn đóng BHXH cả năm',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Duy Khánh',
      age: 32,
      job: 'Tài xế giao nhận hàng hóa',
      avatar: '📱',
      hometown: 'Phường Quy Nhơn, tỉnh Gia Lai',
      currentResidence: 'Phường Tân Phú, TP. Hồ Chí Minh',
      incidentLocation: 'Công ty giao nhận tại Phường Tân Phú, TP. Hồ Chí Minh',
    },
    situation:
      'Hàng tháng trên phiếu lương của anh Khánh đều bị công ty khấu trừ đều đặn 10,5% tiền đóng BHXH, BHYT, BHTN. Tuy nhiên, khi mở ứng dụng VssID kiểm tra để đi khám bệnh, anh tá hỏa thấy công ty nợ và trốn đóng BHXH suốt 11 tháng qua khiến thẻ BHYT bị khóa! Anh Khánh gửi đơn tố cáo hành vi trốn đóng BHXH này tới cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cơ quan Bảo hiểm xã hội quản lý thu của doanh nghiệp (BHXH Việt Nam — trực thuộc Bộ Tài chính)',
      escalationPath: [
        'Chụp màn hình quá trình đóng trên app VssID và phiếu lương bị khấu trừ rồi gửi đơn tố cáo tới cơ quan BHXH nơi công ty đăng ký đóng',
        'Cơ quan BHXH tiến hành thanh tra chuyên ngành đóng BHXH, lập biên bản xử phạt và tính tiền chậm đóng (0,03%/ngày theo Luật BHXH 2024)',
        'Trường hợp cố tình trốn đóng kéo dài có dấu hiệu tội phạm (Điều 216 BLHS), BHXH chuyển hồ sơ sang Cơ quan Công an khởi tố',
      ],
      documents: [
        'Đơn tố cáo hành vi trốn đóng / chậm đóng BHXH, BHYT',
        'Ảnh chụp màn hình app VssID thể hiện thời gian bị gián đoạn đóng',
        'Hợp đồng lao động và các phiếu lương hàng tháng có dòng khấu trừ 10,5% BHXH',
      ],
      explanation:
        'Bảo hiểm xã hội Việt Nam (trực thuộc Bộ Tài chính từ 01/03/2025) có chức năng quản lý thu, kiểm tra và thanh tra chuyên ngành đóng BHXH, BHYT, BHTN, xử phạt và truy thu doanh nghiệp nợ/trốn đóng bảo hiểm.',
      lawNote2025:
        'Theo NĐ 29/2025/NĐ-CP & Luật BHXH 2024 (hiệu lực 01/07/2025), cơ quan BHXH trực thuộc Bộ Tài chính siết chặt chế tài phạt 0,03%/ngày và cấm xuất cảnh với chủ doanh nghiệp cố tình trốn đóng BHXH.',
    },
    customWrongReactions: {
      BNV: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Nội vụ giải thích: "Nếu công ty nợ lương thì báo bên em, còn chuyện khấu trừ lương mà trốn đóng BHXH làm khóa thẻ BHYT thì cơ quan thanh tra chuyên ngành thu là Bảo hiểm xã hội Việt Nam (trực thuộc Bộ Tài chính) anh Khánh nhé!"',
        badgeTitle: 'Tố Cáo Trốn Đóng BHXH Nhầm Cửa',
        punchlineTip: 'Quản lý thu, kiểm tra doanh nghiệp trốn đóng BHXH thuộc BHXH Việt Nam (Bộ Tài chính).',
        effectType: 'stamp-reject',
      },
      BCA: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công an nói rõ: "Muốn khởi tố tội trốn đóng BHXH thì trước tiên anh gửi đơn cho cơ quan Bảo hiểm xã hội (Bộ Tài chính) xuống thanh tra, ra quyết định xử phạt và chốt số tiền trốn đóng rồi chuyển hồ sơ sang tụi em xử lý hình sự mới chặt chẽ nha!"',
        badgeTitle: 'Gọi Hình Sự Trước Khi Kiểm Toán Sổ BHXH',
        punchlineTip: 'Cơ quan BHXH (Bộ Tài chính) là đầu mối thanh tra chuyên ngành đóng BHXH.',
        effectType: 'whistle-shake',
      },
    },
    tags: ['trốn đóng BHXH', 'VssID', 'khấu trừ lương', 'luật 2025', 'BTC'],
  },
  {
    id: 105,
    code: 'HS-105',
    chapter: 4,
    title: 'Công ty cũ chây ì 2 tháng không chịu chốt sổ BHXH',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Võ Thị Hồng Gấm',
      age: 29,
      job: 'Nhân viên thiết kế nội thất',
      avatar: '📘',
      hometown: 'Phường Mỹ Tho, tỉnh Đồng Tháp',
      currentResidence: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
      incidentLocation: 'Công ty cũ tại Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Gấm đã báo trước 30 ngày, bàn giao công việc đầy đủ và nhận Quyết định thôi việc gần 2 tháng nay nhưng công ty cũ vẫn viện đủ lý do không báo giảm lao động và không chốt sổ BHXH khiến chị không thể làm thủ tục trợ cấp thất nghiệp. Chị gửi đơn đề nghị cơ quan nào xác nhận thời gian đóng và buộc công ty chốt sổ BHXH?',
    primaryAgencies: ['BTC'],
    acceptableAlternate: ['BNV'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cơ quan Bảo hiểm xã hội quản lý đơn vị cũ (BHXH Việt Nam — trực thuộc Bộ Tài chính)',
      escalationPath: [
        'Nộp đơn kiến nghị kèm Quyết định nghỉ việc tại cơ quan BHXH nơi công ty cũ đăng ký tham gia bảo hiểm',
        'Cơ quan BHXH đôn đốc doanh nghiệp báo giảm, đồng thời hỗ trợ xác nhận thời gian đóng đến thời điểm doanh nghiệp đã nộp đủ tiền (tách sổ trong trường hợp công ty nợ đóng)',
        'Nhận tờ rời chốt sổ BHXH (hoặc dữ liệu điện tử trên VssID) để kịp hạn 3 tháng hưởng trợ cấp thất nghiệp',
      ],
      documents: [
        'Đơn đề nghị hỗ trợ chốt sổ BHXH',
        'Quyết định thôi việc / Thỏa thuận chấm dứt HĐLĐ bản chính hoặc bản sao chứng thực',
        'Mã số BHXH, tờ bìa sổ BHXH (nếu đang giữ) và CCCD',
      ],
      explanation:
        'Việc báo giảm, xác nhận tờ rời chốt sổ BHXH (kể cả cơ chế xác nhận chốt sổ đến thời điểm đã đóng khi công ty chây ì/nợ đọng) do cơ quan Bảo hiểm xã hội (trực thuộc Bộ Tài chính từ 2025) trực tiếp thực hiện.',
      lawNote2025:
        'BHXH Việt Nam trực thuộc Bộ Tài chính từ 01/03/2025 (NĐ 29/2025/NĐ-CP & QĐ 391/QĐ-BTC).',
    },
    tags: ['chốt sổ BHXH', 'báo giảm', 'BHXH', 'BTC'],
  },
  {
    id: 106,
    code: 'HS-106',
    chapter: 4,
    title: 'Làm hồ sơ nhận tiền chế độ thai sản sau khi sinh con',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Thanh Mai',
      age: 27,
      job: 'Nhân viên kinh doanh vừa sinh bé đầu lòng',
      avatar: '👶',
      hometown: 'Phường Đồng Hới, tỉnh Quảng Trị',
      currentResidence: 'Phường Thanh Khê, TP. Đà Nẵng',
    },
    situation:
      'Chị Mai đã đóng BHXH liên tục 14 tháng rồi xin nghỉ trước ngày sinh 1 tháng (đủ điều kiện đóng từ 6 tháng trong 12 tháng trước khi sinh). Vừa sinh em bé xong và đã có Giấy khai sinh của con, chị Mai tự nộp hồ sơ giải quyết nhận tiền chế độ thai sản (6 tháng lương bình quân + trợ cấp một lần) tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Cơ quan Bảo hiểm xã hội nơi cư trú (hoặc nộp trực tuyến qua Cổng DVC BHXH / VssID)',
      escalationPath: [
        'Chuẩn bị bản sao Giấy khai sinh của con và sổ BHXH đã chốt thời gian đóng',
        'Nộp hồ sơ trực tiếp tại cơ quan BHXH nơi thường trú/tạm trú hoặc qua Cổng Dịch vụ công Quốc gia',
        'Trong vòng 03 ngày làm việc, cơ quan BHXH (Bộ Tài chính) chuyển thẳng tiền chế độ thai sản vào tài khoản ngân hàng của chị Mai',
      ],
      documents: [
        'Sổ BHXH (hoặc mã số BHXH đã chốt quá trình đóng)',
        'Bản sao Giấy khai sinh hoặc Giấy chứng sinh của em bé',
        'CCCD và thông tin tài khoản ngân hàng chính chủ',
      ],
      explanation:
        'Chế độ ốm đau, thai sản được chi trả từ Quỹ Bảo hiểm xã hội do hệ thống BHXH Việt Nam (trực thuộc Bộ Tài chính từ 2025) trực tiếp xét duyệt và chuyển tiền — người lao động đã nghỉ việc trước khi sinh có thể tự nộp hồ sơ ngay tại cơ quan BHXH nơi cư trú hoặc online!',
      lawNote2025:
        'Cơ quan Bảo hiểm xã hội nay trực thuộc Bộ Tài chính (NĐ 29/2025/NĐ-CP). Lưu ý người đang đi làm thì nộp giấy khai sinh cho phòng nhân sự công ty gửi BHXH.',
    },
    customWrongReactions: {
      BYT: {
        npcMood: 'laughing',
        dialogue:
          'Cô hộ sinh Sở Y tế chúc mừng: "Chúc mừng mẹ tròn con vuông nhé! Bệnh viện bên em chỉ cấp Giấy chứng sinh thôi, còn tiền trợ cấp thai sản 6 tháng thì chị Mai nộp hồ sơ sang Bảo hiểm xã hội (Bộ Tài chính) để họ chuyển khoản nha!"',
        badgeTitle: 'Đòi Tiền Thai Sản Ở Phòng Hộ Sinh',
        punchlineTip: 'Bệnh viện (Bộ Y tế) chỉ cấp Giấy chứng sinh; Tiền thai sản do BHXH (Bộ Tài chính) chi trả.',
        effectType: 'confetti-oops',
      },
      BNV: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Nội vụ cười hiền: "Quyền được nghỉ thai sản 6 tháng nằm trong Luật Lao động bên em, nhưng nơi cầm quỹ và chuyển tiền thai sản vào thẻ ATM cho chị là Bảo hiểm xã hội (Bộ Tài chính) chị Mai nhé!"',
        badgeTitle: 'Xin Tiền Bỉm Sữa Ở Sở Nội Vụ',
        punchlineTip: 'Chi trả tiền thai sản thuộc Bảo hiểm xã hội Việt Nam — Bộ Tài chính.',
        effectType: 'paper-fly',
      },
    },
    tags: ['chế độ thai sản', 'sinh con', 'BHXH', 'luật 2025', 'BTC'],
  },
  {
    id: 107,
    code: 'HS-107',
    chapter: 4,
    title: 'Làm thủ tục rút BHXH một lần tại nơi đang tạm trú',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đặng Quốc Tuấn',
      age: 34,
      job: 'Lao động tự do (đóng BHXH từ năm 2018)',
      avatar: '💳',
      hometown: 'Xã Thạch Hà, tỉnh Hà Tĩnh',
      currentResidence: 'Phường Biên Hòa, tỉnh Đồng Nai',
    },
    situation:
      'Anh Tuấn bắt đầu tham gia BHXH từ năm 2018 (trước mốc 01/07/2025), đã nghỉ việc ở công ty và ngừng đóng BHXH hơn 14 tháng. Do cần tiền gấp xoay xở chữa bệnh cho bố, anh quyết định làm hồ sơ rút BHXH một lần. Anh có phải lặn lội về tận quê Hà Tĩnh không, và hồ sơ này nộp tới cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Cơ quan Bảo hiểm xã hội nơi đang tạm trú (Đồng Nai) hoặc nơi thường trú (Hà Tĩnh) đều được',
      escalationPath: [
        'Kiểm tra lại sổ BHXH bản chính kèm đầy đủ các tờ rời quá trình đóng',
        'Nộp hồ sơ đề nghị hưởng BHXH một lần trực tiếp tại cơ quan BHXH nơi tạm trú tại Đồng Nai (hoặc nộp trực tuyến qua Cổng DVCQG)',
        'Nhận tiền BHXH một lần chuyển khoản trong khoảng 05 ngày làm việc kể từ ngày nộp đủ hồ sơ hợp lệ',
      ],
      documents: [
        'Đơn đề nghị hưởng BHXH một lần (Mẫu số 14-HSB)',
        'Bản chính Sổ BHXH và tất cả các tờ rời quá trình đóng',
        'CCCD / VNeID định danh mức 2 (có thông tin tạm trú/cư trú)',
      ],
      explanation:
        'Rút BHXH một lần do cơ quan Bảo hiểm xã hội (trực thuộc Bộ Tài chính từ 2025) giải quyết, và người dân ĐƯỢC PHÉP nộp tại cơ quan BHXH nơi tạm trú hoặc nơi thường trú bất kỳ — không cần phải tốn công về tận quê!',
      lawNote2025:
        'Lưu ý Luật BHXH 2024 (hiệu lực 01/07/2025): Người đã tham gia BHXH TRƯỚC ngày 01/07/2025 sau 12 tháng nghỉ việc chưa đóng đủ 20 năm vẫn được rút BHXH 1 lần; người bắt đầu tham gia TỪ 01/07/2025 trở đi chỉ được rút trong các trường hợp đặc biệt (định cư nước ngoài, bệnh hiểm nghèo, đủ tuổi hưu nhưng thiếu năm đóng...).',
    },
    tags: ['rút BHXH 1 lần', 'tạm trú', 'Luật BHXH 2024', 'BTC'],
  },
  {
    id: 108,
    code: 'HS-108',
    chapter: 4,
    title: 'Gia hạn và mua mới thẻ Bảo hiểm y tế (BHYT) hộ gia đình',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Cô Lê Thị Thanh Nga',
      age: 51,
      job: 'Bán bún bò tại nhà',
      avatar: '🪪',
      hometown: 'Phường Phú Xuân, TP. Huế',
      currentResidence: 'Phường Phú Xuân, TP. Huế',
    },
    situation:
      'Gia đình cô Nga có 4 người làm buôn bán tự do, thẻ Bảo hiểm y tế (BHYT) hộ gia đình sắp hết hạn vào cuối tháng này. Cô muốn gia hạn cả 4 thẻ cùng lúc để được hưởng ưu đãi giảm trừ mức đóng từ thành viên thứ hai trở đi và giữ mốc 5 năm liên tục thì nộp tiền/làm thủ tục qua hệ thống của Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cơ quan BHXH cơ sở / Tổ chức dịch vụ thu BHYT (bưu điện, UBND phường) hoặc gia hạn trực tuyến qua Cổng DVCQG / App ngân hàng',
      escalationPath: [
        'Gia hạn trực tuyến cực nhanh qua Cổng DVCQG, ứng dụng VssID hoặc app ngân hàng (chỉ cần nhập mã số thẻ BHYT)',
        'Hoặc đến Tổ chức dịch vụ thu BHXH/BHYT tại phường để đăng ký mua mới/gia hạn theo hộ gia đình giảm mức đóng',
        'Kiểm tra giá trị sử dụng thẻ BHYT mới trên VNeID/VssID để dùng đi khám chữa bệnh ngay bằng CCCD gắn chip',
      ],
      documents: [
        'Mã số BHXH / số thẻ BHYT cũ của từng thành viên',
        'CCCD / thông tin cư trú hộ gia đình trên VNeID để được hưởng mức giảm trừ (thành viên thứ 2 đóng 70%, thứ 3 đóng 60%, thứ 4 đóng 50%)',
      ],
      explanation:
        'Bẫy chữ cực nhiều người dính: Dù mang tên "Bảo hiểm y tế" nhưng Bộ Y tế chỉ ban hành chính sách khám chữa bệnh, còn việc bán thẻ, thu phí, gia hạn, phát hành và quản lý quỹ BHYT thuộc hoàn toàn về Bảo hiểm xã hội Việt Nam — trực thuộc Bộ Tài chính từ năm 2025!',
      lawNote2025:
        'Từ 01/03/2025, BHXH Việt Nam (quản lý thu & cấp thẻ BHYT) trực thuộc Bộ Tài chính theo NĐ 29/2025/NĐ-CP.',
    },
    customWrongReactions: {
      BYT: {
        npcMood: 'laughing',
        dialogue:
          'Bác sĩ Sở Y tế bật cười: "Cô Nga thấy chữ Y tế trên thẻ nên phi thẳng qua đây hả? Bên Y tế tụi cháu chỉ khám chữa bệnh thôi, còn thu tiền, cấp và gia hạn thẻ BHYT hộ gia đình là của Bảo hiểm xã hội (thuộc Bộ Tài chính) cô nha!"',
        badgeTitle: 'Ra Bệnh Viện Mua Thẻ BHYT',
        punchlineTip: 'Khám chữa bệnh -> Bộ Y tế; Thu phí, cấp & gia hạn thẻ BHYT -> BHXH Việt Nam (Bộ Tài chính).',
        effectType: 'confetti-oops',
      },
      BNV: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu: "Gia hạn thẻ BHYT hộ gia đình cô ra đại lý thu BHXH hoặc bấm app ngân hàng nộp cho Bảo hiểm xã hội (Bộ Tài chính) giúp cháu nhé, Sở Nội vụ không phát hành thẻ BHYT ạ!"',
        badgeTitle: 'Mua Thẻ BHYT Tại Sở Nội Vụ',
        punchlineTip: 'Cấp, gia hạn thẻ BHYT thuộc Bảo hiểm xã hội (Bộ Tài chính).',
        effectType: 'paper-fly',
      },
    },
    tags: ['gia hạn BHYT', 'thẻ BHYT hộ gia đình', 'bẫy Y tế', 'luật 2025', 'BTC'],
  },
  {
    id: 109,
    code: 'HS-109',
    chapter: 4,
    title: 'Tự quyết toán và xin hoàn thuế TNCN nộp thừa qua eTax Mobile',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Phạm Minh Khoa',
      age: 30,
      job: 'Lập trình viên nhận thêm dự án freelance',
      avatar: '🧾',
      hometown: 'Phường Bến Thành, TP. Hồ Chí Minh',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
    },
    situation:
      'Ngoài lương cố định tại công ty phần mềm, năm ngoái anh Khoa nhận thêm 2 dự án freelance và bị đối tác khấu trừ 10% thuế vãng lai. Sau khi tổng hợp lại tổng thu nhập và mức giảm trừ bản thân, anh tính ra mình nộp thừa gần 9 triệu đồng thuế Thu nhập cá nhân (TNCN). Anh nộp hồ sơ hoàn thuế TNCN tới cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Ứng dụng eTax Mobile / Cổng Thuế điện tử (Cục Thuế — Bộ Tài chính)',
      escalationPath: [
        'Tập hợp chứng từ khấu trừ thuế TNCN điện tử từ công ty và các đơn vị thuê freelance',
        'Đăng nhập app eTax Mobile (bằng tài khoản VNeID mức 2), kiểm tra Tờ khai quyết toán thuế gợi ý tự động và nhấn nộp hồ sơ hoàn thuế',
        'Cơ quan Thuế đối soát tự động và chuyển tiền hoàn thuế TNCN thẳng về tài khoản ngân hàng liên kết',
      ],
      documents: [
        'Tài khoản VNeID mức 2 / tài khoản eTax Mobile',
        'Chứng từ khấu trừ thuế TNCN điện tử của tất cả các nguồn thu nhập trong năm',
        'Thông tin tài khoản ngân hàng chính chủ để nhận tiền hoàn thuế',
      ],
      explanation:
        'Quyết toán và hoàn thuế Thu nhập cá nhân (TNCN) thuộc thẩm quyền của ngành Thuế (Cục Thuế / Đội Thuế trực thuộc Bộ Tài chính). Hiện nay cá nhân có thể nộp hồ sơ hoàn thuế tự động hoàn toàn trực tuyến trên eTax Mobile.',
      lawNote2025:
        'Từ năm 2025, ngành Thuế triển khai mạnh tính năng hoàn thuế TNCN tự động qua eTax Mobile và sắp xếp tinh gọn hệ thống thành Cục Thuế — Chi cục Thuế khu vực — Đội Thuế trực thuộc Bộ Tài chính.',
    },
    tags: ['hoàn thuế TNCN', 'eTax Mobile', 'quyết toán thuế', 'BTC'],
  },
  {
    id: 110,
    code: 'HS-110',
    chapter: 4,
    title: 'Đăng ký người phụ thuộc để giảm trừ gia cảnh thuế TNCN',
    difficulty: 'basic',
    persona: {
      name: 'Chị Tạ Thị Bích Phương',
      age: 33,
      job: 'Trưởng phòng nhân sự',
      avatar: '👩‍👧',
      hometown: 'Phường Hải An, TP. Hải Phòng',
      currentResidence: 'Phường Hải An, TP. Hải Phòng',
    },
    situation:
      'Chị Phương vừa sinh bé thứ hai và đang trực tiếp nuôi dưỡng mẹ già 70 tuổi không có lương hưu. Chị muốn đăng ký mã số người phụ thuộc cho cả con nhỏ và mẹ để được giảm trừ gia cảnh hàng tháng khi tính thuế Thu nhập cá nhân. Thủ tục đăng ký người phụ thuộc này do cơ quan thuộc Bộ nào quản lý?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cơ quan Thuế (Bộ Tài chính) — nộp qua kế toán công ty hoặc tự đăng ký trên eTax Mobile / Cổng DVCQG',
      escalationPath: [
        'Chuẩn bị bản sao Giấy khai sinh của con và giấy tờ chứng minh mẹ hết tuổi lao động, không có thu nhập vượt chuẩn',
        'Nộp hồ sơ cho bộ phận kế toán công ty gửi Cơ quan Thuế (hoặc tự kê khai mẫu 07/ĐK-NPT trực tuyến)',
        'Sau khi Cơ quan Thuế cấp mã số người phụ thuộc thành công, chị được giảm trừ 4,4 triệu đồng/tháng cho mỗi người phụ thuộc',
      ],
      documents: [
        'Bản đăng ký người phụ thuộc giảm trừ gia cảnh',
        'Bản sao Giấy khai sinh của con nhỏ (dưới 18 tuổi)',
        'Bản sao CCCD của mẹ và giấy tờ chứng minh quan hệ mẹ con, tình trạng không có thu nhập',
      ],
      explanation:
        'Quản lý mã số thuế cá nhân và đăng ký người phụ thuộc giảm trừ gia cảnh thuộc chức năng của Cơ quan Thuế — trực thuộc Bộ Tài chính.',
    },
    tags: ['người phụ thuộc', 'giảm trừ gia cảnh', 'thuế TNCN', 'BTC'],
  },
  {
    id: 111,
    code: 'HS-111',
    chapter: 4,
    title: 'Gộp 2 sổ BHXH bị trùng mã số ở hai tỉnh khác nhau',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Anh Ngô Văn Dũng',
      age: 37,
      job: 'Kỹ thuật viên bảo trì điện lạnh',
      avatar: '📚',
      hometown: 'Xã Nga Sơn, tỉnh Thanh Hóa',
      currentResidence: 'Phường Bắc Giang, tỉnh Bắc Ninh',
    },
    situation:
      'Hồi trẻ đi làm ở TP.HCM anh Dũng dùng CMND 9 số cũ nên được cấp một sổ BHXH; sau ra Bắc Ninh làm bằng CCCD 12 số lại vô tình bị công ty mới cấp thêm một mã số BHXH khác. Nay anh muốn gộp 2 sổ làm một và chỉnh lại ngày sinh sai trên app VssID để không mất 4 năm đóng bảo hiểm thì liên hệ cơ quan nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Cơ quan Bảo hiểm xã hội nơi đang đóng BHXH hoặc nơi cư trú (BHXH Việt Nam — trực thuộc Bộ Tài chính)',
      escalationPath: [
        'Tập hợp cả 2 cuốn sổ BHXH (cùng toàn bộ tờ rời) và điền Tờ khai tham gia, điều chỉnh thông tin BHXH (Mẫu TK1-TS)',
        'Nộp qua công ty đang làm việc hoặc nộp trực tiếp tại cơ quan BHXH nơi cư trú / qua Cổng DVC BHXH',
        'Cơ quan BHXH rà soát, gộp toàn bộ thời gian đóng không trùng vào một mã số duy nhất (và hoàn tiền nếu có tháng đóng trùng)',
      ],
      documents: [
        'Tờ khai TK1-TS đề nghị gộp sổ BHXH và điều chỉnh thông tin nhân thân',
        'Cả 02 bản chính Sổ BHXH kèm đầy đủ tờ rời quá trình đóng',
        'CCCD gắn chip và Giấy khai sinh (nếu sửa sai ngày tháng năm sinh)',
      ],
      explanation:
        'Cấp lại, điều chỉnh thông tin nhân thân, đồng bộ dữ liệu VssID và gộp nhiều sổ BHXH bị trùng mã số thuộc thẩm quyền của cơ quan Bảo hiểm xã hội — trực thuộc Bộ Tài chính từ 2025.',
      lawNote2025:
        'Theo NĐ 29/2025/NĐ-CP & QĐ 391/QĐ-BTC, toàn bộ hệ thống BHXH Việt Nam trực thuộc Bộ Tài chính.',
    },
    tags: ['gộp sổ BHXH', 'trùng mã số', 'điều chỉnh VssID', 'BTC'],
  },
  {
    id: 112,
    code: 'HS-112',
    chapter: 4,
    title: 'Làm thủ tục nhận trợ cấp mai táng và tử tuất của người hưởng lương hưu',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trịnh Minh Hiếu',
      age: 44,
      job: 'Thợ mộc',
      avatar: '🕯️',
      hometown: 'Phường Hạc Thành, tỉnh Thanh Hóa',
      currentResidence: 'Phường Hạc Thành, tỉnh Thanh Hóa',
    },
    situation:
      'Bố anh Hiếu là cán bộ nhà máy đường nghỉ hưu hưởng lương hưu hàng tháng vừa qua đời vì tuổi cao sức yếu. Sau khi làm Giấy khai tử ở UBND phường xong, anh Hiếu muốn làm thủ tục nhận tiền trợ cấp mai táng (10 lần mức tham chiếu) và trợ cấp tuất hàng tháng cho mẹ già ở nhà thì nộp hồ sơ tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'THUONG_TRU',
      firstStop: 'Cơ quan Bảo hiểm xã hội nơi bố anh Hiếu đang nhận lương hưu (BHXH Việt Nam — trực thuộc Bộ Tài chính)',
      escalationPath: [
        'Làm thủ tục đăng ký khai tử tại UBND phường (có thể chọn dịch vụ công liên thông Khai tử — Xóa đăng ký thường trú — Trợ cấp mai táng)',
        'Nộp hồ sơ đề nghị hưởng chế độ tử tuất (trợ cấp mai táng + tuất hàng tháng/một lần) tới cơ quan BHXH quản lý sổ hưu',
        'Cơ quan BHXH xét duyệt và chi trả trợ cấp mai táng cùng chế độ tuất cho thân nhân đủ điều kiện',
      ],
      documents: [
        'Bản sao Trích lục khai tử / Giấy chứng tử',
        'Tờ khai của thân nhân (Mẫu 09-HSB)',
        'CCCD và tài khoản ngân hàng của người lo mai táng & thân nhân hưởng tuất',
      ],
      explanation:
        'Chế độ tử tuất (trợ cấp mai táng phí và trợ cấp tuất hàng tháng/một lần) dành cho người đang đóng BHXH hoặc đang hưởng lương hưu do Bảo hiểm xã hội Việt Nam (trực thuộc Bộ Tài chính từ 2025) giải quyết và chi trả từ Quỹ BHXH.',
      lawNote2025:
        'Lưu ý liên thông cực tiện: Người dân có thể đăng ký liên thông trực tuyến trên Cổng DVCQG để vừa khai tử (UBND xã/phường), vừa giải quyết trợ cấp mai táng với BHXH (Bộ Tài chính) chỉ trong một lần nộp!',
    },
    tags: ['trợ cấp mai táng', 'chế độ tử tuất', 'BHXH', 'luật 2025', 'BTC'],
  },
  {
    id: 113,
    code: 'HS-113',
    chapter: 4,
    title: 'Khiếu nại công ty bảo hiểm nhân thọ từ chối chi trả sai hợp đồng',
    difficulty: 'tricky',
    persona: {
      name: 'Chị Lương Thị Thảo',
      age: 36,
      job: 'Quản lý cửa hàng thời trang',
      avatar: '📑',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Chị Thảo tự trích lương mua thêm gói bảo hiểm nhân thọ thương mại kèm quyền lợi nằm viện phẫu thuật. Nay chị phẫu thuật ruột thừa đúng danh mục bảo hiểm nhưng công ty bảo hiểm viện lý do mập mờ, chậm trễ từ chối bồi thường dù chị đã kê khai sức khỏe trung thực. Chị muốn gửi đơn phản ánh, yêu cầu thanh tra giám sát doanh nghiệp bảo hiểm thương mại này tới cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    acceptableAlternate: ['TAND'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Quản lý, giám sát bảo hiểm — Bộ Tài chính (nếu muốn khởi kiện buộc bồi thường thì ra TAND khu vực)',
      escalationPath: [
        'Gửi văn bản khiếu nại chính thức tới tổng đài/trụ sở công ty bảo hiểm yêu cầu trả lời bằng văn bản có căn cứ điều khoản',
        'Nếu công ty bảo hiểm trả lời sai quy định hoặc tư vấn gian dối, gửi đơn phản ánh kèm hợp đồng tới Cục Quản lý, giám sát bảo hiểm (Bộ Tài chính)',
        'Trường hợp tranh chấp quyền lợi tiền bồi thường không thương lượng được, khởi kiện dân sự tại Tòa án nhân dân khu vực',
      ],
      documents: [
        'Đơn phản ánh/khiếu nại doanh nghiệp kinh doanh bảo hiểm',
        'Bộ Hợp đồng bảo hiểm nhân thọ, biên lai đóng phí đầy đủ',
        'Hồ sơ bệnh án phẫu thuật và văn bản từ chối chi trả của công ty bảo hiểm',
      ],
      explanation:
        'Quản lý nhà nước, cấp phép và thanh tra giám sát toàn bộ các công ty bảo hiểm thương mại (bảo hiểm nhân thọ, bảo hiểm phi nhân thọ) là thẩm quyền của Cục Quản lý, giám sát bảo hiểm — trực thuộc Bộ Tài chính.',
    },
    customWrongReactions: {
      NHNN: {
        npcMood: 'awkward',
        dialogue:
          'Thanh tra Ngân hàng Nhà nước lắc đầu: "Khi nào nhân viên NGÂN HÀNG ép chị mua bảo hiểm lúc vay vốn thì tụi anh xử ngân hàng, còn bản thân công ty bảo hiểm nhân thọ từ chối bồi thường là do Cục Quản lý, giám sát bảo hiểm thuộc Bộ Tài chính quản lý chị Thảo nhé!"',
        badgeTitle: 'Nhầm Công Ty Bảo Hiểm Với Ngân Hàng',
        punchlineTip: 'Kinh doanh bảo hiểm nhân thọ/phi nhân thọ thuộc quản lý của Bộ Tài chính, không phải NHNN.',
        effectType: 'stamp-reject',
      },
      BYT: {
        npcMood: 'confused',
        dialogue:
          'Chuyên viên Y tế xua tay: "Bệnh viện mổ ruột thừa xong xuôi có giấy ra viện đàng hoàng rồi chị ơi! Tranh chấp gói bảo hiểm nhân thọ thương mại chị gửi Cục Quản lý, giám sát bảo hiểm (Bộ Tài chính) hoặc kiện ra Tòa nhé!"',
        badgeTitle: 'Đòi Tiền Bảo Hiểm Nhân Thọ Ở Sở Y Tế',
        punchlineTip: 'Giám sát doanh nghiệp bảo hiểm nhân thọ thuộc Bộ Tài chính.',
        effectType: 'paper-fly',
      },
    },
    tags: ['bảo hiểm nhân thọ', 'bảo hiểm thương mại', 'Cục QLBH', 'BTC'],
  },

  // ========================
  // NHÓM MULTI LIÊN NGÀNH (114 -> 120)
  // ========================
  {
    id: 114,
    code: 'HS-114',
    chapter: 4,
    title: 'Công ty vừa nợ lương 4 tháng vừa trốn đóng BHXH nửa năm',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Dương Quốc Việt',
      age: 34,
      job: 'Nhân viên điều phối kho vận',
      avatar: '📦',
      hometown: 'Phường Thái Nguyên, tỉnh Thái Nguyên',
      currentResidence: 'Phường Long Biên, TP. Hà Nội',
      incidentLocation: 'Kho vận công ty tại Phường Long Biên, TP. Hà Nội',
    },
    situation:
      'Hơn 50 nhân viên công ty logistics nơi anh Việt làm việc rơi vào cảnh khốn đốn: doanh nghiệp vừa nợ 4 tháng tiền lương không trả, vừa bị phát hiện đã trừ tiền bảo hiểm trên bảng lương nhưng trốn đóng BHXH suốt 8 tháng liền. Tập thể nhân viên cần đồng thời gửi đơn tới 2 Bộ/ngành nào để xử lý triệt để cả nợ lương lẫn trốn đóng BHXH?',
    primaryAgencies: ['BNV', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hà Nội (xử lý nợ lương) & Cơ quan BHXH quản lý đơn vị (thuộc Bộ Tài chính — truy thu BHXH)',
      escalationPath: [
        'Gửi đơn tố cáo hành vi nợ lương kéo dài tới Sở Nội vụ (Bộ Nội vụ) để thanh tra lao động xử phạt và buộc trả lương',
        'Đồng thời gửi đơn tố cáo hành vi khấu trừ lương nhưng trốn đóng BHXH tới cơ quan BHXH (Bộ Tài chính) để thanh tra chuyên ngành, tính phạt chậm đóng và buộc khắc phục',
        'Nếu chủ doanh nghiệp vẫn cố tình chây ì, công nhân giữ kết luận thanh tra khởi kiện tại TAND khu vực hoặc đề nghị chuyển Công an xem xét tội trốn đóng BHXH',
      ],
      documents: [
        'Đơn tố cáo tập thể của người lao động kèm danh sách chữ ký',
        'Hợp đồng lao động, bảng tính lương, sao kê ngân hàng chứng minh nợ lương 4 tháng',
        'Ảnh chụp ứng dụng VssID thể hiện doanh nghiệp nợ/trốn đóng BHXH 8 tháng',
      ],
      explanation:
        'Sau sắp xếp bộ máy 2025, quyền lợi người đi làm chia rạch ròi 2 đầu mối: Bộ Nội vụ (Sở Nội vụ) thanh tra vi phạm tiền lương, nợ lương; còn Bộ Tài chính (BHXH Việt Nam) thanh tra chuyên ngành, truy thu tiền doanh nghiệp trốn đóng BHXH!',
      lawNote2025:
        'Cặp phối hợp kinh điển sau 01/03/2025: Tiền lương/Lao động -> Bộ Nội vụ (NĐ 25/2025); Thu & chốt BHXH -> Bộ Tài chính (NĐ 29/2025).',
    },
    tags: ['liên ngành', 'nợ lương', 'trốn đóng BHXH', 'luật 2025', 'BNV', 'BTC'],
  },
  {
    id: 115,
    code: 'HS-115',
    chapter: 4,
    title: 'Làm trọn quy trình hưởng & nhận tiền Bảo hiểm thất nghiệp',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Phương Thảo',
      age: 31,
      job: 'Kỹ sư kiểm thử phần mềm bị cắt giảm nhân sự',
      avatar: '🔄',
      hometown: 'Phường Quy Nhơn, tỉnh Gia Lai',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Bị cắt giảm nhân sự sau 5 năm cống hiến, Phương Thảo muốn nắm chắc trọn quy trình hưởng Bảo hiểm thất nghiệp từ đầu tới cuối: một bên tiếp nhận hồ sơ, tư vấn tìm việc và ra Quyết định hưởng trợ cấp thất nghiệp; một bên cầm quỹ và trực tiếp chuyển tiền trợ cấp thất nghiệp hàng tháng vào tài khoản. Đó là sự phối hợp của 2 Bộ nào?',
    primaryAgencies: ['BNV', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Trung tâm Dịch vụ việc làm (Sở Nội vụ — Bộ Nội vụ) liên thông sang Cơ quan BHXH (Bộ Tài chính)',
      escalationPath: [
        'Bước 1: Nộp hồ sơ đề nghị hưởng trợ cấp thất nghiệp tại Trung tâm Dịch vụ việc làm thuộc Sở Nội vụ (Bộ Nội vụ) trong vòng 3 tháng sau khi nghỉ việc',
        'Bước 2: Sở Nội vụ thẩm định và ban hành Quyết định hưởng trợ cấp thất nghiệp, gửi dữ liệu liên thông sang cơ quan BHXH',
        'Bước 3: Cơ quan BHXH (thuộc Bộ Tài chính) căn cứ Quyết định để trực tiếp chuyển khoản tiền trợ cấp thất nghiệp hàng tháng vào tài khoản cá nhân',
      ],
      documents: [
        'Đơn đề nghị hưởng trợ cấp thất nghiệp',
        'Quyết định thôi việc / văn bản chấm dứt HĐLĐ',
        'Sổ BHXH đã chốt thời gian đóng bảo hiểm thất nghiệp và số tài khoản ngân hàng',
      ],
      explanation:
        'Bảo hiểm thất nghiệp là quy trình "song kiếm hợp bích" chuẩn mực nhất giữa 2 Bộ từ năm 2025: Bộ Nội vụ (Trung tâm Dịch vụ việc làm trực thuộc Sở Nội vụ) xét duyệt hồ sơ, ra Quyết định hưởng và tư vấn việc làm; còn Bộ Tài chính (BHXH Việt Nam) giữ quỹ và trực tiếp chi trả tiền trợ cấp!',
      lawNote2025:
        'Phân tách cực rõ từ 01/03/2025: Ra Quyết định hưởng BHTN thuộc Sở Nội vụ (BNV) — Chi trả tiền BHTN thuộc BHXH (BTC).',
    },
    tags: ['liên ngành', 'bảo hiểm thất nghiệp', 'Trung tâm DVVL', 'BHXH', 'BNV', 'BTC'],
  },
  {
    id: 116,
    code: 'HS-116',
    chapter: 4,
    title: 'Tai nạn lao động nặng cần điều tra an toàn & giám định thương tật',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Phan Văn Hùng',
      age: 38,
      job: 'Công nhân xưởng chế biến gỗ',
      avatar: '🩹',
      hometown: 'Xã Tân Uyên, TP. Hồ Chí Minh',
      currentResidence: 'Xã Tân Uyên, TP. Hồ Chí Minh',
      incidentLocation: 'Nhà máy chế biến gỗ tại Xã Tân Uyên, TP. Hồ Chí Minh',
    },
    situation:
      'Trong ca đêm, máy cưa gỗ bị bung lưỡi cắt nặng vào bàn tay phải khiến anh Hùng đứt gân phải mổ cấp cứu. Để làm rõ trách nhiệm an toàn lao động của xưởng VÀ xác định phần trăm suy giảm khả năng lao động làm căn cứ hưởng bồi thường/trợ cấp tai nạn lao động, hồ sơ của anh cần sự vào cuộc của 2 Bộ/ngành nào?',
    primaryAgencies: ['BNV', 'BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ (Đoàn điều tra tai nạn lao động) & Hội đồng Giám định y khoa (Sở Y tế)',
      escalationPath: [
        'Doanh nghiệp và gia đình khai báo tai nạn lao động nặng cho Sở Nội vụ (ngành Nội vụ) để lập Đoàn điều tra tai nạn lao động, kết luận lỗi an toàn và lập Biên bản điều tra TNLĐ',
        'Sau khi điều trị ổn định vết thương, anh Hùng nộp giấy giới thiệu đến Hội đồng Giám định y khoa (trực thuộc Sở Y tế — Bộ Y tế) khám giám định tỷ lệ % suy giảm khả năng lao động',
        'Dựa trên Biên bản điều tra TNLĐ và Biên bản Giám định y khoa (nếu suy giảm từ 5% trở lên), làm hồ sơ nhận bồi thường từ công ty và trợ cấp từ BHXH',
      ],
      documents: [
        'Biên bản khai báo & điều tra tai nạn lao động',
        'Giấy ra viện, tóm tắt hồ sơ bệnh án điều trị chấn thương bàn tay',
        'Giấy giới thiệu khám giám định mức suy giảm khả năng lao động',
      ],
      explanation:
        'Tai nạn lao động nặng đòi hỏi sự phối hợp chuyên môn bắt buộc giữa 2 ngành: Bộ Nội vụ (Sở Nội vụ chủ trì điều tra tai nạn lao động và thanh tra an toàn vệ sinh lao động) và Bộ Y tế (Hội đồng Giám định y khoa đánh giá tỷ lệ thương tật/suy giảm khả năng lao động).',
      lawNote2025:
        'Từ 2025, chức năng điều tra tai nạn lao động chuyển về Sở Nội vụ (Bộ Nội vụ); Hội đồng Giám định y khoa thuộc Sở Y tế (Bộ Y tế).',
    },
    tags: ['liên ngành', 'tai nạn lao động', 'giám định y khoa', 'ATVSLĐ', 'BNV', 'BYT'],
  },
  {
    id: 117,
    code: 'HS-117',
    chapter: 4,
    title: 'Đưa chuyên gia Hàn Quốc sang làm việc 2 năm (Work Permit + Thẻ tạm trú)',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Vũ Minh Ngọc',
      age: 32,
      job: 'Chuyên viên đối ngoại khu công nghiệp',
      avatar: '🛂',
      hometown: 'Phường Ngô Quyền, TP. Hải Phòng',
      currentResidence: 'Phường Ngô Quyền, TP. Hải Phòng',
      incidentLocation: 'Nhà máy linh kiện điện tử tại TP. Hải Phòng',
    },
    situation:
      'Nhà máy linh kiện điện tử của chị Ngọc chuẩn bị đón một chuyên gia kỹ thuật người Hàn Quốc sang làm việc toàn thời gian 2 năm tại Hải Phòng. Để chuyên gia này vừa được phép lao động hợp pháp, vừa được lưu trú dài hạn 2 năm không phải gia hạn visa liên tục, công ty cần lần lượt làm thủ tục tại 2 cơ quan thuộc 2 Bộ nào?',
    primaryAgencies: ['BNV', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ TP. Hải Phòng (xin Work Permit) → Phòng Quản lý Xuất nhập cảnh Công an TP. Hải Phòng (xin Thẻ tạm trú)',
      escalationPath: [
        'Bước 1: Nộp hồ sơ giải trình và xin cấp Giấy phép lao động (Work Permit) tại Sở Nội vụ (Bộ Nội vụ)',
        'Bước 2: Sau khi có Work Permit, nộp hồ sơ xin cấp Thẻ tạm trú ký hiệu LĐ2 có thời hạn đến 2 năm tại Phòng Quản lý Xuất nhập cảnh (Công an TP — Bộ Công an)',
        'Bước 3: Khai báo tạm trú trực tuyến cho chuyên gia tại nơi lưu trú theo quy định',
      ],
      documents: [
        'Hồ sơ đề nghị cấp Giấy phép lao động (bằng cấp, kinh nghiệm, khám sức khỏe, lý lịch tư pháp)',
        'Hộ chiếu bản gốc còn hạn, visa nhập cảnh đúng mục đích lao động và Giấy phép lao động đã cấp',
        'Công văn bảo lãnh xin cấp Thẻ tạm trú (Mẫu NA6, NA8) của công ty',
      ],
      explanation:
        'Chuyên gia nước ngoài làm việc dài hạn tại Việt Nam luôn cần đủ bộ đôi giấy tờ từ 2 Bộ: Bộ Nội vụ (Sở Nội vụ cấp Giấy phép lao động — Work Permit) và Bộ Công an (Phòng Quản lý Xuất nhập cảnh cấp Thẻ tạm trú diện lao động).',
      lawNote2025:
        'Từ 01/03/2025, Work Permit thuộc Sở Nội vụ (Bộ Nội vụ) thay cho Sở LĐ-TB&XH cũ; Thẻ tạm trú giữ nguyên tại Công an (Bộ Công an).',
    },
    tags: ['liên ngành', 'Work Permit', 'thẻ tạm trú', 'chuyên gia nước ngoài', 'BNV', 'BCA'],
  },
  {
    id: 118,
    code: 'HS-118',
    chapter: 4,
    title: 'Khám giám định bệnh bụi phổi nghề nghiệp & nhận tiền trợ cấp',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chú Lê Văn Dũng',
      age: 49,
      job: 'Công nhân mỏ đá 14 năm',
      avatar: '🫁',
      hometown: 'Xã Quảng Xương, tỉnh Thanh Hóa',
      currentResidence: 'Xã Quảng Xương, tỉnh Thanh Hóa',
      incidentLocation: 'Mỏ khai thác đá tại tỉnh Thanh Hóa',
    },
    situation:
      'Làm việc trong môi trường bụi đá suốt 14 năm, gần đây chú Dũng ho kéo dài, khó thở, phim chụp phổi nghi mắc bệnh bụi phổi silic nghề nghiệp. Để vừa được khám chẩn đoán bệnh nghề nghiệp, giám định tỷ lệ suy giảm khả năng lao động, vừa được xét chi trả tiền trợ cấp bệnh nghề nghiệp hàng tháng từ Quỹ bảo hiểm TNLĐ-BNN, chú phải làm việc với 2 Bộ/ngành nào?',
    primaryAgencies: ['BYT', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cơ sở khám bệnh nghề nghiệp / Hội đồng Giám định y khoa (Sở Y tế) → Cơ quan BHXH (Bộ Tài chính)',
      escalationPath: [
        'Khám phát hiện bệnh nghề nghiệp tại cơ sở y tế đủ điều kiện và giám định tỷ lệ % suy giảm khả năng lao động tại Hội đồng Giám định y khoa (thuộc Sở Y tế — Bộ Y tế)',
        'Nộp bộ hồ sơ gồm Biên bản đo kiểm môi trường lao động và Biên bản giám định y khoa sang cơ quan BHXH (thuộc Bộ Tài chính)',
        'Cơ quan BHXH xét duyệt và chi trả trợ cấp bệnh nghề nghiệp (một lần nếu suy giảm 5–30%, hàng tháng nếu từ 31% trở lên)',
      ],
      documents: [
        'Hồ sơ bệnh án khám bệnh nghề nghiệp và kết quả quan trắc môi trường lao động có yếu tố bụi silic',
        'Biên bản giám định mức suy giảm khả năng lao động của Hội đồng Giám định y khoa',
        'Sổ BHXH và văn bản đề nghị giải quyết chế độ bệnh nghề nghiệp',
      ],
      explanation:
        'Quy trình hưởng chế độ bệnh nghề nghiệp cần đủ 2 mảnh ghép từ 2 Bộ: Bộ Y tế (khám xác định bệnh trong danh mục bệnh nghề nghiệp và giám định % suy giảm khả năng lao động) và Bộ Tài chính (BHXH Việt Nam thẩm định hồ sơ và chi trả tiền trợ cấp từ Quỹ bảo hiểm TNLĐ-BNN).',
      lawNote2025:
        'Quỹ bảo hiểm tai nạn lao động — bệnh nghề nghiệp do BHXH Việt Nam trực thuộc Bộ Tài chính quản lý chi trả từ 01/03/2025.',
    },
    tags: ['liên ngành', 'bệnh nghề nghiệp', 'giám định y khoa', 'trợ cấp BHXH', 'BYT', 'BTC'],
  },
  {
    id: 119,
    code: 'HS-119',
    chapter: 4,
    title: 'Bị sa thải vô cớ: vừa tố cáo xử phạt công ty vừa kiện đòi bồi thường',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đinh Hoàng Sơn',
      age: 36,
      job: 'Trưởng phòng kinh doanh khu vực',
      avatar: '⚖️',
      hometown: 'Phường Nam Nha Trang, tỉnh Khánh Hòa',
      currentResidence: 'Phường Nam Nha Trang, tỉnh Khánh Hòa',
      incidentLocation: 'Trụ sở doanh nghiệp tại Phường Nam Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      'Chỉ vì mâu thuẫn cá nhân với phó giám đốc mới, anh Sơn bị công ty bất ngờ ban hành quyết định sa thải ngay trong ngày mà không hề tổ chức họp xử lý kỷ luật lao động và cũng không chứng minh được lỗi vi phạm. Anh Sơn vừa muốn cơ quan quản lý nhà nước thanh tra xử phạt hành vi vi phạm kỷ luật lao động của công ty, vừa muốn khởi kiện tuyên hủy quyết định sa thải và buộc công ty bồi thường 6 tháng tiền lương. Anh cần làm việc với 2 cơ quan thuộc lĩnh vực nào?',
    primaryAgencies: ['BNV', 'TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nội vụ tỉnh Khánh Hòa (xử phạt hành chính) & Tòa án nhân dân khu vực (khởi kiện hủy quyết định, đòi bồi thường)',
      escalationPath: [
        'Gửi đơn tố cáo sai phạm trình tự kỷ luật sa thải tới Sở Nội vụ (Bộ Nội vụ) để kiểm tra và xử phạt vi phạm hành chính doanh nghiệp',
        'Đồng thời nộp đơn khởi kiện vụ án tranh chấp lao động cá nhân về xử lý kỷ luật sa thải (không bắt buộc qua hòa giải) tại Tòa án nhân dân khu vực nơi công ty đặt trụ sở',
        'Tòa án xét xử tuyên hủy quyết định sa thải trái luật, buộc công ty nhận trở lại làm việc, trả lương những ngày không được làm việc và bồi thường ít nhất 2 tháng tiền lương',
      ],
      documents: [
        'Đơn tố cáo vi phạm pháp luật lao động (gửi Sở Nội vụ) và Đơn khởi kiện tranh chấp lao động (gửi TAND khu vực)',
        'Hợp đồng lao động, Quyết định sa thải bản chính và bảng lương 6 tháng gần nhất',
        'Tin nhắn, email chứng minh công ty không tổ chức họp kỷ luật đúng luật',
      ],
      explanation:
        'Cần phân biệt rạch ròi vai trò của 2 cơ quan: Sở Nội vụ (Bộ Nội vụ) có quyền thanh tra và xử phạt vi phạm hành chính công ty, NHƯNG chỉ Tòa án nhân dân khu vực mới có quyền xét xử tuyên hủy quyết định sa thải trái luật và ra bản án cưỡng chế công ty bồi thường tiền lương cho anh Sơn!',
      lawNote2025:
        'Từ 01/07/2025, tranh chấp sa thải trái luật khởi kiện tại Tòa án nhân dân khu vực (355 TAND khu vực); còn thanh tra lao động thuộc Sở Nội vụ (từ 01/03/2025).',
    },
    tags: ['liên ngành', 'sa thải trái luật', 'kiện đòi bồi thường', 'BNV', 'TAND'],
  },
  {
    id: 120,
    code: 'HS-120',
    chapter: 4,
    title: 'Bị công ty "ma" đánh cắp CCCD khai khống thu nhập 400 triệu trên eTax',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Minh Châu',
      age: 29,
      job: 'Kế toán viên ngân hàng',
      avatar: '🕵️‍♀️',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Công ty "ma" đăng ký trụ sở tại TP. Hồ Chí Minh',
    },
    situation:
      'Mở ứng dụng eTax Mobile làm thủ tục quyết toán thuế TNCN cuối năm, chị Châu chết đứng khi thấy một công ty xây dựng lạ hoắc ở tận TP.HCM (mà chị chưa từng đặt chân tới) đã tự ý dùng số CCCD và mã số thuế của chị để kê khai khống 400 triệu đồng tiền công nhân sự, khiến hệ thống báo chị bị truy thu thêm gần 45 triệu tiền thuế! Chị Châu cần gửi phản ánh và trình báo đồng thời tới 2 Bộ nào?',
    primaryAgencies: ['BTC', 'BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cơ quan Thuế (qua chức năng Phản ánh thu nhập trên eTax Mobile — Bộ Tài chính) & Cơ quan Công an (Bộ Công an)',
      escalationPath: [
        'Bấm gửi "Phản ánh thông tin thu nhập không chính xác" kèm cam kết không làm việc tại công ty lạ ngay trên eTax Mobile gửi Cơ quan Thuế (Bộ Tài chính) để xác minh gạch bỏ khoản thu nhập khống',
        'Đồng thời gửi đơn trình báo tới Cơ quan Công an (Công an phường nơi cư trú hoặc Phòng An ninh mạng/Cảnh sát kinh tế) về hành vi đánh cắp dữ liệu cá nhân CCCD và giả mạo chứng từ khống chi phí để trốn thuế',
        'Cơ quan Thuế phối hợp xử lý doanh nghiệp khai man chi phí và hoàn trả đúng số thuế TNCN hợp pháp cho chị Châu',
      ],
      documents: [
        'Ảnh chụp màn hình mục Tra cứu thông tin quyết toán trên app eTax Mobile thể hiện nguồn thu nhập khống',
        'Bản cam kết không phát sinh quan hệ lao động với doanh nghiệp lạ và sao kê ngân hàng chứng minh không nhận tiền',
        'Hợp đồng lao động, chứng từ khấu trừ thuế tại nơi chị Châu thực sự làm việc và CCCD',
      ],
      explanation:
        'Tình huống cực nóng với người đi làm hiện nay cần phối hợp 2 Bộ: Bộ Tài chính (Cơ quan Thuế xác minh nguồn thu nhập khống, điều chỉnh nghĩa vụ thuế và xử phạt công ty khai man chi phí) và Bộ Công an (điều tra hành vi chiếm đoạt thông tin CCCD cá nhân, giả mạo giấy tờ/chữ ký và dấu hiệu trốn thuế hình sự).',
    },
    tags: ['liên ngành', 'khai khống thu nhập', 'eTax Mobile', 'đánh cắp CCCD', 'BTC', 'BCA'],
  },
];
