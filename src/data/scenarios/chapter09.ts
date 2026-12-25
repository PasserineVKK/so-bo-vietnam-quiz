import type { Scenario } from '../../types/game';

export const CHAPTER_09_SCENARIOS: Scenario[] = [
  {
    id: 241,
    code: 'HS-241',
    chapter: 9,
    title: 'Ngân hàng tự ý trừ phí thẻ & tính sai lãi vay',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Trần Minh Quân',
      age: 34,
      job: 'Kỹ sư phần mềm',
      avatar: '👨‍💻',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Anh Quân mở khoản vay mua nhà thả nổi tại một ngân hàng thương mại. Tháng này anh phát hiện ngân hàng cộng biên độ lãi suất cao hơn 1,2% so với hợp đồng tín dụng đã ký, đồng thời tự ý trừ 880.000đ phí thường niên của một chiếc thẻ tín dụng anh chưa từng kích hoạt. Khiếu nại lên tổng đài ngân hàng 2 tuần chỉ nhận câu trả lời vòng vo. Anh cần gửi đơn phản ánh lên cơ quan quản lý nào?',
    primaryAgencies: ['NHNN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Gửi khiếu nại chính thức bằng văn bản tới Ngân hàng thương mại; nếu không giải quyết thỏa đáng, gửi đơn tới Thanh tra, giám sát ngân hàng — Ngân hàng Nhà nước Chi nhánh khu vực nơi chi nhánh ngân hàng hoạt động',
      escalationPath: [
        'Khiếu nại trực tiếp bằng văn bản tại phòng giao dịch/Hội sở Ngân hàng thương mại để lấy văn bản trả lời chính thức',
        'Gửi đơn phản ánh kèm sao kê và hợp đồng vay tới Ngân hàng Nhà nước Chi nhánh khu vực (tổ chức lại còn 15 chi nhánh khu vực từ 2025)',
        'Phản ánh tới Cơ quan Thanh tra, giám sát ngân hàng — Ngân hàng Nhà nước Việt Nam (Trung ương)',
      ],
      documents: [
        'Hợp đồng tín dụng và phụ lục điều chỉnh lãi suất',
        'Sao kê tài khoản thể hiện khoản trừ phí thường niên và bảng tính lãi',
        'Bằng chứng đã khiếu nại với ngân hàng thương mại (email, mã phiếu, tin nhắn)',
        'Đơn phản ánh, kiến nghị gửi Thanh tra giám sát NHNN',
      ],
      explanation:
        'Ngân hàng Nhà nước Việt Nam là cơ quan ngang Bộ quản lý, thanh tra và giám sát hoạt động của các ngân hàng thương mại — bao gồm minh bạch biểu phí, phát hành thẻ và áp dụng lãi suất theo hợp đồng.',
      lawNote2025:
        'Từ năm 2025, NHNN tinh gọn 63 chi nhánh tỉnh thành 15 NHNN Chi nhánh khu vực để tập trung đầu mối thanh tra, giám sát tổ chức tín dụng trên địa bàn vùng.',
    },
    customWrongReactions: {
      BTC: {
        dialogue:
          'Chuyên viên Thuế lắc đầu: "Ngân hàng là tiền tệ, lãi suất và tín dụng — thuộc thẩm quyền thanh tra của Ngân hàng Nhà nước bạn ơi! Bộ Tài chính tụi mình quản thuế, bảo hiểm, chứng khoán chứ không chấm sao kê lãi vay ngân hàng!"',
        badgeTitle: 'Nhầm Tiền Ngân Hàng Với Tiền Thuế',
        punchlineTip: 'Thanh tra ngân hàng thương mại, lãi suất, phí thẻ thuộc NHNN.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương cười trừ: "Dù bạn cũng là người tiêu dùng nhưng dịch vụ tín dụng và biểu phí thẻ ngân hàng có luật chuyên ngành riêng do Ngân hàng Nhà nước thanh tra trực tiếp nhé!"',
        badgeTitle: 'Đi Chợ Đòi Lãi Ngân Hàng',
        punchlineTip: 'Phí thẻ và lãi suất vay ngân hàng khiếu nại tới NHNN.',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
      BCA: {
        dialogue:
          'Chiến sĩ Công an đẩy hồ sơ lại: "Ngân hàng tính sai lãi hay trừ phí thường niên là vi phạm hoạt động tín dụng hoặc tranh chấp hợp đồng, chưa phải lừa đảo hình sự — bạn gửi Thanh tra Ngân hàng Nhà nước xử lý trước nhé!"',
        badgeTitle: 'Báo Hình Sự Cho Sao Kê Thẻ',
        punchlineTip: 'Sai phạm biểu phí/lãi suất ngân hàng thuộc Thanh tra NHNN.',
        npcMood: 'confused',
        effectType: 'whistle-shake',
      },
    },
    tags: ['ngan-hang', 'lai-suat', 'phi-the', 'NHNN'],
  },
  {
    id: 242,
    code: 'HS-242',
    chapter: 9,
    title: 'Nhân viên ngân hàng ép mua bảo hiểm mới cho giải ngân',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Thị Thu Hà',
      age: 31,
      job: 'Chủ tiệm hoa tươi',
      avatar: '💐',
      hometown: 'Phường Vinh Phú, tỉnh Nghệ An',
      currentResidence: 'Phường Bến Thành, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Hà hoàn tất đủ hồ sơ thế chấp sổ đỏ để vay 1,5 tỷ mở rộng xưởng hoa. Đến sát ngày giải ngân, chuyên viên tín dụng ngân hàng nói thẳng: "Chị không mua gói bảo hiểm nhân thọ 35 triệu/năm thì sếp em không ký giải ngân đâu, đó là luật ngầm rồi!". Chị Hà có ghi âm cuộc nói chuyện và muốn tố cáo hành vi "bia kèm lạc" ép mua bảo hiểm của ngân hàng ngay lập tức.',
    primaryAgencies: ['NHNN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Gọi Đường dây nóng của Cơ quan Thanh tra, giám sát ngân hàng — Ngân hàng Nhà nước Việt Nam (hoặc gửi đơn tới NHNN Chi nhánh khu vực)',
      escalationPath: [
        'Lưu giữ ghi âm, tin nhắn, email ép mua bảo hiểm làm chứng cứ',
        'Phản ánh ngay qua Đường dây nóng Thanh tra giám sát ngân hàng (NHNN) hoặc nộp đơn trực tiếp tại NHNN Chi nhánh khu vực',
        'Đồng thời gửi phản ánh tới Bộ phận kiểm soát tuân thủ/Hội sở chính của ngân hàng thương mại',
      ],
      documents: [
        'Bản ghi âm / ảnh chụp tin nhắn nhân viên tín dụng yêu cầu mua bảo hiểm mới giải ngân',
        'Hồ sơ đề nghị vay vốn và thông báo phê duyệt tín dụng',
        'Đơn tố cáo hành vi ép buộc mua bảo hiểm không bắt buộc',
      ],
      explanation:
        'Luật Các tổ chức tín dụng 2024 nghiêm cấm tuyệt đối tổ chức tín dụng, chi nhánh ngân hàng nước ngoài gắn việc bán sản phẩm bảo hiểm không bắt buộc với việc cung ứng sản phẩm, dịch vụ ngân hàng dưới mọi hình thức. Đầu mối xử lý hành vi của ngân hàng là Thanh tra giám sát NHNN.',
      lawNote2025:
        'Theo Luật Các tổ chức tín dụng có hiệu lực đầy đủ giai đoạn 2024–2025, NHNN duy trì đường dây nóng chuyên tiếp nhận tố cáo ngân hàng ép khách vay mua bảo hiểm nhân thọ.',
    },
    customWrongReactions: {
      BTC: {
        dialogue:
          'Chuyên viên Cục Bảo hiểm (Bộ Tài chính) giải thích nhanh: "Nếu bạn đã lỡ ký hợp đồng bảo hiểm và công ty bảo hiểm tư vấn gian dối thì bên mình xử lý công ty bảo hiểm. Còn chuyện nhân viên NGÂN HÀNG giữ tiền không chịu giải ngân để ép mua thì bạn phải gọi Đường dây nóng Thanh tra Ngân hàng Nhà nước xử lý ngân hàng trước nhé!"',
        badgeTitle: 'Bắt Công Ty Bảo Hiểm Đi Giải Ngân',
        punchlineTip: 'Hành vi ép mua bảo hiểm khi giải ngân vay vốn do NHNN thanh tra xử phạt ngân hàng.',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an nhíu mày: "Ngân hàng ép bán kèm bảo hiểm vi phạm nghiêm trọng Luật Các tổ chức tín dụng, thẩm quyền kiểm tra đột xuất và xử phạt ngân hàng thuộc Đường dây nóng Thanh tra Ngân hàng Nhà nước bạn nhé!"',
        badgeTitle: 'Gọi 113 Đòi Giải Ngân',
        punchlineTip: 'Ép mua bảo hiểm khi vay vốn báo Đường dây nóng Thanh tra NHNN.',
        npcMood: 'sweat',
        effectType: 'whistle-shake',
      },
      BCT: {
        dialogue:
          'Kiểm soát viên QLTT xua tay: "Bia kèm lạc ngoài quán bia thì tụi anh tới lập biên bản, chứ \'bảo hiểm kèm khoản vay\' trong phòng giao dịch ngân hàng là địa bàn của Thanh tra Ngân hàng Nhà nước!"',
        badgeTitle: 'Lập Biên Bản Quán Bia Trong Ngân Hàng',
        punchlineTip: 'Cấm bán kèm bảo hiểm khi cho vay thuộc thanh tra giám sát NHNN.',
        npcMood: 'laughing',
        effectType: 'megaphone',
      },
    },
    tags: ['ep-mua-bao-hiem', 'bancassurance', 'vay-von', 'NHNN'],
  },
  {
    id: 243,
    code: 'HS-243',
    chapter: 9,
    title: 'Công ty tài chính hợp pháp thu phí mập mờ & nhắc nợ quá giờ',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Phạm Văn Tùng',
      age: 27,
      job: 'Nhân viên giao hàng',
      avatar: '🛵',
      hometown: 'Xã Yên Phong, tỉnh Bắc Ninh',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Tùng mua trả góp xe máy qua một công ty tài chính tiêu dùng hợp pháp có giấy phép của Nhà nước. Gần đây anh trả chậm 4 ngày thì công ty cộng khoản "phí quản lý nhắc nợ" không có trong hợp đồng và cho nhân viên gọi nhắc nợ lúc 22h30 đêm, tới 9 cuộc/ngày, lại còn gọi cho sếp cũ dù anh không đăng ký làm người tham chiếu. Anh cần khiếu nại công ty tài chính này ở đâu?',
    primaryAgencies: ['NHNN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Gửi đơn khiếu nại kèm lịch sử cuộc gọi và hợp đồng vay tới Ngân hàng Nhà nước Chi nhánh khu vực nơi công ty tài chính đặt trụ sở/chi nhánh',
      escalationPath: [
        'Gửi khiếu nại bằng văn bản tới bộ phận chăm sóc khách hàng của công ty tài chính tiêu dùng',
        'Nộp đơn phản ánh vi phạm quy định nhắc nợ và thu phí tới Ngân hàng Nhà nước Chi nhánh khu vực',
        'Nếu phát sinh hành vi đe dọa tính mạng, vu khống, bôi nhọ mới đồng thời trình báo cơ quan Công an',
      ],
      documents: [
        'Hợp đồng cho vay tiêu dùng trả góp',
        'Ảnh chụp nhật ký cuộc gọi thể hiện khung giờ sau 21h và tần suất vượt 5 lần/ngày',
        'Biên lai thanh toán và bảng kê khoản phí phát sinh ngoài hợp đồng',
      ],
      explanation:
        'Công ty tài chính tiêu dùng được cấp phép là tổ chức tín dụng phi ngân hàng thuộc quản lý trực tiếp của Ngân hàng Nhà nước. Theo quy định của NHNN (Thông tư 43/2016/TT-NHNN sửa đổi), chỉ được nhắc nợ trong khung 7h–21h, tối đa 5 lần/ngày và không được nhắc nợ người không có nghĩa vụ trả nợ.',
      lawNote2025:
        'Cần phân biệt rạch ròi: Công ty tài chính hợp pháp vi phạm khung giờ/phí nhắc nợ → Thanh tra NHNN; App tín dụng đen lậu hoặc hành vi khủng bố, ghép ảnh bôi nhọ → Công an.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Công an hỏi kỹ: "Đây là công ty tài chính tiêu dùng hợp pháp do Ngân hàng Nhà nước cấp phép, họ mới vi phạm khung giờ gọi sau 21h và thu phí sai hợp đồng chứ chưa đe dọa tính mạng hay ghép ảnh bôi nhọ — bạn khiếu nại sang Thanh tra Ngân hàng Nhà nước xử phạt đúng chuyên ngành nhé!"',
        badgeTitle: 'Gom Công Ty Hợp Pháp Vào Tín Dụng Đen',
        punchlineTip: 'Công ty tài chính hợp pháp sai quy định nhắc nợ/thu phí → NHNN; app tín dụng đen/đe dọa → Công an.',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
      TAND: {
        dialogue:
          'Thư ký Tòa án giải thích: "Nếu muốn kiện đòi lại số tiền bị thu sai thì ra Tòa, còn muốn cơ quan nhà nước thanh tra xử phạt hành vi gọi điện quá 5 lần/ngày sau 21h thì gửi Thanh tra Ngân hàng Nhà nước sẽ xử lý nhanh và đúng luật quản lý tín dụng!"',
        badgeTitle: 'Đưa Cuộc Gọi 22h Ra Xử Án',
        punchlineTip: 'Giám sát chuẩn mực thu hồi nợ của công ty tài chính thuộc NHNN.',
        npcMood: 'confused',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['cong-ty-tai-chinh', 'nhac-no', 'tra-gop', 'NHNN'],
  },
  {
    id: 244,
    code: 'HS-244',
    chapter: 9,
    title: 'Ví điện tử trừ tiền hai lần, giữ tiền 3 tuần không hoàn',
    difficulty: 'basic',
    persona: {
      name: 'Lê Ngọc Mai',
      age: 25,
      job: 'Nhân viên thiết kế đồ họa',
      avatar: '🎨',
      hometown: 'Phường Nha Trang, tỉnh Khánh Hòa',
      currentResidence: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Mai dùng một ví điện tử phổ biến để đóng học phí 12 triệu đồng. Hệ thống báo lỗi giao dịch nhưng vẫn trừ tiền tới 2 lần (mất oan 12 triệu). Chị tạo yêu cầu tra soát 4 lần suốt 3 tuần, phía nhà trường xác nhận chỉ nhận 1 lần, nhưng ví điện tử vẫn cứ hứa hẹn "đang xử lý" mà không chịu hoàn tiền. Chị cần phản ánh lên cơ quan nào quản lý ví điện tử?',
    primaryAgencies: ['NHNN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Gửi đơn phản ánh tới Ngân hàng Nhà nước Việt Nam (Vụ Thanh toán / Thanh tra giám sát ngân hàng) hoặc NHNN Chi nhánh khu vực nơi công ty ví điện tử đặt trụ sở',
      escalationPath: [
        'Thu thập mã giao dịch, ảnh chụp màn hình trừ tiền 2 lần và xác nhận của đơn vị thụ hưởng',
        'Gửi khiếu nại chính thức lần cuối qua email/văn bản tới công ty cung ứng dịch vụ ví điện tử',
        'Nộp đơn kiến nghị, phản ánh tới Ngân hàng Nhà nước Việt Nam (cơ quan cấp phép và giám sát trung gian thanh toán)',
      ],
      documents: [
        'Mã giao dịch tra soát và lịch sử biến động số dư ví điện tử',
        'Xác nhận của nhà trường/ngân hàng chỉ nhận 1 giao dịch',
        'Lịch sử email, tin nhắn phản hồi quá hạn giải quyết của bộ phận CSKH ví điện tử',
      ],
      explanation:
        'Ví điện tử là dịch vụ trung gian thanh toán do Ngân hàng Nhà nước Việt Nam cấp phép và giám sát (theo Nghị định 52/2024/NĐ-CP về thanh toán không dùng tiền mặt). Do đó, khiếu nại về lỗi giao dịch và chậm hoàn tiền ví điện tử thuộc thẩm quyền NHNN.',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Kỹ sư Sở KH&CN gãi đầu: "Ví điện tử đúng là app công nghệ chạy trên điện thoại thật, nhưng tiền chảy trong ví là dịch vụ trung gian thanh toán do Ngân hàng Nhà nước cấp phép và kiểm soát, không phải bên Viễn thông tụi mình đâu bạn ơi!"',
        badgeTitle: 'Tưởng Ví Điện Tử Là App Viễn Thông',
        punchlineTip: 'Ví điện tử là trung gian thanh toán thuộc Ngân hàng Nhà nước quản lý.',
        npcMood: 'laughing',
        effectType: 'stamp-reject',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương lắc đầu: "Sàn mua sắm trực tuyến thì bên mình lo, còn lỗi trừ tiền kẹt trong ví điện tử thanh toán không dùng tiền mặt phải gõ cửa Ngân hàng Nhà nước nhé!"',
        badgeTitle: 'Tra Soát Ví Ở Sở Công Thương',
        punchlineTip: 'Lỗi thanh toán ví điện tử thuộc thẩm quyền giám sát của NHNN.',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['vi-dien-tu', 'trung-gian-thanh-toan', 'tra-soat', 'NHNN'],
  },
  {
    id: 245,
    code: 'HS-245',
    chapter: 9,
    title: 'Tiệm vàng tự ý đổi đô la Mỹ & bán vàng miếng không phép',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Hoàng Đình Khôi',
      age: 48,
      job: 'Chủ khách sạn mini',
      avatar: '🏨',
      hometown: 'Phường Hạ Long, tỉnh Quảng Ninh',
      currentResidence: 'Phường Hạ Long, tỉnh Quảng Ninh',
      incidentLocation: 'Phường Hạ Long, tỉnh Quảng Ninh',
    },
    situation:
      'Ông Khôi phát hiện một tiệm trang sức gần khu du lịch không có biển đại lý thu đổi ngoại tệ hợp pháp nhưng hằng ngày vẫn công khai mua bán USD, Euro chui theo tỷ giá chợ đen và lén bán vàng miếng SJC không xuất hóa đơn. Ông muốn báo cơ quan quản lý chuyên ngành về ngoại hối và thị trường vàng vào kiểm tra.',
    primaryAgencies: ['NHNN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Phản ánh tới Ngân hàng Nhà nước Chi nhánh khu vực phụ trách địa bàn (đầu mối quản lý hoạt động kinh doanh vàng miếng và ngoại hối)',
      escalationPath: [
        'Gửi thông tin địa chỉ, hình ảnh giao dịch trái phép tới Ngân hàng Nhà nước Chi nhánh khu vực',
        'NHNN khu vực phối hợp với Công an kinh tế và Chi cục Quản lý thị trường tỉnh kiểm tra, xử phạt và tịch thu ngoại tệ/vàng vi phạm',
      ],
      documents: [
        'Thông tin địa chỉ, tên cửa hàng vi phạm',
        'Bằng chứng giao dịch ngoại tệ chui hoặc mua bán vàng miếng không phép (nếu có)',
      ],
      explanation:
        'Quản lý nhà nước về hoạt động kinh doanh vàng miếng và quản lý ngoại hối (cấp phép đại lý đổi ngoại tệ) thuộc thẩm quyền của Ngân hàng Nhà nước Việt Nam và các NHNN Chi nhánh khu vực.',
      lawNote2025:
        'Từ năm 2025, NHNN khu vực là đầu mối trực tiếp quản lý ngoại hối, thị trường vàng trên địa bàn liên tỉnh và phối hợp liên ngành xử lý điểm thu đổi trái phép.',
    },
    tags: ['vang-mieng', 'ngoai-hoi', 'doi-tien-chui', 'NHNN'],
  },
  {
    id: 246,
    code: 'HS-246',
    chapter: 9,
    title: 'Đổi tiền giấy 500.000đ bị cháy xém & rách nát do hỏa hoạn',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Bà Đặng Thị Lợi',
      age: 64,
      job: 'Tiểu thương bán tạp hóa',
      avatar: '👵',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Ninh Kiều, TP. Cần Thơ',
    },
    situation:
      'Tủ gỗ nhà bà Lợi bị chập điện cháy sém góc, làm xấp tiền tiết kiệm 35 triệu đồng toàn tờ 500.000đ bị cháy quăn mép, dính chặt và rách nhiều mảng. Bà mang ra ngân hàng thương mại gần nhà nhưng giao dịch viên nói tiền cháy quá nặng cần phải chuyển đi giám định xem có đủ diện tích theo tiêu chuẩn đổi tiền hay không. Bà cần đến cơ quan nào để làm thủ tục giám định đổi tiền không đủ tiêu chuẩn lưu thông?',
    primaryAgencies: ['NHNN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Ngân hàng Nhà nước Chi nhánh khu vực (hoặc nộp qua ngân hàng thương mại/Kho bạc để chuyển hội đồng giám định của NHNN khu vực)',
      escalationPath: [
        'Giữ nguyên hiện trạng các tờ tiền bị cháy/rách (không tự ý bóc tách mạnh làm vụn thêm)',
        'Mang trực tiếp tới bộ phận Thu đổi tiền không đủ tiêu chuẩn lưu thông tại Ngân hàng Nhà nước Chi nhánh khu vực',
        'Nộp đơn đề nghị đổi tiền và chờ giám định tỷ lệ diện tích còn lại theo Thông tư 25/2013/TT-NHNN',
      ],
      documents: [
        'Căn cước công dân của người đề nghị đổi tiền',
        'Giấy đề nghị đổi tiền không đủ tiêu chuẩn lưu thông (theo mẫu tại NHNN)',
        'Hiện vật số tiền bị cháy, rách giữ nguyên vẹn nhất có thể',
      ],
      explanation:
        'Ngân hàng Nhà nước Việt Nam (thông qua các NHNN Chi nhánh khu vực và Sở Giao dịch) là cơ quan duy nhất có thẩm quyền giám định, thu hồi và xét đổi tiền giấy/polymer bị rách nát, cháy xém, biến dạng nặng.',
      lawNote2025:
        'Từ 2025, chức năng giám định và đổi tiền không đủ tiêu chuẩn lưu thông ở địa phương được thực hiện tại 15 NHNN Chi nhánh khu vực (và các tổ chức tín dụng được ủy quyền tiếp nhận ban đầu).',
    },
    tags: ['doi-tien-rach', 'tien-chay', 'giam-dinh-tien', 'NHNN'],
  },
  {
    id: 247,
    code: 'HS-247',
    chapter: 9,
    title: 'Bẫy tín dụng đen: App vay tiền lậu ghép ảnh khủng bố danh bạ',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Vũ Quốc Bảo',
      age: 29,
      job: 'Nhân viên kinh doanh',
      avatar: '😰',
      hometown: 'Phường Nam Định, tỉnh Ninh Bình',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
    },
    situation:
      'Túng tiền xoay xở, anh Bảo tải một app vay tiền online quảng cáo trên mạng xã hội (không rõ pháp nhân, không có giấy phép ngân hàng). Vay 5 triệu nhưng thực nhận 3 triệu, sau 7 ngày bị đòi 7 triệu (lãi suất quy đổi hơn 400%/năm). Anh chậm đóng 1 ngày thì nhóm đòi nợ cắt ghép ảnh anh vào hình nhạy cảm, đăng lên Facebook và nhắn tin đe dọa khắp danh bạ người thân, đồng nghiệp. Anh phải trình báo ngay cơ quan nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop:
        'Trình báo khẩn cấp tại Công an xã/phường nơi cư trú (hoặc Phòng Cảnh sát hình sự / Phòng An ninh mạng — Công an tỉnh/TP)',
      escalationPath: [
        'Chụp màn hình toàn bộ ứng dụng, tài khoản nhận tiền, tin nhắn đe dọa và ảnh cắt ghép bôi nhọ',
        'Gửi đơn tố giác tội phạm tới Công an phường/xã nơi cư trú hoặc qua ứng dụng VNeID',
        'Công an tỉnh/TP thụ lý điều tra tội Cho vay lãi nặng trong giao dịch dân sự, Cưỡng đoạt tài sản và Làm nhục người khác',
      ],
      documents: [
        'Đơn tố giác tội phạm',
        'Ảnh chụp màn hình app vay tiền, sao kê chuyển khoản nhận/trả tiền',
        'Bằng chứng tin nhắn đe dọa, ảnh ghép bôi nhọ và số điện thoại/tài khoản MXH của đối tượng',
      ],
      explanation:
        'Đây là BẪY KINH ĐIỂN: App tín dụng đen bất hợp pháp KHÔNG phải là tổ chức tín dụng do Ngân hàng Nhà nước quản lý! Hành vi cho vay lãi nặng và ghép ảnh khủng bố danh bạ có dấu hiệu tội phạm hình sự, thuộc thẩm quyền điều tra, triệt phá của Bộ Công an.',
      lawNote2025:
        'Sau sắp xếp bộ máy 2025 (bỏ Công an cấp huyện theo NĐ 02/2025/NĐ-CP), người dân trình báo trực tiếp tại Công an xã/phường hoặc Phòng CSHS / Phòng An ninh mạng (PA05) Công an tỉnh/TP.',
    },
    customWrongReactions: {
      NHNN: {
        dialogue:
          'Thanh tra Ngân hàng Nhà nước lắc đầu nguầy nguậy: "Ối giời ơi, cái app không tên tuổi lãi 400%/năm này là tín dụng đen lậu, làm gì có giấy phép của Ngân hàng Nhà nước! Nó còn ghép ảnh bôi nhọ khủng bố nữa — bạn chạy ngay sang Công an trình báo tội phạm hình sự đi!"',
        badgeTitle: 'Bắt Ngân Hàng Đi Bắt Tín Dụng Đen',
        punchlineTip: 'App tín dụng đen lậu + khủng bố ghép ảnh → Báo Công an (BCA), KHÔNG phải NHNN!',
        npcMood: 'shocked',
        effectType: 'siren-flash',
      },
      TAND: {
        dialogue:
          'Thư ký Tòa án xua tay: "Cho vay lãi cắt cổ 400%/năm lại còn ghép ảnh bôi nhọ khủng bố gia đình là dấu hiệu tội phạm hình sự nặng rồi bạn ơi, không phải tranh chấp dân sự thường đâu — nộp tố giác sang Công an ngay!"',
        badgeTitle: 'Kiện Dân Sự Băng Nhóm Khủng Bố',
        punchlineTip: 'Cho vay lãi nặng & đe dọa bôi nhọ là án hình sự thuộc Bộ Công an điều tra.',
        npcMood: 'dramatic',
        effectType: 'gavel-bonk',
      },
      BKHCN: {
        dialogue:
          'Chuyên viên Viễn thông lắc đầu: "Chặn số rác thì bên mình hỗ trợ được một phần, nhưng triệt phá đường dây app tín dụng đen và bắt kẻ ghép ảnh tống tiền phải sang Bộ Công an nhé!"',
        badgeTitle: 'Chặn SIM Để Chống Tín Dụng Đen',
        punchlineTip: 'Tội phạm tín dụng đen qua mạng phải trình báo Bộ Công an.',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
    },
    tags: ['tin-dung-den', 'app-vay-tien', 'khung-bo-danh-ba', 'bay-luat', 'BCA'],
  },
  {
    id: 248,
    code: 'HS-248',
    chapter: 9,
    title: 'Cán bộ địa phương vòi phong bì "bôi trơn" làm hồ sơ',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ngô Thanh Hải',
      age: 42,
      job: 'Chủ xưởng mộc dân dụng',
      avatar: '🪚',
      hometown: 'Xã Bến Lức, tỉnh Tây Ninh',
      currentResidence: 'Xã Bến Lức, tỉnh Tây Ninh',
      incidentLocation: 'Xã Bến Lức, tỉnh Tây Ninh',
    },
    situation:
      'Ông Hải đi làm hồ sơ hành chính hoàn toàn đầy đủ giấy tờ hợp lệ. Tuy nhiên, một cán bộ phụ trách cứ hẹn lần hẹn lữa rồi ra quán cà phê gợi ý thẳng: "Anh gửi em 15 triệu tiền bôi trơn thì tuần sau có kết quả liền, không thì cứ chờ rà soát tới sang năm". Ông Hải đã lưu lại tin nhắn và ghi âm rõ ràng, muốn gửi đơn tố cáo hành vi nhũng nhiễu, vòi vĩnh tiêu cực này.',
    primaryAgencies: ['TTCP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Gửi đơn tố cáo hành vi nhũng nhiễu, tiêu cực tới Thanh tra tỉnh (và người đứng đầu cơ quan quản lý trực tiếp cán bộ đó); vụ việc lớn/cấp cao gửi Thanh tra Chính phủ',
      escalationPath: [
        'Gửi đơn tố cáo kèm chứng cứ tới Thủ trưởng cơ quan quản lý cán bộ và Thanh tra tỉnh',
        'Nếu cơ quan địa phương bao che hoặc vụ việc thuộc thẩm quyền Trung ương, gửi đơn lên Thanh tra Chính phủ',
        'Trường hợp cán bộ nhận tiền hối lộ có dấu hiệu tội phạm hình sự, đồng thời chuyển chứng cứ sang Cơ quan điều tra (Công an)',
      ],
      documents: [
        'Đơn tố cáo ghi rõ họ tên, địa chỉ người tố cáo (được bảo mật danh tính theo Luật Tố cáo)',
        'Bản ghi âm, tin nhắn, giấy biên nhận hồ sơ chứng minh việc gây khó dễ và đòi tiền',
      ],
      explanation:
        'Thanh tra Chính phủ và hệ thống Thanh tra tỉnh là cơ quan chuyên trách phòng, chống tham nhũng, tiêu cực và giải quyết tố cáo hành vi nhũng nhiễu, vòi vĩnh trong thực thi công vụ.',
      lawNote2025:
        'Từ năm 2025, hệ thống thanh tra tinh gọn còn 2 cấp (Thanh tra Chính phủ và Thanh tra tỉnh/TP, không còn thanh tra cấp huyện và thanh tra sở), giúp đơn tố cáo cán bộ cơ sở đi thẳng lên Thanh tra tỉnh tránh né tránh, bao che cục bộ.',
    },
    customWrongReactions: {
      VPCP: {
        dialogue:
          'Tổng đài viên Cổng DVCQG nhắc nhẹ: "Nếu cán bộ chỉ chậm hẹn hoặc đòi thêm giấy tờ sai quy định thì phản ánh trên DVCQG là chuẩn bài. Còn vụ này đã có bằng chứng vòi 15 triệu \'bôi trơn\' mang dấu hiệu tiêu cực, tham nhũng rồi — bạn nộp đơn tố cáo sang Thanh tra tỉnh / Thanh tra Chính phủ nhé!"',
        badgeTitle: 'Báo Tham Nhũng Qua Hộp Thư Góp Ý',
        punchlineTip: 'Tố cáo cán bộ vòi phong bì, nhũng nhiễu, tham nhũng gửi Thanh tra tỉnh / Thanh tra Chính phủ.',
        npcMood: 'shocked',
        effectType: 'megaphone',
      },
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu: "Bên mình quản lý tuyển dụng, biên chế, khen thưởng công chức, chứ xác minh đơn tố cáo cán bộ vòi tiền bôi trơn, phòng chống tiêu cực phải chuyển sang Thanh tra tỉnh / Thanh tra Chính phủ nhé!"',
        badgeTitle: 'Nhầm Phòng Nhân Sự Thành Đội Thanh Tra',
        punchlineTip: 'Tố cáo tiêu cực, tham nhũng công vụ thuộc ngành Thanh tra Chính phủ.',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
    },
    tags: ['voi-vinh', 'phong-bi', 'tham-nhung', 'to-cao', 'TTCP'],
  },
  {
    id: 249,
    code: 'HS-249',
    chapter: 9,
    title: 'Khiếu nại đất đai kéo dài nhiều năm bị cơ sở ngâm hồ sơ',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Lê Văn Thành',
      age: 61,
      job: 'Cựu chiến binh, nông dân',
      avatar: '👨‍🌾',
      hometown: 'Xã Hoằng Hóa, tỉnh Thanh Hóa',
      currentResidence: 'Xã Hoằng Hóa, tỉnh Thanh Hóa',
      incidentLocation: 'Xã Hoằng Hóa, tỉnh Thanh Hóa',
    },
    situation:
      'Gia đình ông Thành khiếu nại việc áp giá bồi thường thu hồi đất nông nghiệp sai diện tích từ 3 năm trước. Ông đã gửi đơn khiếu nại lần đầu tới chính quyền cơ sở nhưng bị ngâm quá hạn, sau đó ra quyết định giải quyết bác đơn mà không hề đối thoại với dân. Ông không muốn khởi kiện ra Tòa mà muốn tiếp tục khiếu nại lên cấp trên và yêu cầu thanh tra lại toàn bộ quy trình giải quyết.',
    primaryAgencies: ['TTCP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Nộp đơn khiếu nại lần hai tới Chủ tịch UBND tỉnh (giao Thanh tra tỉnh thẩm tra, xác minh); nếu vượt cấp tỉnh/kéo dài đặc biệt phức tạp gửi Thanh tra Chính phủ',
      escalationPath: [
        'Chuẩn bị quyết định giải quyết khiếu nại lần đầu và toàn bộ biên lai nộp đơn trước đây',
        'Nộp đơn khiếu nại lần hai tới Ban Tiếp công dân tỉnh / Thanh tra tỉnh để kiểm tra, xác minh lại',
        'Trường hợp vụ việc phức tạp kéo dài chưa được giải quyết dứt điểm theo luật, kiến nghị Thanh tra Chính phủ kiểm tra, rà soát',
      ],
      documents: [
        'Đơn khiếu nại lần hai nêu rõ nội dung không đồng ý với quyết định lần đầu',
        'Bản sao quyết định thu hồi đất, phương án bồi thường và quyết định giải quyết khiếu nại lần đầu',
        'Giấy tờ chứng minh nguồn gốc, diện tích sử dụng đất',
      ],
      explanation:
        'Khi khiếu nại hành chính kéo dài, bị cơ sở giải quyết không thỏa đáng hoặc vi phạm trình tự đối thoại, ngành Thanh tra (Thanh tra tỉnh tham mưu UBND tỉnh và Thanh tra Chính phủ ở cấp TW) là cơ quan chuyên trách xác minh, giải quyết khiếu nại hành chính.',
      lawNote2025:
        'Theo mô hình thanh tra 2 cấp 2025, Thanh tra tỉnh trực tiếp thụ lý xác minh các vụ khiếu nại phức tạp từ cấp xã lên thay cho tầng nấc thanh tra huyện trước đây.',
    },
    customWrongReactions: {
      BNNMT: {
        dialogue:
          'Cán bộ Sở NN&MT lắc đầu: "Đo đạc hay cấp sổ thì bên em làm, còn khi bác đã khiếu nại quyết định hành chính bị cơ sở ngâm kéo dài, không tổ chức đối thoại và muốn thanh tra lại toàn bộ vụ việc thì phải sang Thanh tra tỉnh / Thanh tra Chính phủ nhé!"',
        badgeTitle: 'Mang Đơn Khiếu Nại Lần Hai Đi Đo Đất',
        punchlineTip: 'Xác minh khiếu nại hành chính kéo dài, giải quyết lần hai thuộc ngành Thanh tra (TTCP).',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG nhắc nhẹ: "Cổng DVCQG chỉ tiếp nhận phản ánh vướng mắc thủ tục hành chính, không thẩm tra giải quyết đơn khiếu nại bồi thường đất kéo dài 3 năm — bác gửi đơn sang Thanh tra tỉnh / Thanh tra Chính phủ nhé!"',
        badgeTitle: 'Gửi Vụ Án 3 Năm Lên Tổng Đài DVCQG',
        punchlineTip: 'Khiếu nại kéo dài, vượt cấp phải gửi ngành Thanh tra (TTCP), không phải VPCP.',
        npcMood: 'confused',
        effectType: 'stamp-reject',
      },
    },
    tags: ['khieu-nai-keo-dai', 'boi-thuong-dat', 'thanh-tra-2-cap', 'TTCP'],
  },
  {
    id: 250,
    code: 'HS-250',
    chapter: 9,
    title: 'Tố cáo lãnh đạo kê khai tài sản gian dối & tham nhũng đầu tư công',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Đỗ Hoàng Nam',
      age: 39,
      job: 'Kỹ sư giám sát xây dựng',
      avatar: '👷‍♂️',
      hometown: 'Phường Quy Nhơn, tỉnh Gia Lai',
      currentResidence: 'Phường Quy Nhơn, tỉnh Gia Lai',
      incidentLocation: 'Phường Quy Nhơn, tỉnh Gia Lai',
    },
    situation:
      'Anh Nam phát hiện một lãnh đạo Ban quản lý dự án đầu tư công tại tỉnh có dấu hiệu thông thầu, nâng khống khối lượng bê tông đường giao thông hàng tỷ đồng và kê khai tài sản hằng năm gian dối (giấu 4 lô đất biệt thự đứng tên người thân và tài khoản gửi lớn bất minh). Anh có đủ hồ sơ nghiệm thu chênh lệch và muốn tố cáo tới cơ quan kiểm soát tài sản, thu nhập và thanh tra phòng chống tham nhũng.',
    primaryAgencies: ['TTCP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Thanh tra tỉnh (Cơ quan kiểm soát tài sản, thu nhập cấp tỉnh) hoặc Thanh tra Chính phủ (đối với cán bộ thuộc diện Trung ương quản lý / dự án lớn)',
      escalationPath: [
        'Gửi đơn tố cáo có danh tính rõ ràng kèm tài liệu chứng cứ tới Thanh tra tỉnh hoặc Thanh tra Chính phủ',
        'Cơ quan Thanh tra tiến hành xác minh tài sản, thu nhập và thanh tra dự án đầu tư công',
        'Nếu phát hiện dấu hiệu tội phạm tham ô, vi phạm đấu thầu, Thanh tra chuyển hồ sơ sang Cơ quan điều tra khởi tố',
      ],
      documents: [
        'Đơn tố cáo hành vi tham nhũng và kê khai tài sản không trung thực',
        'Tài liệu so sánh khối lượng thiết kế — nghiệm thu công trình',
        'Thông tin, chứng cứ về khối tài sản bất minh chưa kê khai',
      ],
      explanation:
        'Theo Luật Phòng, chống tham nhũng, Thanh tra Chính phủ và Thanh tra tỉnh là cơ quan kiểm soát tài sản, thu nhập của người có chức vụ, quyền hạn trong cơ quan hành chính và chủ trì thanh tra các dự án đầu tư công có dấu hiệu tham nhũng.',
      lawNote2025:
        'Sau sắp xếp hệ thống thanh tra 2 cấp 2025, đầu mối thanh tra đầu tư công và kiểm soát tài sản tại địa phương tập trung thống nhất về Thanh tra tỉnh và Thanh tra Chính phủ.',
    },
    tags: ['ke-khai-tai-san', 'dau-tu-cong', 'tham-nhung', 'TTCP'],
  },
  {
    id: 251,
    code: 'HS-251',
    chapter: 9,
    title: 'Tiếp công dân khiếu kiện đông người vụ dự án treo',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bà Phạm Thị Bích',
      age: 57,
      job: 'Đại diện tổ dân phố',
      avatar: '👩‍🦳',
      hometown: 'Phường Biên Hòa, tỉnh Đồng Nai',
      currentResidence: 'Phường Biên Hòa, tỉnh Đồng Nai',
      incidentLocation: 'Phường Biên Hòa, tỉnh Đồng Nai',
    },
    situation:
      'Hơn 30 hộ dân cùng chịu cảnh dự án khu dân cư "treo" suốt 12 năm không được xây sửa nhà cũng chẳng được đền bù. Bà con thống nhất cử 3 người đại diện (trong đó có bà Bích) đi đăng ký lịch tiếp công dân để trình bày trực tiếp kiến nghị tập thể lên lãnh đạo tỉnh và Trung ương theo đúng Luật Tiếp công dân.',
    primaryAgencies: ['TTCP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Ban Tiếp công dân tỉnh (trực thuộc hệ thống quản lý tiếp công dân của Thanh tra Chính phủ); vụ việc vượt thẩm quyền tỉnh thì đăng ký tại Trụ sở Tiếp công dân Trung ương (Thanh tra Chính phủ)',
      escalationPath: [
        'Các hộ dân lập văn bản cử từ 1 đến 5 người đại diện hợp pháp theo Luật Tiếp công dân',
        'Đăng ký lịch tiếp công dân định kỳ của Chủ tịch UBND tỉnh tại Ban Tiếp công dân tỉnh',
        'Trường hợp đã giải quyết hết thẩm quyền địa phương nhưng còn khiếu kiện phức tạp, đăng ký tại Trụ sở Tiếp công dân Trung ương (Hà Nội / TP.HCM) do Ban Tiếp công dân Trung ương — Thanh tra Chính phủ quản lý',
      ],
      documents: [
        'Văn bản cử người đại diện có chữ ký của các hộ dân khiếu nại',
        'Đơn kiến nghị, khiếu nại tập thể và bản sao các văn bản trả lời trước đó',
        'Căn cước công dân của những người đại diện',
      ],
      explanation:
        'Thanh tra Chính phủ trực tiếp quản lý Ban Tiếp công dân Trung ương và hướng dẫn nghiệp vụ công tác tiếp công dân trên cả nước, đặc biệt với các đoàn khiếu kiện đông người, phức tạp.',
      lawNote2025:
        'Luật Tiếp công dân quy định đoàn khiếu nại từ 5 người trở lên phải cử đại diện (tối đa 5 người) trình bày trật tự tại Ban Tiếp công dân tỉnh hoặc Trụ sở Tiếp công dân Trung ương.',
    },
    tags: ['tiep-cong-dan', 'khieu-kien-dong-nguoi', 'du-an-treo', 'TTCP'],
  },
  {
    id: 252,
    code: 'HS-252',
    chapter: 9,
    title: 'Một cửa trả hồ sơ nhỏ giọt, đòi giấy ngoài quy định & quá hẹn',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Đức Duy',
      age: 33,
      job: 'Chủ quán bún chả',
      avatar: '🍜',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Tây Hồ, TP. Hà Nội',
    },
    situation:
      'Anh Duy đi nộp hồ sơ hành chính tại bộ phận Một cửa nhưng bị cán bộ trả đi trả lại 3 lần theo kiểu "nhỏ giọt": lần đầu bảo thiếu bản photo công chứng (dù đã xuất trình VNeID), lần hai lại đòi thêm "giấy xác nhận của tổ trưởng dân phố" không hề có trong bộ thủ tục niêm yết, rồi để hồ sơ quá hẹn 10 ngày mà không gửi thư xin lỗi. Anh muốn gửi phản ánh kiến nghị trực tuyến để cấp trên chấn chỉnh ngay.',
    primaryAgencies: ['VPCP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Gửi "Phản ánh, kiến nghị" trực tuyến trên Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn) — do Văn phòng Chính phủ vận hành',
      escalationPath: [
        'Đăng nhập dichvucong.gov.vn bằng tài khoản VNeID',
        'Chọn mục "Phản ánh kiến nghị" → "Người dân" → điền mã hồ sơ, đính kèm giấy hẹn quá hạn và nội dung đòi thêm giấy tờ ngoài quy định',
        'Văn phòng Chính phủ (Cục Kiểm soát TTHC) chuyển trực tiếp tới cơ quan có thẩm quyền xử lý, buộc trả lời công khai trên Cổng DVCQG theo thời hạn luật định',
      ],
      documents: [
        'Tài khoản định danh điện tử VNeID',
        'Ảnh chụp Giấy tiếp nhận hồ sơ và hẹn trả kết quả (thể hiện quá hạn)',
        'Ảnh chụp phiếu yêu cầu bổ sung hồ sơ nhiều lần (nếu có)',
      ],
      explanation:
        'Văn phòng Chính phủ quản lý Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn) và Cục Kiểm soát thủ tục hành chính — đây là kênh chính thức tiếp nhận, giám sát việc trả lời phản ánh kiến nghị về thái độ phục vụ, chậm trễ và đòi thêm giấy tờ ngoài quy định tại bộ phận Một cửa.',
      lawNote2025:
        'Theo cơ chế Một cửa hiện hành, cơ quan giải quyết chỉ được yêu cầu bổ sung hồ sơ tối đa 01 lần bằng văn bản và phải gửi thư xin lỗi khi trễ hẹn; mọi vi phạm đều bị ghi nhận trên Cổng DVCQG.',
    },
    customWrongReactions: {
      TTCP: {
        dialogue:
          'Thanh tra viên gật gù: "Nếu cán bộ đó vòi tiền phong bì hay tham nhũng thì nộp đơn tố cáo sang Thanh tra tụi anh. Còn mới dừng ở chuyện trả hồ sơ nhỏ giọt, đòi thêm giấy tờ ngoài quy định, quá hẹn không thư xin lỗi thì bạn bấm thẳng mục Phản ánh kiến nghị trên Cổng Dịch vụ công Quốc gia (Văn phòng Chính phủ) — hệ thống đếm ngày bắt họ giải trình công khai luôn!"',
        badgeTitle: 'Dùng Đại Bác Thanh Tra Bắn Lỗi Quá Hẹn',
        punchlineTip: 'Phản ánh Một cửa trả hồ sơ nhỏ giọt, đòi giấy ngoài quy định, trễ hẹn → Cổng DVCQG (VPCP).',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ cười trừ: "Cải cách và kiểm soát quy trình bộ phận Một cửa, tiếp nhận phản ánh quá hẹn trả hồ sơ có kênh chuyên biệt trên Cổng Dịch vụ công Quốc gia của Văn phòng Chính phủ bạn nhé!"',
        badgeTitle: 'Phản Ánh Giấy Hẹn Nhầm Phòng Biên Chế',
        punchlineTip: 'Phản ánh hành vi chậm trễ thủ tục hành chính nộp trên Cổng DVCQG (VPCP).',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
      TAND: {
        dialogue:
          'Thư ký Tòa án bật cười: "Bị hẹn trễ giấy tờ mà đã nộp đơn kiện ra Tòa thì căng quá bạn ơi! Gửi Phản ánh kiến nghị trên dichvucong.gov.vn của Văn phòng Chính phủ để chấn chỉnh quy trình Một cửa ngay và luôn nhé!"',
        badgeTitle: 'Lôi Phiếu Hẹn Ra Xét Xử',
        punchlineTip: 'Kênh phản ánh thủ tục hành chính nhanh nhất là Cổng DVCQG (VPCP).',
        npcMood: 'laughing',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['mot-cua', 'tra-ho-so-nho-giot', 'DVCQG', 'VPCP'],
  },
  {
    id: 253,
    code: 'HS-253',
    chapter: 9,
    title: 'Doanh nghiệp kiến nghị sửa thủ tục hành chính chồng chéo liên bộ',
    difficulty: 'basic',
    persona: {
      name: 'Trịnh Thu Trang',
      age: 38,
      job: 'Giám đốc pháp chế công ty xuất nhập khẩu',
      avatar: '👩‍💼',
      hometown: 'Phường Hồng Bàng, TP. Hải Phòng',
      currentResidence: 'Phường Hồng Bàng, TP. Hải Phòng',
    },
    situation:
      'Hiệp hội doanh nghiệp logistics nơi chị Trang công tác phát hiện một lô hàng nông sản chế biến phải làm 2 giấy phép kiểm tra chuyên ngành có nội dung trùng lặp y hệt nhau của hai bộ khác nhau, gây chậm thông quan 5 ngày và tốn thêm hàng trăm triệu đồng/tháng. Doanh nghiệp muốn gửi kiến nghị rà soát, cắt giảm quy định hành chính chồng chéo lên Chính phủ.',
    primaryAgencies: ['VPCP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Gửi kiến nghị quy định kinh doanh trên Cổng Dịch vụ công Quốc gia / Cổng Tham vấn và Tra cứu quy định kinh doanh thuộc Văn phòng Chính phủ (Cục Kiểm soát TTHC)',
      escalationPath: [
        'Tổng hợp điều khoản văn bản quy phạm pháp luật chồng chéo và ước tính chi phí tuân thủ',
        'Gửi kiến nghị mục "Doanh nghiệp" trên dichvucong.gov.vn hoặc gửi văn bản tới Cục Kiểm soát thủ tục hành chính — Văn phòng Chính phủ',
        'Văn phòng Chính phủ đôn đốc các bộ liên quan giải trình và trình Thủ tướng phương án cắt giảm, đơn giản hóa thủ tục',
      ],
      documents: [
        'Văn bản kiến nghị của doanh nghiệp/hiệp hội nêu rõ điều khoản chồng chéo',
        'Hồ sơ minh họa thực tế bị yêu cầu lặp lại thủ tục giữa các bộ',
      ],
      explanation:
        'Văn phòng Chính phủ (trực tiếp là Cục Kiểm soát thủ tục hành chính) là cơ quan đầu mối giúp Chính phủ và Thủ tướng rà soát, cắt giảm, đơn giản hóa thủ tục hành chính và quy định kinh doanh chồng chéo liên bộ.',
    },
    tags: ['kien-nghi-doanh-nghiep', 'cat-giam-thu-tuc', 'chong-cheo', 'VPCP'],
  },
  {
    id: 254,
    code: 'HS-254',
    chapter: 9,
    title: 'Lỗi biên lai điện tử & kẹt liên thông hồ sơ trên Cổng DVCQG',
    difficulty: 'basic',
    persona: {
      name: 'Bùi Nhật Linh',
      age: 28,
      job: 'Nhân viên hành chính nhân sự',
      avatar: '💻',
      hometown: 'Phường Tân An, tỉnh Tây Ninh',
      currentResidence: 'Phường An Khánh, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Linh nộp hồ sơ dịch vụ công trực tuyến toàn trình trên Cổng Dịch vụ công Quốc gia và đã thanh toán lệ phí qua tài khoản ngân hàng. Ngân hàng báo trừ tiền thành công nhưng Cổng DVCQG không xuất biên lai điện tử, trạng thái hồ sơ bị "đứng hình" kẹt đồng bộ sang hệ thống của tỉnh suốt 4 ngày. Chị cần liên hệ đầu mối nào để xử lý lỗi kỹ thuật hệ thống liên thông này?',
    primaryAgencies: ['VPCP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Gọi Tổng đài hỗ trợ Cổng Dịch vụ công Quốc gia 18001096 (miễn phí) hoặc gửi báo lỗi kỹ thuật tới Văn phòng Chính phủ',
      escalationPath: [
        'Chuẩn bị mã hồ sơ dịch vụ công, mã giao dịch ngân hàng và ảnh chụp màn hình báo lỗi',
        'Liên hệ Tổng đài 18001096 hoặc email hỗ trợ của Cổng Dịch vụ công Quốc gia (Văn phòng Chính phủ)',
        'Bộ phận kỹ thuật Cổng DVCQG đối soát thanh toán và đồng bộ lại trạng thái hồ sơ sang hệ thống tỉnh/bộ',
      ],
      documents: [
        'Mã số hồ sơ trên Cổng DVCQG',
        'Biên lai/ảnh chụp giao dịch ngân hàng đã trừ tiền thành công',
        'Ảnh chụp màn hình trạng thái lỗi trên dichvucong.gov.vn',
      ],
      explanation:
        'Văn phòng Chính phủ là cơ quan chủ trì xây dựng, quản lý và vận hành kỹ thuật Cổng Dịch vụ công Quốc gia, bao gồm nền tảng thanh toán trực tuyến, biên lai điện tử và trục liên thông văn bản/hồ sơ quốc gia.',
    },
    tags: ['bien-lai-dien-tu', 'loi-ky-thuat', 'lien-thong', 'DVCQG', 'VPCP'],
  },
  {
    id: 255,
    code: 'HS-255',
    chapter: 9,
    title: 'Tra cứu thủ tục liên thông toàn quốc & theo dõi mã hồ sơ sau sáp nhập',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Phan Gia Huy',
      age: 30,
      job: 'Kỹ sư điện tử',
      avatar: '📱',
      hometown: 'Phường Thuận Hóa, TP. Huế',
      currentResidence: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    },
    situation:
      'Sau đợt sắp xếp lại bộ máy và sáp nhập đơn vị hành chính năm 2025, anh Huy muốn biết chính xác hồ sơ liên thông đăng ký khai sinh — thường trú — thẻ BHYT cho con mới sinh hiện nộp ở đâu, gồm những giấy tờ gì, lệ phí bao nhiêu và tra tiến độ xử lý mã hồ sơ trực tuyến trên một cổng duy nhất toàn quốc. Anh nên truy cập hệ thống chính thống của cơ quan nào?',
    primaryAgencies: ['VPCP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Cơ sở dữ liệu quốc gia về thủ tục hành chính trên Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn) do Văn phòng Chính phủ vận hành',
      escalationPath: [
        'Truy cập dichvucong.gov.vn → mục "Dịch vụ công liên thông" hoặc "Cơ sở dữ liệu TTHC"',
        'Chọn tỉnh/TP và xã/phường mới để xem chính xác cơ quan tiếp nhận, thành phần hồ sơ và thời hạn giải quyết đã cập nhật 2025',
        'Nộp hồ sơ trực tuyến và dùng mã hồ sơ để tra cứu tiến độ xử lý theo thời gian thực',
      ],
      documents: [
        'Tài khoản định danh điện tử VNeID',
        'Mã số hồ sơ (nếu tra cứu tiến độ)',
      ],
      explanation:
        'Văn phòng Chính phủ quản lý Cơ sở dữ liệu quốc gia về thủ tục hành chính và Cổng Dịch vụ công Quốc gia — nơi công bố chuẩn hóa, cập nhật đầy đủ nhất mọi thủ tục liên thông và danh mục cơ quan tiếp nhận toàn quốc.',
      lawNote2025:
        'Từ 01/07/2025, Cổng DVCQG là điểm "Một cửa số" tập trung duy nhất toàn quốc, đồng bộ danh mục 34 tỉnh/TP và toàn bộ xã/phường mới sau tinh gọn bộ máy.',
    },
    tags: ['tra-cuu-thu-tuc', 'dich-vu-cong-lien-thong', 'DVCQG', 'VPCP'],
  },
  {
    id: 256,
    code: 'HS-256',
    chapter: 9,
    title: 'Bạn thân mượn 100 triệu viết giấy tay không trả nhưng vẫn ở địa phương',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Quốc Trung',
      age: 35,
      job: 'Tài xế xe công nghệ',
      avatar: '🚗',
      hometown: 'Phường Thanh Khê, TP. Đà Nẵng',
      currentResidence: 'Phường Thanh Khê, TP. Đà Nẵng',
      incidentLocation: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Bạn thân đại học mượn anh Trung 100 triệu đồng để xoay vốn, có viết giấy vay tay ký tên, điểm chỉ và hẹn 6 tháng trả. Quá hạn gần một năm, người bạn này vẫn đi làm và ở nhà cũ tại TP. Đà Nẵng, không bỏ trốn, thừa nhận có nợ nhưng cứ chây ì bảo "bao giờ có thì trả". Anh Trung bức xúc định đi báo Công an bắt giam. Anh phải nộp đơn đến cơ quan nào mới đúng luật?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Nộp đơn khởi kiện dân sự đòi tài sản tại Tòa án nhân dân khu vực nơi người vay (bị đơn) đang cư trú',
      escalationPath: [
        'Gửi thông báo yêu cầu trả nợ lần cuối (giữ bằng chứng tin nhắn/bưu điện)',
        'Nộp đơn khởi kiện tranh chấp hợp đồng vay tài sản tại TAND khu vực nơi bị đơn cư trú (1 trong 355 TAND khu vực từ 01/07/2025)',
        'Sau khi bản án có hiệu lực pháp luật mà bị đơn vẫn không trả, nộp đơn yêu cầu cưỡng chế tại Phòng Thi hành án dân sự khu vực (Bộ Tư pháp)',
      ],
      documents: [
        'Đơn khởi kiện dân sự theo mẫu của Tòa án',
        'Bản gốc/bản sao giấy vay tiền viết tay và sao kê chuyển khoản (nếu có)',
        'Bản sao CCCD của người khởi kiện và thông tin nơi cư trú của bị đơn',
      ],
      explanation:
        'Đây là BẪY KINH ĐIỂN "KHÔNG HÌNH SỰ HÓA QUAN HỆ DÂN SỰ": Người vay có ký giấy nợ, không dùng thủ đoạn gian dối, không bỏ trốn — chỉ chây ì chậm trả nên là tranh chấp hợp đồng vay tài sản thuần túy, thuộc thẩm quyền xét xử của Tòa án nhân dân, KHÔNG phải Công an!',
      lawNote2025:
        'Từ 01/07/2025, hệ thống Tòa án tổ chức 355 Tòa án nhân dân khu vực thay thế TAND cấp huyện cũ để thụ lý sơ thẩm các vụ án dân sự, đòi nợ.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Công an lắc đầu dứt khoát: "Bạn bác vẫn ở nhà đàng hoàng, thừa nhận nợ, không bỏ trốn hay lừa đảo dựng chuyện thì đây là quan hệ vay mượn dân sự thuần túy! Nguyên tắc pháp luật là KHÔNG hình sự hóa tranh chấp dân sự — bác nộp đơn kiện sang Tòa án nhân dân khu vực nhé!"',
        badgeTitle: 'Hình Sự Hóa Chuyện Nợ Nần Bạn Bè',
        punchlineTip: 'Vay tiền có giấy tờ, không bỏ trốn/gian dối → Kiện dân sự tại TAND khu vực, KHÔNG báo Công an!',
        npcMood: 'facepalm',
        effectType: 'whistle-shake',
      },
      BTP: {
        dialogue:
          'Chấp hành viên THADS (Bộ Tư pháp) xua tay: "Ấy khoan! Bên em chỉ đi cưỡng chế đòi tiền KHI ĐÃ CÓ BẢN ÁN của Tòa tuyên thắng kiện thôi! Giờ bác mới có mỗi tờ giấy viết tay thì phải nộp sang Tòa án nhân dân khu vực xét xử trước đã!"',
        badgeTitle: 'Chưa Xử Án Đã Đòi Kê Biên',
        punchlineTip: 'Phải kiện ở Tòa án (TAND) lấy bản án trước, sau đó mới sang Thi hành án (BTP).',
        npcMood: 'shocked',
        effectType: 'stamp-reject',
      },
      NHNN: {
        dialogue:
          'Thanh tra Ngân hàng bật cười: "Bác cho bạn vay tay đôi chứ bác có phải ngân hàng thương mại đâu mà tìm Ngân hàng Nhà nước đòi nợ hộ thế này? Sang Tòa án nhân dân khu vực nộp đơn kiện dân sự đi bác ơi!"',
        badgeTitle: 'Tự Phong Làm Ngân Hàng Cá Nhân',
        punchlineTip: 'Nợ cá nhân giữa hai người dân thuộc thẩm quyền Tòa án nhân dân (TAND).',
        npcMood: 'laughing',
        effectType: 'paper-fly',
      },
    },
    tags: ['doi-no-dan-su', 'khong-hinh-su-hoa', 'TAND-khu-vuc', 'TAND'],
  },
  {
    id: 257,
    code: 'HS-257',
    chapter: 9,
    title: 'Chủ nhà quỵt tiền đặt cọc thuê mặt bằng kinh doanh',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Võ Thị Thảo Vy',
      age: 29,
      job: 'Chủ chuỗi tiệm trà sữa',
      avatar: '🧋',
      hometown: 'Phường Cao Lãnh, tỉnh Đồng Tháp',
      currentResidence: 'Phường Tân Bình, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Vy đặt cọc 60 triệu đồng (có hợp đồng đặt cọc ghi rõ phạt cọc gấp đôi nếu hủy kèo) để thuê căn nhà mặt tiền mở tiệm trà sữa. Trước ngày bàn giao 3 hôm, chủ nhà âm thầm ký cho bên khác thuê giá cao hơn rồi phủi tay, không chịu trả lại cả 60 triệu tiền cọc lẫn tiền phạt cọc. Chị Vy cần khởi kiện tại cơ quan nào?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Tòa án nhân dân khu vực nơi bị đơn (chủ nhà) cư trú hoặc nơi thực hiện hợp đồng thuê mặt bằng',
      escalationPath: [
        'Lập vi bằng/chứng cứ việc chủ nhà từ chối bàn giao mặt bằng và giao cho bên thứ ba',
        'Nộp đơn khởi kiện tranh chấp hợp đồng đặt cọc tại Tòa án nhân dân khu vực',
        'Tham gia hòa giải tại Tòa; nếu không thành, Tòa mở phiên tòa xét xử buộc hoàn cọc và bồi thường phạt cọc',
      ],
      documents: [
        'Đơn khởi kiện tranh chấp hợp đồng đặt cọc',
        'Hợp đồng đặt cọc và biên lai chuyển khoản 60 triệu đồng',
        'Tin nhắn, ghi âm hoặc bằng chứng chủ nhà vi phạm cam kết giao nhà',
      ],
      explanation:
        'Tranh chấp hợp đồng đặt cọc thuê mặt bằng, mua bán xe hay mua bán nhà là tranh chấp dân sự về nghĩa vụ hợp đồng — thẩm quyền giải quyết độc lập thuộc Tòa án nhân dân.',
      lawNote2025:
        'Từ 01/07/2025, tranh chấp hợp đồng đặt cọc dân sự do 355 Tòa án nhân dân khu vực thụ lý xét xử sơ thẩm.',
    },
    tags: ['dat-coc', 'thue-mat-bang', 'hop-dong-dan-su', 'TAND'],
  },
  {
    id: 258,
    code: 'HS-258',
    chapter: 9,
    title: 'Hủy hợp đồng thi công nội thất làm ẩu sai cam kết',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Lương Gia Khánh',
      age: 36,
      job: 'Kiến trúc sư độc lập',
      avatar: '📐',
      hometown: 'Phường Gia Viên, TP. Hải Phòng',
      currentResidence: 'Phường Hoàng Mai, TP. Hà Nội',
      incidentLocation: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Anh Khánh ký hợp đồng 280 triệu thuê một công ty nội thất thi công căn hộ bằng gỗ công nghiệp lõi xanh chống ẩm An Cường theo đúng bản vẽ. Anh đã tạm ứng 70% nhưng phát hiện công ty tráo toàn bộ bằng ván dăm rẻ tiền cong vênh, trễ tiến độ 2 tháng rồi bỏ mặc công trình. Hai bên không thương lượng được, anh muốn yêu cầu tuyên hủy hợp đồng và buộc công ty hoàn tiền, bồi thường.',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Tòa án nhân dân khu vực nơi công ty nội thất (bị đơn) đặt trụ sở chính (hoặc nơi thực hiện hợp đồng theo thỏa thuận)',
      escalationPath: [
        'Lập biên bản hiện trạng / vi bằng Thừa phát lại ghi nhận vật liệu sai cam kết và tiến độ bỏ dở',
        'Nộp đơn khởi kiện yêu cầu chấm dứt/hủy hợp đồng dịch vụ và bồi thường thiệt hại tại TAND khu vực',
        'Trường hợp hợp đồng có điều khoản trọng tài thương mại thì khởi kiện tại Trung tâm Trọng tài; nếu không, TAND khu vực xét xử',
      ],
      documents: [
        'Hợp đồng thi công nội thất, bảng báo giá vật liệu và bản vẽ đính kèm',
        'Chứng từ chuyển khoản tạm ứng 70%',
        'Hình ảnh, biên bản hiện trạng hoặc kết quả giám định vật liệu sai hợp đồng',
      ],
      explanation:
        'Yêu cầu tuyên hủy hợp đồng dân sự/dịch vụ và buộc hoàn trả tiền tạm ứng, bồi thường do vi phạm nghĩa vụ hợp đồng là thẩm quyền xét xử của Tòa án nhân dân.',
      lawNote2025:
        'Từ 01/07/2025, các tranh chấp hợp đồng dịch vụ, thi công sửa chữa được thụ lý tại TAND khu vực (thay thế TAND cấp huyện cũ).',
    },
    tags: ['huy-hop-dong', 'thi-cong-noi-that', 'tranh-chap-dich-vu', 'TAND'],
  },
  {
    id: 259,
    code: 'HS-259',
    chapter: 9,
    title: 'Nhà hàng xóm đào móng làm nứt tường, kiện đòi bồi thường',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Đinh Công Minh',
      age: 55,
      job: 'Thợ sửa điện lạnh',
      avatar: '🔧',
      hometown: 'Phường Nha Trang, tỉnh Khánh Hòa',
      currentResidence: 'Phường Nha Trang, tỉnh Khánh Hòa',
      incidentLocation: 'Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      'Hàng xóm xây nhà 5 tầng đào móng sát vách làm nhà cấp 4 của ông Minh bị lún nền, nứt xé tường dài 4 mét và vỡ ống nước. UBND phường đã lập biên bản đình chỉ thi công và tổ chức hòa giải hai lần nhưng hàng xóm chỉ chịu đền 5 triệu trong khi chi phí gia cố sửa chữa thực tế lên tới 95 triệu. Ông Minh cần khởi kiện đòi bồi thường thiệt hại ngoài hợp đồng ở đâu?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Nộp đơn khởi kiện đòi bồi thường thiệt hại ngoài hợp đồng tại Tòa án nhân dân khu vực nơi xảy ra thiệt hại / nơi bị đơn cư trú',
      escalationPath: [
        'Thu thập biên bản kiểm tra hiện trạng của UBND phường và đề nghị trưng cầu giám định thiệt hại xây dựng',
        'Nộp đơn khởi kiện tại TAND khu vực yêu cầu bồi thường đúng thiệt hại thực tế',
        'Sau khi có bản án có hiệu lực, nếu hàng xóm không tự nguyện đền bù thì yêu cầu Phòng THADS khu vực cưỡng chế',
      ],
      documents: [
        'Đơn khởi kiện đòi bồi thường thiệt hại ngoài hợp đồng',
        'Biên bản làm việc/hòa giải không thành của UBND phường',
        'Ảnh chụp vết nứt, dự toán chi phí sửa chữa hoặc kết quả giám định thiệt hại',
      ],
      explanation:
        'UBND xã/phường và ngành Xây dựng chỉ kiểm tra trật tự xây dựng, đình chỉ thi công và xử phạt vi phạm hành chính; còn việc buộc bên gây thiệt hại phải đền bao nhiêu tiền cho nhà bị nứt là tranh chấp bồi thường thiệt hại ngoài hợp đồng, do Tòa án nhân dân phân xử.',
      lawNote2025:
        'Tranh chấp bồi thường thiệt hại ngoài hợp đồng do xây dựng lân cận được giải quyết sơ thẩm tại 355 TAND khu vực từ 01/07/2025.',
    },
    customWrongReactions: {
      BXD: {
        dialogue:
          'Kỹ sư Sở Xây dựng giải thích rõ: "Đình chỉ thi công và phạt hành chính vì làm ảnh hưởng công trình lân cận thì bên Xây dựng với UBND phường làm rồi đó bác! Còn bắt hàng xóm móc hầu bao đền đúng 95 triệu sửa nhà thì chỉ có Tòa án nhân dân khu vực mới ra bản án cưỡng chế được nhé!"',
        badgeTitle: 'Bắt Kỹ Sư Xây Dựng Ra Án Đền Tiền',
        punchlineTip: 'Phạt xây dựng thuộc ngành Xây dựng, nhưng buộc đền bù thiệt hại dân sự thuộc Tòa án (TAND).',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an lắc đầu: "Đào móng vô ý làm nứt nhà hàng xóm là bồi thường thiệt hại dân sự ngoài hợp đồng, không phải cố ý đập phá tài sản hình sự — bác mang biên bản phường sang Tòa án nhân dân khu vực khởi kiện nhé!"',
        badgeTitle: 'Báo Hình Sự Vì Móng Nhà Hàng Xóm',
        punchlineTip: 'Đòi bồi thường thiệt hại ngoài hợp đồng nộp đơn tại TAND khu vực.',
        npcMood: 'confused',
        effectType: 'whistle-shake',
      },
    },
    tags: ['boi-thuong-thiet-hai', 'nut-nha', 'ngoai-hop-dong', 'TAND'],
  },
  {
    id: 260,
    code: 'HS-260',
    chapter: 9,
    title: 'Khởi kiện hủy quyết định xử phạt hành chính sai luật ra Tòa',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Văn Kiên',
      age: 44,
      job: 'Chủ cơ sở sản xuất đá sạch',
      avatar: '🧊',
      hometown: 'Phường Tam Kỳ, TP. Đà Nẵng',
      currentResidence: 'Phường Tam Kỳ, TP. Đà Nẵng',
      incidentLocation: 'Phường Tam Kỳ, TP. Đà Nẵng',
    },
    situation:
      'Ông Kiên bị ban hành một Quyết định xử phạt vi phạm hành chính 45 triệu đồng không đúng thẩm quyền và không lập biên bản vi phạm tại hiện trường theo luật định. Ông không muốn gửi đơn khiếu nại lên chính cơ quan hành chính nữa mà muốn khởi kiện thẳng vụ án hành chính yêu cầu tuyên hủy quyết định xử phạt trái luật này. Ông nộp đơn ở đâu?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Nộp đơn khởi kiện vụ án hành chính tại Tòa án nhân dân có thẩm quyền (TAND khu vực hoặc TAND cấp tỉnh tùy cấp ban hành quyết định bị kiện)',
      escalationPath: [
        'Kiểm tra thời hiệu khởi kiện vụ án hành chính (trong vòng 01 năm kể từ ngày nhận hoặc biết được quyết định)',
        'Nộp đơn khởi kiện vụ án hành chính kèm quyết định xử phạt tới TAND khu vực (nếu kiện quyết định cấp xã/cơ quan tương đương) hoặc TAND cấp tỉnh (nếu kiện quyết định UBND/Chủ tịch UBND cấp tỉnh)',
        'Tham gia đối thoại và phiên tòa xét xử hành chính công khai, độc lập',
      ],
      documents: [
        'Đơn khởi kiện vụ án hành chính theo mẫu',
        'Bản sao Quyết định xử phạt vi phạm hành chính bị khởi kiện',
        'Tài liệu, chứng cứ chứng minh quyết định ban hành sai trình tự, thẩm quyền hoặc sai sự thật',
      ],
      explanation:
        'Theo Luật Tố tụng hành chính, công dân có quyền lựa chọn khiếu nại hành chính HOẶC khởi kiện trực tiếp vụ án hành chính ra Tòa án nhân dân (cơ quan tư pháp độc lập) để xem xét hủy bỏ quyết định hành chính trái pháp luật.',
      lawNote2025:
        'Từ 01/07/2025, Luật sửa đổi Luật Tổ chức TAND và Luật Tố tụng hành chính phân định thẩm quyền xét xử sơ thẩm án hành chính giữa 355 TAND khu vực và 34 TAND cấp tỉnh.',
    },
    customWrongReactions: {
      TTCP: {
        dialogue:
          'Thanh tra viên gật gù: "Nếu ông chọn đường KHIẾU NẠI hành chính thì gửi lên cấp trên và Thanh tra. Còn đề bài ông đã quyết tâm KHỞI KIỆN vụ án hành chính đòi tuyên hủy quyết định thì phải nộp thẳng sang Tòa án nhân dân — nhánh Tư pháp xét xử độc lập mới đúng luật!"',
        badgeTitle: 'Đi Kiện Hành Chính Lại Vào Cửa Thanh Tra',
        punchlineTip: 'Khởi kiện vụ án hành chính yêu cầu hủy quyết định xử phạt sai luật nộp tại Tòa án (TAND).',
        npcMood: 'awkward',
        effectType: 'gavel-bonk',
      },
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG lắc đầu: "Cổng DVCQG không có thẩm quyền xét xử hay tuyên hủy Quyết định xử phạt vi phạm hành chính của cơ quan nhà nước đâu ông ơi — muốn khởi kiện hủy quyết định phải ra Tòa án nhân dân!"',
        badgeTitle: 'Nhờ Cổng DVCQG Hủy Quyết Định Xử Phạt',
        punchlineTip: 'Tuyên hủy quyết định hành chính qua con đường kiện tụng thuộc Tòa án nhân dân (TAND).',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
    },
    tags: ['an-hanh-chinh', 'khoi-kien-quyet-dinh', 'TAND'],
  },
  {
    id: 261,
    code: 'HS-261',
    chapter: 9,
    title: 'Ly hôn đơn phương tranh chấp quyền nuôi con & căn nhà chung',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Lê Thị Minh Châu',
      age: 33,
      job: 'Kế toán trưởng',
      avatar: '👩',
      hometown: 'Phường Phố Hiến, tỉnh Hưng Yên',
      currentResidence: 'Phường Long Biên, TP. Hà Nội',
      incidentLocation: 'Xã Gia Lâm, TP. Hà Nội',
    },
    situation:
      'Vợ chồng chị Châu ly thân đã hơn 1 năm vì mâu thuẫn không thể hàn gắn. Chồng chị không đồng ý ký đơn thuận tình và kiên quyết tranh quyền nuôi bé gái 5 tuổi cùng căn nhà chung đứng tên hai vợ chồng. Chị Châu muốn nộp đơn ly hôn đơn phương và yêu cầu phân chia tài sản chung thì phải nộp ở đâu?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Tòa án nhân dân khu vực nơi bị đơn (người chồng) đang cư trú hoặc làm việc',
      escalationPath: [
        'Chuẩn bị hồ sơ ly hôn đơn phương và chứng cứ về thu nhập, điều kiện chăm sóc con, giấy tờ tài sản chung',
        'Nộp đơn khởi kiện ly hôn đơn phương tại TAND khu vực nơi bị đơn cư trú (mô hình 355 TAND khu vực từ 01/07/2025)',
        'Thực hiện hòa giải tại Tòa; nếu hòa giải không thành, Tòa án xét xử quyết định ly hôn, quyền nuôi con và chia tài sản',
      ],
      documents: [
        'Đơn khởi kiện ly hôn đơn phương',
        'Bản chính Giấy chứng nhận kết hôn',
        'Bản sao Giấy khai sinh của con và CCCD của hai vợ chồng',
        'Giấy tờ chứng minh tài sản chung (Sổ hồng, đăng ký xe) và thu nhập nuôi con',
      ],
      explanation:
        'Duy nhất Tòa án nhân dân có thẩm quyền giải quyết ly hôn (cả thuận tình và đơn phương), giao quyền nuôi con và chia tài sản vợ chồng; UBND xã hay Sở Tư pháp chỉ đăng ký kết hôn chứ không giải quyết ly hôn.',
      lawNote2025:
        'Từ 01/07/2025, toàn bộ vụ việc hôn nhân gia đình sơ thẩm trước đây thuộc TAND cấp huyện được chuyển về 355 TAND khu vực giải quyết.',
    },
    customWrongReactions: {
      BTP: {
        dialogue:
          'Công chức Tư pháp — Hộ tịch mỉm cười nhẹ nhàng: "Cưới nhau thì tụi em đăng ký giấy kết hôn mừng cho anh chị, chứ chia tay ly hôn giành quyền nuôi con thì UBND xã với Sở Tư pháp bó tay — chị nộp đơn sang Tòa án nhân dân khu vực nơi anh nhà cư trú nhé!"',
        badgeTitle: 'Kết Hôn Chỗ Nào Ra Đấy Trả Giấy',
        punchlineTip: 'Đăng ký kết hôn ở UBND xã (BTP), nhưng ly hôn duy nhất ở Tòa án nhân dân (TAND)!',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['ly-hon', 'nuoi-con', 'chia-tai-san', 'TAND'],
  },
  {
    id: 262,
    code: 'HS-262',
    chapter: 9,
    title: 'Tranh chấp chia di sản thừa kế nhà đất không để lại di chúc',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Thị Kim Oanh',
      age: 46,
      job: 'Giáo viên tiểu học',
      avatar: '👩‍🏫',
      hometown: 'Phường Vinh Lộc, tỉnh Nghệ An',
      currentResidence: 'Phường Trường Vinh, tỉnh Nghệ An',
      incidentLocation: 'Phường Vinh Lộc, tỉnh Nghệ An',
    },
    situation:
      'Cha mẹ chị Oanh qua đời không để lại di chúc, để lại mảnh đất ở 200m² đã có Sổ đỏ. Anh trai cả tự ý khóa cổng giữ sổ đỏ và tuyên bố "con gái đi lấy chồng không có phần". Văn phòng công chứng từ chối làm văn bản khai nhận di sản vì các anh em không thống nhất được. Chị Oanh phải nộp đơn đến cơ quan nào để được phân chia thừa kế công bằng theo pháp luật?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Tòa án nhân dân khu vực nơi có bất động sản (mảnh đất thừa kế) hoặc nơi bị đơn cư trú (lưu ý: tranh chấp chia di sản thừa kế quyền sử dụng đất đã có Sổ đỏ không bắt buộc hòa giải tiền tố tụng ở UBND xã)',
      escalationPath: [
        'Thu thập giấy chứng tử của cha mẹ, giấy khai sinh chứng minh quan hệ thừa kế và trích lục thông tin thửa đất',
        'Nộp đơn khởi kiện yêu cầu chia di sản thừa kế theo pháp luật tại TAND khu vực',
        'Sau khi bản án chia thừa kế có hiệu lực, mang bản án đi đăng ký biến động cấp Sổ đỏ cho phần đất được hưởng',
      ],
      documents: [
        'Đơn khởi kiện chia di sản thừa kế theo pháp luật',
        'Giấy chứng tử của cha mẹ và giấy tờ chứng minh hàng thừa kế thứ nhất',
        'Bản sao Sổ đỏ hoặc văn bản trích lục hồ sơ địa chính thửa đất',
      ],
      explanation:
        'Công chứng chỉ thực hiện phân chia di sản khi TẤT CẢ đồng thừa kế tự nguyện thỏa thuận được. Khi đã phát sinh tranh chấp không đồng thuận, chỉ Tòa án nhân dân mới có thẩm quyền phán quyết chia di sản thừa kế.',
      lawNote2025:
        'Từ 01/07/2025, tranh chấp thừa kế bất động sản trong nước thuộc thẩm quyền sơ thẩm của 355 TAND khu vực.',
    },
    tags: ['thua-ke', 'di-san', 'nha-dat', 'TAND'],
  },
  {
    id: 263,
    code: 'HS-263',
    chapter: 9,
    title: 'Thắng kiện có bản án nhưng bên thua cố tình tẩu tán tài sản',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Đặng Minh Triết',
      age: 41,
      job: 'Chủ đại lý vật liệu xây dựng',
      avatar: '🧱',
      hometown: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
      currentResidence: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    },
    situation:
      'Ông Triết vừa cầm trên tay Bản án dân sự ĐÃ CÓ HIỆU LỰC PHÁP LUẬT của Tòa án tuyên buộc ông Lâm phải trả nợ 320 triệu đồng. Nhưng đã quá 1 tháng ông Lâm vẫn không trả xu nào, lại còn đang rao bán chiếc xe bán tải và chuẩn bị sang tên mảnh đất để tẩu tán tài sản trốn thi hành án. Ông Triết phải nộp đơn yêu cầu phong tỏa, cưỡng chế ngay tới cơ quan nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Nộp đơn yêu cầu thi hành án và đề nghị áp dụng biện pháp bảo đảm ngăn chặn tẩu tán tại Phòng Thi hành án dân sự khu vực (thuộc hệ thống THADS — Bộ Tư pháp)',
      escalationPath: [
        'Nộp Bản án có hiệu lực kèm Đơn yêu cầu thi hành án và thông tin tài sản (biển số xe, thông tin thửa đất) tới Phòng THADS khu vực tương ứng với TAND khu vực đã xét xử sơ thẩm',
        'Chấp hành viên ra quyết định thi hành án và quyết định tạm dừng đăng ký, chuyển quyền sở hữu/sử dụng tài sản ngăn tẩu tán',
        'Tổ chức cưỡng chế kê biên, định giá, bán đấu giá tài sản để thu hồi tiền trả cho ông Triết',
      ],
      documents: [
        'Đơn yêu cầu thi hành án dân sự',
        'Bản chính Bản án/Quyết định của Tòa án đã có hiệu lực pháp luật',
        'Tài liệu xác minh tài sản của người phải thi hành án (biển số xe, số tài khoản, thông tin nhà đất)',
      ],
      explanation:
        'Đây là BẪY CỰC DỄ NHẦM: Tòa án chỉ làm nhiệm vụ XÉT XỬ ra bản án, còn việc tổ chức thi hành, phong tỏa tài khoản, kê biên tài sản cưỡng chế trả tiền lại thuộc hệ thống Thi hành án dân sự trực thuộc BỘ TƯ PHÁP!',
      lawNote2025:
        'Từ 01/07/2025, hệ thống THADS trực thuộc Bộ Tư pháp được sắp xếp lại theo mô hình 34 cơ quan THADS tỉnh/TP và 355 Phòng Thi hành án dân sự khu vực (thay cho Chi cục THADS cấp huyện).',
    },
    customWrongReactions: {
      TAND: {
        dialogue:
          'Thư ký Tòa án xua tay lia lịa: "Án tụi em đã tuyên có hiệu lực đóng dấu đỏ chót rồi bác ơi! Tòa chỉ xét xử chứ không đi kê biên xe hay phong tỏa tài khoản được — bác chạy gấp sang Phòng Thi hành án dân sự khu vực (thuộc Bộ Tư pháp) nộp đơn cưỡng chế ngay kẻo họ tẩu tán mất!"',
        badgeTitle: 'Bắt Thẩm Phán Đi Kê Biên Xe',
        punchlineTip: 'Xét xử ra bản án là Tòa án (TAND), còn cưỡng chế kê biên thu tiền là Thi hành án dân sự (BTP)!',
        npcMood: 'shocked',
        effectType: 'gavel-bonk',
      },
      BCA: {
        dialogue:
          'Chiến sĩ Công an lắc đầu: "Kê biên tài sản, ngăn chặn sang tên nhà đất theo bản án dân sự là nghiệp vụ của Chấp hành viên Phòng Thi hành án dân sự khu vực (Bộ Tư pháp)! Công an chỉ hỗ trợ bảo vệ trật tự khi cơ quan Thi hành án có kế hoạch cưỡng chế thôi bác nhé!"',
        badgeTitle: 'Gọi Công An Đi Kê Biên Nợ Dân Sự',
        punchlineTip: 'Yêu cầu cưỡng chế bản án dân sự nộp tại Phòng THADS khu vực (Bộ Tư pháp).',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
      NHNN: {
        dialogue:
          'Thanh tra Ngân hàng cười trừ: "Muốn phong tỏa tài khoản ngân hàng của bên thua kiện thì phải có Quyết định cưỡng chế của Phòng Thi hành án dân sự khu vực (Bộ Tư pháp) gửi tới ngân hàng nhé bác!"',
        badgeTitle: 'Nhờ Ngân Hàng Tự Đóng Băng Tiền Dân',
        punchlineTip: 'Phong tỏa tài khoản thi hành bản án do cơ quan THADS (Bộ Tư pháp) ra lệnh.',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
    },
    tags: ['thi-hanh-an', 'tau-tan-tai-san', 'cuong-che', '355-THADS', 'BTP'],
  },
  {
    id: 264,
    code: 'HS-264',
    chapter: 9,
    title: 'Cưỡng chế giao con & tiền cấp dưỡng sau bản án ly hôn có hiệu lực',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Thị Hồng Nhung',
      age: 31,
      job: 'Điều dưỡng bệnh viện',
      avatar: '👩‍⚕️',
      hometown: 'Phường Đồng Hới, tỉnh Quảng Trị',
      currentResidence: 'Phường Đồng Hới, tỉnh Quảng Trị',
      incidentLocation: 'Phường Đồng Hới, tỉnh Quảng Trị',
    },
    situation:
      'Bản án ly hôn đã có hiệu lực pháp luật giao bé trai 4 tuổi cho chị Nhung trực tiếp nuôi và buộc chồng cũ cấp dưỡng 4 triệu đồng/tháng. Tuy nhiên, chồng cũ cố tình bế con sang nhà ông bà nội khóa cửa không chịu giao, cũng chẳng chuyển tiền cấp dưỡng suốt 5 tháng qua. Chị Nhung cần nộp đơn yêu cầu tổ chức thi hành bản án ở đâu?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Phòng Thi hành án dân sự khu vực (thuộc THADS tỉnh — Bộ Tư pháp) nơi TAND khu vực đã xét xử sơ thẩm vụ án ly hôn',
      escalationPath: [
        'Nộp Bản án ly hôn có hiệu lực và Đơn yêu cầu thi hành án giao người chưa thành niên + nghĩa vụ cấp dưỡng tại Phòng THADS khu vực',
        'Chấp hành viên tống đạt quyết định thi hành án, ấn định thời hạn tự nguyện giao con và đóng cấp dưỡng',
        'Nếu vẫn cố tình chống đối, Phòng THADS khu vực xử phạt hành chính, khấu trừ lương cấp dưỡng và tổ chức cưỡng chế giao con theo luật',
      ],
      documents: [
        'Đơn yêu cầu thi hành án dân sự',
        'Bản án ly hôn đã có hiệu lực pháp luật',
        'Thông tin nơi ở hiện tại và nơi làm việc (để khấu trừ thu nhập) của người phải thi hành án',
      ],
      explanation:
        'Thi hành nghĩa vụ giao con và thu tiền cấp dưỡng sau khi bản án ly hôn có hiệu lực thuộc thẩm quyền của cơ quan Thi hành án dân sự (Bộ Tư pháp).',
      lawNote2025:
        'Từ 01/07/2025, yêu cầu cưỡng chế bản án hôn nhân gia đình được nộp tại 355 Phòng Thi hành án dân sự khu vực trực thuộc hệ thống THADS (Bộ Tư pháp).',
    },
    tags: ['giao-con', 'cap-duong', 'thi-hanh-an', 'BTP'],
  },
  {
    id: 265,
    code: 'HS-265',
    chapter: 9,
    title: 'Hộ nghèo cần cử luật sư trợ giúp pháp lý miễn phí đi kiện đòi đất',
    difficulty: 'basic',
    persona: {
      name: 'Cụ Nguyễn Thị Mùi',
      age: 74,
      job: 'Người cao tuổi thuộc hộ nghèo',
      avatar: '👵',
      hometown: 'Xã Yên Khánh, tỉnh Ninh Bình',
      currentResidence: 'Xã Yên Khánh, tỉnh Ninh Bình',
    },
    situation:
      'Cụ Mùi sống một mình, thuộc diện hộ nghèo và có công với cách mạng, vừa bị người cháu họ lừa ký giấy chuyển nhượng ngôi nhà duy nhất. Cụ muốn có luật sư đứng ra tư vấn, soạn đơn và tham gia bảo vệ quyền lợi cho cụ tại phiên tòa nhưng hoàn toàn không có tiền thuê luật sư tư nhân. Cụ có thể yêu cầu hỗ trợ miễn phí ở cơ quan nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'THUONG_TRU',
      firstStop:
        'Trung tâm Trợ giúp pháp lý nhà nước (trực thuộc Sở Tư pháp tỉnh — ngành Bộ Tư pháp)',
      escalationPath: [
        'Nộp đơn yêu cầu trợ giúp pháp lý tại Trung tâm Trợ giúp pháp lý nhà nước tỉnh hoặc chi nhánh gần nhất (có thể nhờ UBND xã hướng dẫn gửi)',
        'Trung tâm kiểm tra điều kiện hộ nghèo/người có công và ra quyết định cử Trợ giúp viên pháp lý hoặc Luật sư ký hợp đồng bảo vệ miễn phí 100%',
        'Người thực hiện trợ giúp pháp lý đại diện soạn hồ sơ và tham gia tố tụng bảo vệ cụ tại Tòa án',
      ],
      documents: [
        'Đơn yêu cầu trợ giúp pháp lý (có thể được hỗ trợ viết tại chỗ)',
        'Giấy chứng nhận hộ nghèo hoặc giấy tờ chứng minh người có công với cách mạng',
        'Giấy tờ liên quan đến ngôi nhà và giao dịch bị lừa ký',
      ],
      explanation:
        'Hoạt động Trợ giúp pháp lý miễn phí của Nhà nước dành cho người nghèo, người có công, trẻ em, người dân tộc thiểu số ở vùng đặc biệt khó khăn do hệ thống Trung tâm Trợ giúp pháp lý nhà nước thuộc Sở Tư pháp (Bộ Tư pháp) thực hiện.',
    },
    tags: ['tro-giup-phap-ly', 'luat-su-mien-phi', 'ho-ngheo', 'BTP'],
  },
  {
    id: 266,
    code: 'HS-266',
    chapter: 9,
    title: 'Liên ngành: Ngân hàng ép mua bảo hiểm nhân thọ "đội lốt gửi tiết kiệm"',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Vợ chồng anh Cao Minh Tuấn',
      age: 37,
      job: 'Kỹ sư cơ khí',
      avatar: '👨‍👩‍👦',
      hometown: 'Phường Dĩ An, TP. Hồ Chí Minh',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Khi giải ngân khoản vay mua chung cư 2 tỷ, nhân viên ngân hàng ép vợ chồng anh Tuấn ký hợp đồng bảo hiểm nhân thọ 45 triệu/năm với một công ty bảo hiểm đối tác, đồng thời nhân viên tư vấn bảo hiểm lại cố tình ghi sai nghề nghiệp và quảng cáo mập mờ rằng "đóng 3 năm rút cả gốc lẫn lãi cao hơn gửi tiết kiệm". Sau khi phát hiện nếu hủy sớm sẽ mất trắng, anh Tuấn muốn tố cáo cả ngân hàng ép bán lẫn công ty bảo hiểm tư vấn gian dối để đòi hủy hợp đồng hoàn phí. Anh cần gõ 2 cơ quan nào?',
    primaryAgencies: ['NHNN', 'BTC'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Gửi đơn đồng thời tới: (1) Cơ quan Thanh tra, giám sát ngân hàng — Ngân hàng Nhà nước (xử lý ngân hàng ép mua bảo hiểm) VÀ (2) Cục Quản lý, giám sát bảo hiểm — Bộ Tài chính (xử lý công ty bảo hiểm tư vấn gian dối & bảo vệ quyền hủy hợp đồng)',
      escalationPath: [
        'Gửi văn bản khiếu nại yêu cầu hủy hợp đồng vô hiệu do bị lừa dối tới cả Ngân hàng thương mại và Công ty bảo hiểm nhân thọ',
        'Gửi đơn tố cáo hành vi ép mua bảo hiểm khi vay vốn qua Đường dây nóng Thanh tra giám sát Ngân hàng Nhà nước (NHNN)',
        'Gửi đơn tố cáo vi phạm tư vấn, ghi sai hồ sơ yêu cầu bảo hiểm tới Cục Quản lý, giám sát bảo hiểm (Bộ Tài chính)',
      ],
      documents: [
        'Hợp đồng bảo hiểm nhân thọ, hồ sơ yêu cầu bảo hiểm bị ghi sai thông tin',
        'Hợp đồng tín dụng và chứng từ giải ngân cùng ngày đóng phí bảo hiểm',
        'Ghi âm, tin nhắn nhân viên ngân hàng ép mua và nhân viên bảo hiểm tư vấn sai bản chất sản phẩm',
      ],
      explanation:
        'Mô hình bán bảo hiểm qua ngân hàng (bancassurance) chịu sự quản lý song song của 2 cơ quan: Ngân hàng Nhà nước giám sát tổ chức tín dụng (cấm ép mua khi vay vốn), còn Bộ Tài chính (Cục Quản lý, giám sát bảo hiểm) giám sát doanh nghiệp bảo hiểm và đại lý bảo hiểm!',
      lawNote2025:
        'Luật Kinh doanh bảo hiểm và Luật Các tổ chức tín dụng 2024 thiết lập cơ chế phối hợp thanh tra liên ngành giữa NHNN và Bộ Tài chính để xử lý triệt để nạn ép bán bảo hiểm qua ngân hàng.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Công an lưu ý: "Trước hết vụ này là sai phạm chuyên ngành bancassurance giữa ngân hàng và hãng bảo hiểm — bạn phải gửi đơn ngay tới Thanh tra Ngân hàng Nhà nước và Cục Quản lý giám sát bảo hiểm (Bộ Tài chính) để thanh tra xử phạt và buộc giải quyết quyền lợi; chỉ khi có dấu hiệu lừa đảo chiếm đoạt tài sản có tổ chức mới chuyển sang điều tra hình sự nhé!"',
        badgeTitle: 'Bỏ Quên Cả Hai Ông Lớn Tài Chính',
        punchlineTip: 'Bancassurance sai phạm cần phối hợp 2 cửa: Ngân hàng Nhà nước (NHNN) + Bộ Tài chính (BTC).',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
      BCT: {
        dialogue:
          'Cán bộ Công Thương xua tay: "Cả ngân hàng lẫn bảo hiểm nhân thọ đều có hai cơ quan quản lý chuyên sâu riêng là Ngân hàng Nhà nước và Bộ Tài chính — bên Công Thương không cấp phép hai mảng này bạn ơi!"',
        badgeTitle: 'Tìm Hàng Giả Trong Hợp Đồng Bảo Hiểm',
        punchlineTip: 'Ngân hàng thuộc NHNN; Công ty bảo hiểm thuộc Bộ Tài chính (BTC).',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
    },
    tags: ['bancassurance', 'bao-hiem-nhan-tho', 'lien-nganh', 'NHNN', 'BTC'],
  },
  {
    id: 267,
    code: 'HS-267',
    chapter: 9,
    title: 'Liên ngành: Khởi kiện đòi nợ hợp đồng rồi cưỡng chế kê biên tài sản',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Phạm Hữu Nghĩa',
      age: 45,
      job: 'Giám đốc xưởng cơ khí',
      avatar: '🏭',
      hometown: 'Phường Hải An, TP. Hải Phòng',
      currentResidence: 'Phường Hải An, TP. Hải Phòng',
      incidentLocation: 'Phường Hải An, TP. Hải Phòng',
    },
    situation:
      'Một đối tác thi công nợ xưởng ông Nghĩa 450 triệu tiền gia công kết cấu thép đã quá hạn 8 tháng theo hợp đồng kinh tế, nay nghe tin đối tác sắp thanh lý toàn bộ máy móc kho xưởng để trốn nợ. Ông Nghĩa muốn biết trọn bộ lộ trình 2 cơ quan bắt buộc phải đi qua: từ lúc nộp đơn kiện đòi nợ, xin phong tỏa ngăn tẩu tán đến lúc cưỡng chế bán tài sản thu tiền về túi.',
    primaryAgencies: ['TAND', 'BTP'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Bước 1: Nộp đơn khởi kiện & yêu cầu áp dụng biện pháp khẩn cấp tạm thời tại Tòa án nhân dân khu vực; Bước 2: Sau khi có quyết định/bản án, nộp yêu cầu tổ chức cưỡng chế tại Phòng Thi hành án dân sự khu vực (Bộ Tư pháp)',
      escalationPath: [
        'Khởi kiện tranh chấp hợp đồng kinh doanh thương mại tại TAND khu vực kèm đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời (phong tỏa tài sản/tài khoản)',
        'Khi TAND khu vực ra Quyết định áp dụng biện pháp khẩn cấp tạm thời hoặc Bản án có hiệu lực, chuyển ngay sang Phòng THADS khu vực (Bộ Tư pháp)',
        'Chấp hành viên Phòng THADS khu vực tổ chức kê biên, thẩm định giá, đấu giá máy móc/tài sản để thu hồi đủ 450 triệu trả cho xưởng ông Nghĩa',
      ],
      documents: [
        'Đơn khởi kiện và Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời (gửi TAND khu vực)',
        'Hợp đồng gia công, biên bản giao nhận hàng, đối chiếu công nợ và hóa đơn VAT',
        'Đơn yêu cầu thi hành án và Bản án/Quyết định có hiệu lực (gửi Phòng THADS khu vực — BTP)',
      ],
      explanation:
        'Trình tự tư pháp dân sự tại Việt Nam tách bạch rõ hai cơ quan độc lập: Tòa án nhân dân (TAND) xét xử tuyên nghĩa vụ trả nợ và ra lệnh khẩn cấp tạm thời; còn cơ quan Thi hành án dân sự thuộc Bộ Tư pháp (BTP) trực tiếp đi tổ chức kê biên, đấu giá, cưỡng chế thu tiền!',
      lawNote2025:
        'Từ 01/07/2025, quy trình khép kín ở cơ sở được vận hành tương ứng giữa 355 Tòa án nhân dân khu vực và 355 Phòng Thi hành án dân sự khu vực.',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Cán bộ Công an lắc đầu: "Nợ hợp đồng kinh tế giữa hai doanh nghiệp vẫn phải đi theo cặp bài trùng Tòa án nhân dân (xét xử, ra lệnh phong tỏa) và Thi hành án dân sự — Bộ Tư pháp (cưỡng chế kê biên), Công an không đi đòi nợ hợp đồng thay doanh nghiệp đâu anh!"',
        badgeTitle: 'Nhờ Công An Đòi Nợ Hợp Đồng Xưởng Thép',
        punchlineTip: 'Lộ trình đòi nợ hợp đồng trọn gói: Tòa án xét xử (TAND) → Thi hành án cưỡng chế (BTP).',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
    },
    tags: ['khoi-kien', 'cuong-che-tai-san', 'lien-nganh', 'TAND', 'BTP'],
  },
  {
    id: 268,
    code: 'HS-268',
    chapter: 9,
    title: 'Liên ngành: Cán bộ địa chính vòi tiền lót tay trong hồ sơ tách thửa',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Văn Lực',
      age: 49,
      job: 'Nông dân trồng cà phê',
      avatar: '☕',
      hometown: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      currentResidence: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      incidentLocation: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
    },
    situation:
      'Ông Lực nộp hồ sơ xin tách thửa đất vườn chia cho 2 con hoàn toàn đủ điều kiện diện tích tối thiểu. Thế nhưng một cán bộ địa chính cố tình vẽ ra lỗi trích đo sai ranh giới rồi nhắn tin đòi ông "lót tay 25 triệu" để bỏ qua và ký nhanh. Ông Lực vừa muốn tố cáo hành vi vòi vĩnh nhũng nhiễu của cán bộ, vừa cần cơ quan chuyên môn đất đai rà soát lại bản trích đo và giải quyết đúng hạn hồ sơ tách thửa.',
    primaryAgencies: ['TTCP', 'BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Đồng thời gửi: (1) Đơn tố cáo hành vi nhũng nhiễu, vòi vĩnh tới Thanh tra tỉnh (ngành Thanh tra Chính phủ) VÀ (2) Đơn kiến nghị kiểm tra lại trích đo, giải quyết hồ sơ tách thửa tới Sở Nông nghiệp và Môi trường (Văn phòng Đăng ký đất đai)',
      escalationPath: [
        'Gửi đơn tố cáo kèm tin nhắn, ghi âm đòi tiền lót tay tới Thanh tra tỉnh (hệ thống thanh tra 2 cấp 2025)',
        'Gửi đơn đề nghị kiểm tra chuyên môn hồ sơ trích đo và đôn đốc trả kết quả tách thửa tới Văn phòng Đăng ký đất đai / Sở Nông nghiệp và Môi trường',
        'Nếu phát hiện nhận hối lộ, Thanh tra chuyển hồ sơ sang Cơ quan điều tra xử lý hình sự',
      ],
      documents: [
        'Đơn tố cáo hành vi nhũng nhiễu, đòi tiền của cán bộ địa chính kèm chứng cứ tin nhắn/ghi âm',
        'Giấy biên nhận hồ sơ tách thửa, bản sao Sổ đỏ và mảnh trích đo địa chính',
      ],
      explanation:
        'Vụ việc có hai mặt cần xử lý song song: Hành vi tiêu cực, vòi tiền "lót tay" của cán bộ do ngành Thanh tra (Thanh tra tỉnh / TTCP) xác minh kỷ luật; còn việc kiểm định lại trích đo địa chính và tiếp tục cấp sổ tách thửa thuộc chuyên môn ngành Nông nghiệp và Môi trường (BNNMT).',
      lawNote2025:
        'Từ năm 2025, Bộ Nông nghiệp và Môi trường thống nhất quản lý đất đai (hợp nhất TN&MT + NN&PTNT), còn Thanh tra tinh gọn 2 cấp (TTCP & Thanh tra tỉnh) xử lý tố cáo tiêu cực.',
    },
    customWrongReactions: {
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG nhấn mạnh: "Vụ này có bằng chứng đòi 25 triệu tiền lót tay lại dính tới sai lệch bản trích đo đất đai rồi — bác phải gửi Thanh tra tỉnh (TTCP) xử lý hành vi vòi vĩnh và Sở Nông nghiệp & Môi trường (BNNMT) kiểm tra chuyên môn hồ sơ đất mới triệt để nhé!"',
        badgeTitle: 'Bỏ Quên Cả Thanh Tra Lẫn Địa Chính',
        punchlineTip: 'Cán bộ đất đai vòi tiền + sai trích đo → Thanh tra (TTCP) + Nông nghiệp & Môi trường (BNNMT).',
        npcMood: 'shocked',
        effectType: 'megaphone',
      },
    },
    tags: ['dia-chinh', 'lot-tay', 'tach-thua', 'lien-nganh', 'TTCP', 'BNNMT'],
  },
  {
    id: 269,
    code: 'HS-269',
    chapter: 9,
    title: 'Liên ngành: Công ty tài chính hợp pháp cho nhóm thu nợ đe dọa nơi làm việc',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Lý Thị Thanh Hương',
      age: 30,
      job: 'Nhân viên hành chính',
      avatar: '👩‍💼',
      hometown: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
      currentResidence: 'Phường Tân Sơn Nhất, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Tân Sơn Nhất, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Hương vay tiêu dùng tại một công ty tài chính hợp pháp có giấy phép của Nhà nước. Do bị ốm nằm viện chậm đóng 1 kỳ, đội thu hồi nợ của công ty này gọi điện liên tục vào máy bàn công ty chị chửi bới, vu khống chị "lừa đảo chiếm đoạt tiền", đồng thời nhắn tin đe dọa "sẽ tới tận cổng công ty tạt sơn và rải tờ rơi bôi nhọ". Chị cần gửi đơn tới 2 cơ quan nào để vừa bảo vệ an toàn, vừa xử phạt công ty tài chính?',
    primaryAgencies: ['NHNN', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Song song trình báo: (1) Công an phường/xã hoặc Công an TP.HCM (Bộ Công an) xử lý hành vi đe dọa, làm nhục, gây rối VÀ (2) Ngân hàng Nhà nước Chi nhánh khu vực thanh tra, xử phạt sai phạm thu hồi nợ của công ty tài chính',
      escalationPath: [
        'Ghi âm cuộc gọi chửi bới, chụp tin nhắn đe dọa tạt sơn và xác nhận của đồng nghiệp tại công ty',
        'Trình báo ngay Công an phường nơi làm việc/cư trú để ngăn chặn hành vi khủng bố tinh thần, đe dọa tạt sơn và xử lý hình sự/hành chính đối tượng gọi điện',
        'Gửi đơn phản ánh kèm hợp đồng vay tới NHNN Chi nhánh khu vực yêu cầu thanh tra, xử phạt nặng tổ chức tín dụng vi phạm quy định đôn đốc thu hồi nợ',
      ],
      documents: [
        'Hợp đồng tín dụng với công ty tài chính tiêu dùng',
        'File ghi âm các cuộc gọi vào số máy bàn cơ quan và ảnh chụp tin nhắn đe dọa tạt sơn',
        'Đơn trình báo Công an và Đơn phản ánh gửi Thanh tra NHNN',
      ],
      explanation:
        'Khác với trường hợp chỉ nhắc nợ quá giờ đơn thuần, ở đây công ty tài chính hợp pháp vừa vi phạm quy chế thu hồi nợ của Ngân hàng Nhà nước (NHNN), vừa phát sinh hành vi đe dọa tạt sơn, vu khống bôi nhọ tại nơi làm việc thuộc thẩm quyền xử lý bảo vệ an ninh trật tự của Bộ Công an (BCA)!',
      lawNote2025:
        'NHNN và Bộ Công an duy trì cơ chế phối hợp xử lý nghiêm các công ty tài chính để nhân viên hoặc đơn vị thứ ba sử dụng thủ đoạn đòi nợ kiểu "xã hội đen".',
    },
    customWrongReactions: {
      TAND: {
        dialogue:
          'Thư ký Tòa án hoảng hốt: "Nó dọa mang sơn tới cổng công ty bôi nhọ chị rồi mà chị còn chờ thụ lý án dân sự là không kịp đâu! Gọi ngay Công an (BCA) bảo vệ xử lý kẻ đe dọa, đồng thời báo Thanh tra Ngân hàng Nhà nước (NHNN) sờ gáy công ty tài chính đó ngay!"',
        badgeTitle: 'Bình Tĩnh Chờ Xử Án Giữa Bão Tạt Sơn',
        punchlineTip: 'Công ty tài chính hợp pháp đe dọa bôi nhọ nơi làm việc → Phối hợp NHNN + Công an (BCA).',
        npcMood: 'shocked',
        effectType: 'siren-flash',
      },
    },
    tags: ['cong-ty-tai-chinh', 'de-doa-doi-no', 'lien-nganh', 'NHNN', 'BCA'],
  },
  {
    id: 270,
    code: 'HS-270',
    chapter: 9,
    title: 'Liên ngành: Cán bộ thuế gợi ý "chia phần trăm" khi duyệt hoàn thuế GTGT',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Anh Dũng',
      age: 43,
      job: 'Giám đốc công ty xuất khẩu thủy sản',
      avatar: '🦐',
      hometown: 'Phường An Xuyên, tỉnh Cà Mau',
      currentResidence: 'Phường An Xuyên, tỉnh Cà Mau',
      incidentLocation: 'Phường An Xuyên, tỉnh Cà Mau',
    },
    situation:
      'Công ty xuất khẩu tôm của anh Dũng nộp hồ sơ hoàn thuế GTGT 3 tỷ đồng hoàn toàn đầy đủ chứng từ hải quan và thanh toán ngân hàng. Hồ sơ bị kéo dài nhiều tháng không lý do, sau đó một cán bộ quản lý thuế ngỏ ý muốn doanh nghiệp "cắt lại 3%" thì mới trình duyệt giải ngân nhanh. Anh Dũng kiên quyết không hối lộ và muốn tố cáo tiêu cực đồng thời thúc đẩy xử lý đúng luật hồ sơ hoàn thuế.',
    primaryAgencies: ['TTCP', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Gửi đơn đồng thời tới: (1) Thanh tra tỉnh / Thanh tra Chính phủ tố cáo hành vi nhũng nhiễu, vòi vĩnh công vụ VÀ (2) Đường dây nóng / Cục Thuế (Bộ Tài chính) để chấn chỉnh nội bộ và giám sát giải quyết đúng hạn hồ sơ hoàn thuế',
      escalationPath: [
        'Thu thập chứng cứ ghi âm, tin nhắn gợi ý "chia phần trăm" và giấy biên nhận hồ sơ hoàn thuế',
        'Nộp đơn tố cáo hành vi tiêu cực, vòi vĩnh tới Thanh tra tỉnh / Thanh tra Chính phủ',
        'Phản ánh trực tiếp tới lãnh đạo Chi cục Thuế khu vực / Cục Thuế (Bộ Tài chính) để thay đổi cán bộ kiểm tra và giải quyết hoàn thuế đúng thời hạn luật định',
      ],
      documents: [
        'Đơn tố cáo hành vi vòi vĩnh kèm băng ghi âm/tin nhắn',
        'Bộ hồ sơ đề nghị hoàn thuế GTGT và thông báo tiếp nhận hồ sơ thuế điện tử',
      ],
      explanation:
        'Ngành Thanh tra (Thanh tra tỉnh / TTCP) xử lý tố cáo hành vi nhũng nhiễu, tiêu cực của cán bộ công chức, còn Bộ Tài chính (hệ thống cơ quan Thuế) là cơ quan trực tiếp quản lý nghiệp vụ hoàn thuế GTGT và chấn chỉnh kỷ luật nội bộ ngành thuế.',
      lawNote2025:
        'Từ năm 2025, ngành Thuế sắp xếp lại thành Cục Thuế (Bộ Tài chính) và các Chi cục Thuế khu vực theo NĐ 29/2025/NĐ-CP; Thanh tra tinh gọn 2 cấp xử lý tố cáo tham nhũng, tiêu cực.',
    },
    tags: ['hoan-thue', 'voi-tien', 'can-bo-thue', 'lien-nganh', 'TTCP', 'BTC'],
  },
];
