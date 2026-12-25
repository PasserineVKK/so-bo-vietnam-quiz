import type { Scenario } from '../../types/game';

export const CHAPTER_10_SCENARIOS: Scenario[] = [
  // =========================================================================
  // PHẦN 1: 15 TÌNH HUỐNG LIÊN NGÀNH (MULTI — 2 CƠ QUAN PHỐI HỢP) [271..285]
  // =========================================================================
  {
    id: 271,
    code: 'HS-271',
    chapter: 10,
    title: 'Mở quán cà phê acoustic có bán rượu bia & tổ chức đêm nhạc sống',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Minh Triều',
      age: 30,
      job: 'Nhạc công & chủ quán cà phê',
      avatar: '🎸',
      hometown: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
      currentResidence: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
      incidentLocation: 'Phường Xuân Hương - Đà Lạt, tỉnh Lâm Đồng',
    },
    situation:
      'Anh Triều đã có giấy đăng ký kinh doanh và chuẩn bị khai trương quán cà phê acoustic có bán kèm bia thủ công/rượu vang tiêu dùng tại chỗ và tổ chức đêm nhạc sống bán phụ thu cuối tuần có ca sĩ khách mời. Để không bị phạt về mảng nghệ thuật biểu diễn lẫn mảng kinh doanh đồ uống có cồn, anh cần làm thủ tục tại 2 ngành nào?',
    primaryAgencies: ['BVHTTDL', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Sở Văn hóa, Thể thao và Du lịch (thông báo/chấp thuận tổ chức biểu diễn nghệ thuật & nghĩa vụ bản quyền âm nhạc) VÀ (2) UBND phường / Sở Công Thương (đăng ký bán rượu, bia tiêu dùng tại chỗ theo chuyên ngành Bộ Công Thương)',
      escalationPath: [
        'Gửi văn bản thông báo tổ chức biểu diễn nghệ thuật tới UBND cấp xã hoặc Sở VHTTDL (theo NĐ 144/2020/NĐ-CP) và thực hiện nghĩa vụ bản quyền tác giả âm nhạc',
        'Đăng ký bán rượu/bia tiêu dùng tại chỗ với cơ quan quản lý thương mại địa phương theo quy định của ngành Công Thương (không bán cho người dưới 18 tuổi)',
        'Chịu sự hậu kiểm của Thanh tra/đoàn kiểm tra văn hóa và Chi cục Quản lý thị trường (Sở Công Thương)',
      ],
      documents: [
        'Văn bản thông báo chương trình biểu diễn nghệ thuật & danh mục bài hát',
        'Giấy đăng ký kinh doanh và bản đăng ký bán rượu/bia tiêu dùng tại chỗ',
        'Hợp đồng/hóa đơn nguồn gốc bia thủ công, rượu vang hợp pháp',
      ],
      explanation:
        'Một quán cà phê acoustic bán bia/rượu vang và hát nhạc sống chạm đồng thời hai lĩnh vực: tổ chức biểu diễn nghệ thuật & bản quyền tác phẩm thuộc Bộ VHTTDL, còn quản lý kinh doanh rượu bia & thương mại thuộc Bộ Công Thương!',
      lawNote2025:
        'Theo NĐ 40/2025/NĐ-CP và mô hình 2 cấp từ 01/07/2025, Chi cục QLTT thuộc Sở Công Thương trực tiếp hậu kiểm hàng hóa/rượu bia, còn Sở VHTTDL quản lý nghệ thuật biểu diễn.',
    },
    customWrongReactions: {
      BTC: {
        dialogue:
          'Chuyên viên ĐKKD (Sở Tài chính) cười xòa: "Giấy phép kinh doanh bạn đã có rồi! Giờ xin chạy show nhạc sống với đăng ký bán rượu bia tiêu dùng tại chỗ là việc của hai ngành Văn hóa Thể thao Du lịch và Công Thương nhé!"',
        badgeTitle: 'Xin Duyệt Playlist Ở Sở Tài Chính',
        punchlineTip: 'Biểu diễn nhạc sống (BVHTTDL) + Kinh doanh rượu bia (BCT).',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
    },
    tags: ['ca-phe-acoustic', 'nhac-song', 'ban-bia-ruou', 'lien-nganh', 'BVHTTDL', 'BCT'],
  },
  {
    id: 272,
    code: 'HS-272',
    chapter: 10,
    title: 'Mang chó cưng xuất cảnh sang Mỹ: Kiểm dịch thú y & Hải quan',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Lê Thảo Nguyên',
      age: 27,
      job: 'Nghiên cứu sinh sang Mỹ',
      avatar: '🐶',
      hometown: 'Phường Sài Gòn, TP. Hồ Chí Minh',
      currentResidence: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Nguyên sắp sang Mỹ định cư và muốn mang theo bé chó Poodle nuôi 5 năm đi cùng chuyến bay quốc tế tại sân bay Tân Sơn Nhất. Ngoài việc gắn microchip và tiêm phòng dại theo chuẩn Mỹ, chị phải làm giấy chứng nhận kiểm dịch động vật xuất khẩu và khai báo thủ tục thông quan xuất cảnh tại sân bay. Chị cần phối hợp 2 cơ quan thuộc 2 bộ nào?',
    primaryAgencies: ['BNNMT', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Chi cục Thú y vùng / Sở Nông nghiệp và Môi trường (cấp Giấy chứng nhận kiểm dịch động vật xuất khẩu) VÀ (2) Chi cục Hải quan cửa khẩu sân bay quốc tế (trực thuộc Bộ Tài chính — làm thủ tục thông quan xuất cảnh)',
      escalationPath: [
        'Đưa thú cưng gắn microchip, tiêm phòng dại, xét nghiệm kháng thể theo yêu cầu nước nhập cảnh',
        'Nộp hồ sơ cấp Giấy chứng nhận kiểm dịch động vật xuất khẩu (Health Certificate) tại cơ quan Thú y vùng thuộc Bộ Nông nghiệp và Môi trường',
        'Mang giấy kiểm dịch tới quầy Hải quan cửa khẩu sân bay (Bộ Tài chính) khai báo thông quan hành lý/động vật sống xuất cảnh',
      ],
      documents: [
        'Sổ tiêm phòng dại, mã số microchip và phiếu xét nghiệm kháng thể dại (FAVN)',
        'Đơn đăng ký kiểm dịch động vật xuất khẩu gửi cơ quan Thú y (BNNMT)',
        'Tờ khai hải quan xuất cảnh, vé máy bay và hộ chiếu chủ nuôi (BTC)',
      ],
      explanation:
        'Từ năm 2025, lĩnh vực thú y và kiểm dịch động vật xuất nhập khẩu thuộc Bộ Nông nghiệp và Môi trường (sau hợp nhất NN&PTNT + TN&MT), còn thủ tục thông quan tại cửa khẩu sân bay do cơ quan Hải quan trực thuộc Bộ Tài chính đảm nhiệm!',
      lawNote2025:
        'Cả hai bộ đều vừa được tái cơ cấu lớn năm 2025: Kiểm dịch thú y → Bộ Nông nghiệp và Môi trường; Hải quan → Bộ Tài chính.',
    },
    customWrongReactions: {
      BNG: {
        dialogue:
          'Chuyên viên Cục Lãnh sự bật cười: "Bên mình cấp hộ chiếu ngoại giao cho người chứ đâu cấp giấy kiểm dịch cho bé Poodle đâu bạn ơi! Khám kiểm dịch thú y sang Bộ Nông nghiệp & Môi trường, còn qua cửa khẩu sân bay thì gặp Hải quan (Bộ Tài chính) nhé!"',
        badgeTitle: 'Xin Visa Ngoại Giao Cho Bé Poodle',
        punchlineTip: 'Mang thú cưng xuất cảnh: Kiểm dịch thú y (BNNMT) + Hải quan cửa khẩu (BTC).',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BYT: {
        dialogue:
          'Bác sĩ Sở Y tế xua tay: "Y tế kiểm dịch người chứ thú cưng chó mèo đi máy bay là kiểm dịch động vật thuộc ngành Thú y — Bộ Nông nghiệp và Môi trường, cộng thêm Hải quan của Bộ Tài chính bạn nhé!"',
        badgeTitle: 'Đưa Chó Poodle Đi Khám Đa Khoa',
        punchlineTip: 'Kiểm dịch động vật thuộc BNNMT (không phải BYT) + Hải quan thuộc BTC.',
        npcMood: 'awkward',
        effectType: 'sweat-drop',
      },
    },
    tags: ['thu-cung-xuat-canh', 'kiem-dich-dong-vat', 'hai-quan', 'lien-nganh', 'BNNMT', 'BTC'],
  },
  {
    id: 273,
    code: 'HS-273',
    chapter: 10,
    title: 'Mở spa thẩm mỹ có xâm lấn: Giấy phép Y tế & Đăng ký doanh nghiệp',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bác sĩ Trần Mỹ Hạnh',
      age: 35,
      job: 'Bác sĩ chuyên khoa da liễu',
      avatar: '💉',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Bác sĩ Hạnh muốn thành lập Công ty TNHH để mở cơ sở thẩm mỹ cung cấp dịch vụ có xâm lấn (tiêm filler, botox, laser điều trị sẹo, nhấn mí). Không thể chỉ mở tiệm spa làm đẹp thông thường, chị bắt buộc phải vừa xin Giấy chứng nhận đăng ký doanh nghiệp vừa xin Giấy phép hoạt động phòng khám chuyên khoa thẩm mỹ. Hai cơ quan quản lý cần làm thủ tục thuộc 2 bộ nào?',
    primaryAgencies: ['BYT', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Phòng Đăng ký kinh doanh — Sở Tài chính (thành lập doanh nghiệp, ngành Bộ Tài chính) VÀ (2) Sở Y tế (thẩm định cấp Giấy phép hoạt động phòng khám chuyên khoa thẩm mỹ, ngành Bộ Y tế)',
      escalationPath: [
        'Nộp hồ sơ đăng ký thành lập Công ty TNHH trên Cổng thông tin quốc gia về ĐKDN (Sở Tài chính thụ lý sau hợp nhất KH&ĐT vào Tài chính năm 2025)',
        'Chuẩn bị cơ sở vật chất, thiết bị y tế, hợp đồng xử lý rác thải y tế và chứng chỉ hành nghề bác sĩ chuyên khoa',
        'Nộp hồ sơ thẩm định, cấp Giấy phép hoạt động khám bệnh, chữa bệnh chuyên khoa thẩm mỹ tại Sở Y tế trước khi đón khách',
      ],
      documents: [
        'Hồ sơ đăng ký thành lập doanh nghiệp (Điều lệ, danh sách thành viên, CCCD)',
        'Giấy phép hành nghề khám chữa bệnh của bác sĩ phụ trách chuyên môn',
        'Danh mục thiết bị y tế, sơ đồ phòng thủ thuật và hợp đồng thu gom rác thải y tế',
      ],
      explanation:
        'Dịch vụ thẩm mỹ có xâm lấn (tiêm chích, phẫu thuật, laser can thiệp da) là ngành nghề kinh doanh có điều kiện về y tế: thành lập doanh nghiệp nộp tại Sở Tài chính (tiếp nhận ĐKKD từ Sở KH&ĐT năm 2025), còn giấy phép hành nghề chuyên môn bắt buộc xin tại Sở Y tế (Bộ Y tế).',
      lawNote2025:
        'Theo NĐ 29/2025/NĐ-CP và NĐ 150/2025/NĐ-CP, Phòng Đăng ký kinh doanh nay trực thuộc Sở Tài chính (Bộ Tài chính), không còn Sở Kế hoạch và Đầu tư!',
    },
    tags: ['spa-xam-lan', 'phong-kham-tham-my', 'DKKD', 'lien-nganh', 'BYT', 'BTC'],
  },
  {
    id: 274,
    code: 'HS-274',
    chapter: 10,
    title: 'Bán đồ ăn vặt đóng hộp trên Shopee: An toàn thực phẩm & Quản lý TMĐT',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Phạm Quỳnh Anh',
      age: 26,
      job: 'Chủ xưởng đồ ăn vặt online',
      avatar: '🍱',
      hometown: 'Phường Quy Nhơn, tỉnh Gia Lai',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Thủ Đức, TP. Hồ Chí Minh',
    },
    situation:
      'Xưởng của chị Quỳnh Anh sản xuất đóng hộp khô gà lá chanh, cơm cháy chà bông và bán hàng nghìn đơn mỗi tháng trên Shopee Mall và TikTok Shop. Để gian hàng không bị khóa sàn và vượt qua các đợt kiểm tra liên ngành, chị cần hoàn thiện giấy chứng nhận cơ sở đủ điều kiện ATTP / tự công bố sản phẩm, đồng thời tuân thủ quy định nhãn hàng hóa, khuyến mãi và kinh doanh thương mại điện tử. Hai ngành quản lý trực tiếp là ai?',
    primaryAgencies: ['BYT', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Sở An toàn thực phẩm / Chi cục ATVSTP thuộc Sở Y tế (chứng nhận đủ điều kiện ATTP & tự công bố sản phẩm đóng gói) VÀ (2) Sở Công Thương / Chi cục Quản lý thị trường (quản lý kinh doanh thương mại điện tử, khuyến mãi, nguồn gốc và chống hàng giả)',
      escalationPath: [
        'Kiểm nghiệm chỉ tiêu an toàn thực phẩm, xin Giấy chứng nhận cơ sở đủ điều kiện ATTP và nộp hồ sơ tự công bố sản phẩm tại cơ quan quản lý ATTP (ngành Y tế / phân công ATTP địa phương)',
        'Thực hiện đúng quy định bán hàng trên sàn TMĐT, niêm yết giá, thông báo chương trình khuyến mãi (nếu có) và đảm bảo nhãn mác, hóa đơn chứng từ chịu kiểm tra của Sở Công Thương / Chi cục QLTT',
      ],
      documents: [
        'Bản tự công bố sản phẩm và Phiếu kết quả kiểm nghiệm ATTP còn hạn 12 tháng',
        'Giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm',
        'Hồ sơ đăng ký kinh doanh, hóa đơn nguyên liệu đầu vào và thông tin gian hàng TMĐT',
      ],
      explanation:
        'Bán thực phẩm đóng gói trên sàn thương mại điện tử chịu quản lý trực tiếp của Bộ Y tế (an toàn vệ sinh thực phẩm, tự công bố chất lượng) và Bộ Công Thương (thương mại điện tử, nhãn mác hàng hóa, chương trình khuyến mãi và kiểm tra của Chi cục Quản lý thị trường).',
      lawNote2025:
        'Từ 2025, Chi cục Quản lý thị trường trực thuộc Sở Công Thương (NĐ 40/2025/NĐ-CP) tăng cường kiểm tra kho hàng bán thực phẩm trên Shopee/TikTok Shop phối hợp cùng cơ quan ATTP.',
    },
    tags: ['do-an-vat', 'Shopee', 'ATTP', 'TMDT', 'lien-nganh', 'BYT', 'BCT'],
  },
  {
    id: 275,
    code: 'HS-275',
    chapter: 10,
    title: 'Nhà máy xả thải làm ô nhiễm sông & trẻ em dị ứng hàng loạt',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trưởng thôn Vũ Văn Hòa',
      age: 52,
      job: 'Trưởng thôn ven sông',
      avatar: '🌊',
      hometown: 'Xã Kim Thành, TP. Hải Phòng',
      currentResidence: 'Xã Kim Thành, TP. Hải Phòng',
      incidentLocation: 'Xã Kim Thành, TP. Hải Phòng',
    },
    situation:
      'Đêm qua một nhà máy dệt nhuộm gần khu dân cư lén xả nước thải đen ngòm, bốc mùi hóa chất nồng nặc thẳng ra con sông đầu nguồn khiến cá chết trắng. Sáng nay hơn 20 trẻ em trong xóm ven sông bị nổi mẩn đỏ toàn thân, buồn nôn và khó thở phải đưa đi cấp cứu. Ông Hòa cần báo khẩn cấp tới 2 ngành nào để vừa xử lý nguồn xả thải ô nhiễm vừa cấp cứu, đánh giá độc tố sức khỏe cho bà con?',
    primaryAgencies: ['BNNMT', 'BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Sở Nông nghiệp và Môi trường (kiểm tra đột xuất, lấy mẫu quan trắc nước thải, đình chỉ hành vi xả thải gây ô nhiễm) VÀ (2) Sở Y tế / Trạm Y tế xã & CDC tỉnh (cấp cứu trẻ em, xét nghiệm độc tố và khuyến cáo bảo vệ sức khỏe cộng đồng)',
      escalationPath: [
        'Đưa ngay trẻ em bị triệu chứng ngộ độc/dị ứng tới Trạm Y tế xã và bệnh viện tuyến trên; báo Sở Y tế / Trung tâm Kiểm soát bệnh tật (CDC) kiểm tra nước sinh hoạt',
        'Báo khẩn UBND xã và Sở Nông nghiệp và Môi trường xuống niêm phong ống xả, lấy mẫu nước sông quan trắc và xử phạt nhà máy',
        'Nếu mức độ xả thải vượt chuẩn nghiêm trọng, Sở NN&MT phối hợp Cảnh sát môi trường xử lý hình sự',
      ],
      documents: [
        'Hình ảnh, video hiện trường cống xả thải và cá chết',
        'Hồ sơ y tế ban đầu của các trẻ em bị dị ứng, khó thở',
        'Đơn phản ánh khẩn cấp của cộng đồng dân cư gửi UBND xã, Sở NN&MT và Sở Y tế',
      ],
      explanation:
        'Sự cố môi trường gây ảnh hưởng sức khỏe cộng đồng cần kích hoạt ngay hai mũi nhọn: ngành Nông nghiệp và Môi trường (xử lý nguồn xả thải, quan trắc ô nhiễm nước/không khí) và ngành Y tế (cấp cứu bệnh nhân, giám sát vệ sinh nước sạch & dịch tễ).',
      lawNote2025:
        'Từ năm 2025, chức năng quản lý môi trường và tài nguyên nước hợp nhất vào Bộ Nông nghiệp và Môi trường (Sở NN&MT).',
    },
    tags: ['xa-thai', 'o-nhiem-song', 'di-ung-tre-em', 'lien-nganh', 'BNNMT', 'BYT'],
  },
  {
    id: 276,
    code: 'HS-276',
    chapter: 10,
    title: 'Tuyển kỹ sư nước ngoài: Giấy phép lao động (Work Permit) & Thẻ tạm trú',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Bảo Ngọc',
      age: 32,
      job: 'Trưởng phòng Nhân sự công ty AI',
      avatar: '🤖',
      hometown: 'Phường Cầu Giấy, TP. Hà Nội',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Công ty công nghệ của chị Ngọc vừa tuyển một kỹ sư AI quốc tịch Đức sang Việt Nam làm việc theo hợp đồng 2 năm. Để chuyên gia này được làm việc và cư trú hợp pháp dài hạn tại Hà Nội, phòng Nhân sự phải làm trọn bộ hai giấy tờ cốt lõi: Giấy phép lao động (Work Permit) và Thẻ tạm trú (TRC). Theo cơ cấu bộ máy mới 2025, chị nộp hồ sơ ở 2 ngành nào?',
    primaryAgencies: ['BNV', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Sở Nội vụ (tiếp nhận mảng cấp Giấy phép lao động cho người nước ngoài từ Sở LĐ-TB&XH năm 2025) VÀ (2) Phòng Quản lý Xuất nhập cảnh — Công an TP. Hà Nội (cấp Thẻ tạm trú ký hiệu LĐ2)',
      escalationPath: [
        'Giải trình nhu cầu sử dụng lao động nước ngoài và nộp hồ sơ xin cấp Giấy phép lao động (Work Permit) tại Sở Nội vụ (Bộ Nội vụ)',
        'Sau khi có Work Permit, ký hợp đồng lao động và nộp hồ sơ bảo lãnh cấp Thẻ tạm trú (thời hạn tối đa 2 năm) tại Phòng Quản lý Xuất nhập cảnh Công an tỉnh/TP (Bộ Công an)',
        'Khai báo tạm trú trực tuyến cho chuyên gia nước ngoài tại Công an phường nơi lưu trú',
      ],
      documents: [
        'Văn bản chấp thuận nhu cầu sử dụng lao động nước ngoài, bằng đại học & xác nhận kinh nghiệm (đã hợp pháp hóa lãnh sự), giấy khám sức khỏe (gửi Sở Nội vụ)',
        'Hộ chiếu gốc, Giấy phép lao động, tờ khai NA6/NA8 bảo lãnh cấp Thẻ tạm trú (gửi Phòng QLXNC Công an)',
      ],
      explanation:
        'Bẫy cập nhật 2025: Mảng lao động, việc làm và cấp Giấy phép lao động cho người nước ngoài đã chuyển từ Bộ LĐ-TB&XH cũ sang BỘ NỘI VỤ (Sở Nội vụ)! Còn thị thực và Thẻ tạm trú luôn thuộc BỘ CÔNG AN (Cục/Phòng Quản lý Xuất nhập cảnh).',
      lawNote2025:
        'Từ 01/03/2025, không còn Bộ/Sở LĐ-TB&XH — toàn bộ thủ tục Work Permit cho chuyên gia nước ngoài được nộp tại Sở Nội vụ.',
    },
    customWrongReactions: {
      BNG: {
        dialogue:
          'Chuyên viên Ngoại giao nhắc khéo: "Chỉ cần hợp pháp hóa lãnh sự bằng cấp nước ngoài thì ghé tụi mình lúc chuẩn bị hồ sơ thôi! Còn hai giấy phép lõi để kỹ sư Đức đi làm và ở lại 2 năm là Work Permit ở Sở Nội vụ (BNV) và Thẻ tạm trú ở Xuất nhập cảnh Công an (BCA) nhé!"',
        badgeTitle: 'Mang Work Permit Sang Bộ Ngoại Giao',
        punchlineTip: 'Chuyên gia nước ngoài làm việc tại VN: Work Permit (BNV) + Thẻ tạm trú (BCA).',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['work-permit', 'the-tam-tru', 'lao-dong-nuoc-ngoai', 'lien-nganh', 'BNV', 'BCA'],
  },
  {
    id: 277,
    code: 'HS-277',
    chapter: 10,
    title: 'Người Việt bị lừa sang nước ngoài giam giữ, mất hộ chiếu: Giải cứu & Điều tra',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Ông Lê Văn Hùng',
      age: 54,
      job: 'Thợ xây',
      avatar: '🆘',
      hometown: 'Phường Long Xuyên, tỉnh An Giang',
      currentResidence: 'Phường Long Xuyên, tỉnh An Giang',
      incidentLocation: 'Khu vực biên giới nước ngoài (đặc khu lừa đảo)',
    },
    situation:
      'Con trai 21 tuổi của ông Hùng bị nhóm môi giới trong nước dụ dỗ sang nước ngoài làm "việc nhẹ lương cao 25 triệu/tháng", nhưng qua tới nơi bị giam lỏng vào ổ lừa đảo trực tuyến, thu sạch hộ chiếu và đòi gia đình chuyển 200 triệu tiền chuộc mới thả. Con ông lén gửi được định vị GPS về nhà. Gia đình cần cầu cứu khẩn cấp 2 cơ quan nào để vừa giải cứu công dân về nước vừa bắt nhóm môi giới buôn người trong nước?',
    primaryAgencies: ['BNG', 'BCA'],
    routing: {
      level: 'NUOC_NGOAI',
      locationRule: 'NUOC_NGOAI',
      firstStop:
        '(1) Tổng đài Bảo hộ công dân (+84 981 84 84 84) / Cục Lãnh sự & Đại sứ quán Việt Nam tại nước sở tại (Bộ Ngoại giao) VÀ (2) Công an tỉnh / Cục Cảnh sát hình sự (Bộ Công an — đường dây nóng 111 / tố giác mua bán người)',
      escalationPath: [
        'Gọi ngay Tổng đài Bảo hộ công dân của Bộ Ngoại giao và cung cấp định vị GPS, ảnh hộ chiếu để Đại sứ quán VN làm việc khẩn cấp với cảnh sát nước sở tại giải cứu & cấp Giấy thông hành hồi hương',
        'Đồng thời nộp đơn tố giác khẩn cấp tới Phòng Cảnh sát hình sự Công an tỉnh An Giang / Cục CSHS (Bộ Công an) để điều tra đường dây môi giới lừa đảo, mua bán người trong nước và phối hợp Interpol/cảnh sát nước bạn',
      ],
      documents: [
        'Tọa độ định vị GPS, tin nhắn cầu cứu và yêu cầu tiền chuộc',
        'Ảnh chụp CCCD, hộ chiếu của nạn nhân',
        'Thông tin, số điện thoại, tài khoản ngân hàng của kẻ môi giới trong nước',
      ],
      explanation:
        'Giải cứu công dân bị nạn, mất hộ chiếu ở nước ngoài cần sự phối hợp chặt chẽ giữa Bộ Ngoại giao (bảo hộ công dân, can thiệp ngoại giao với chính quyền sở tại, cấp giấy thông hành về nước) và Bộ Công an (điều tra, triệt phá đường dây mua bán người xuyên quốc gia).',
      lawNote2025:
        'Tuyệt đối không tự ý chuyển tiền chuộc theo yêu cầu của bọn tội phạm; cần báo ngay song song Bộ Ngoại giao (Bảo hộ công dân) và Bộ Công an.',
    },
    customWrongReactions: {
      BQP: {
        dialogue:
          'Chiến sĩ Trực ban Biên phòng giải thích: "Khi tiếp nhận công dân được trao trả qua cửa khẩu đường bộ thì Bộ đội Biên phòng (BQP) hỗ trợ tiếp nhận ngay. Nhưng để giải cứu người đang bị giam sâu trong lãnh thổ nước ngoài, cấp giấy thông hành hồi hương và phá đường dây buôn người thì gia đình phải gọi ngay Bộ Ngoại giao (Bảo hộ công dân) và Bộ Công an!"',
        badgeTitle: 'Bỏ Qua Bảo Hộ Công Dân Ở Nước Ngoài',
        punchlineTip: 'Giải cứu người Việt mất hộ chiếu ở nước ngoài + phá án mua bán người → Bộ Ngoại giao (BNG) + Bộ Công an (BCA).',
        npcMood: 'salute',
        effectType: 'siren-flash',
      },
    },
    tags: ['bao-ho-cong-dan', 'viec-nhe-luong-cao', 'mua-ban-nguoi', 'lien-nganh', 'BNG', 'BCA'],
  },
  {
    id: 278,
    code: 'HS-278',
    chapter: 10,
    title: 'Trang tin/báo mạng đăng bài sai sự thật kèm tống tiền doanh nghiệp',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Đoàn Thị Thanh Tâm',
      age: 40,
      job: 'Giám đốc thương hiệu mỹ phẩm thiên nhiên',
      avatar: '🌿',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Hoàn Kiếm, TP. Hà Nội',
      incidentLocation: 'Phường Hoàn Kiếm, TP. Hà Nội',
    },
    situation:
      'Một trang thông tin điện tử đăng loạt bài bịa đặt sản phẩm của công ty chị Tâm chứa chất cấm khiến đơn hàng sụt giảm thê thảm. Ngay hôm sau, một người tự xưng phóng viên hẹn gặp chị và ra giá "chuyển 300 triệu ký hợp đồng truyền thông thì gỡ sạch bài, không thì viết tiếp". Theo cơ cấu bộ máy mới 2025, chị cần gửi đơn tới 2 bộ nào để vừa xử phạt báo chí, buộc cải chính gỡ bài vừa bắt quả tang hành vi cưỡng đoạt tài sản?',
    primaryAgencies: ['BVHTTDL', 'BCA'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Cục Báo chí / Cục Phát thanh, Truyền hình & Thông tin điện tử — Bộ VHTTDL (hoặc Sở VHTTDL) xử lý vi phạm báo chí, buộc cải chính gỡ bài VÀ (2) Công an TP. Hà Nội / Bộ Công an điều tra hành vi cưỡng đoạt tài sản',
      escalationPath: [
        'Lập vi bằng các bài viết sai sự thật và lưu giữ toàn bộ tin nhắn, ghi âm ra giá 300 triệu',
        'Trình báo ngay Phòng Cảnh sát hình sự Công an tỉnh/TP (Bộ Công an) tố giác tội Cưỡng đoạt tài sản',
        'Gửi đơn khiếu nại báo chí/trang tin đăng sai sự thật tới Sở VHTTDL hoặc Cục Báo chí / Cục PTTH&TTĐT (Bộ VHTTDL — cơ quan mới tiếp nhận mảng báo chí, thông tin điện tử từ Bộ TT&TT năm 2025)',
      ],
      documents: [
        'Vi bằng chụp bài báo/trang tin sai sự thật và hồ sơ kiểm nghiệm chứng minh sản phẩm đạt chuẩn',
        'File ghi âm, tin nhắn đòi tiền "gỡ bài" 300 triệu đồng',
        'Đơn tố giác tội phạm gửi Công an và đơn phản ánh sai phạm báo chí gửi ngành VHTTDL',
      ],
      explanation:
        'Siêu cập nhật 2025: Mảng Báo chí, Xuất bản và Thông tin điện tử đã chuyển từ Bộ TT&TT cũ sang BỘ VHTTDL! Vì vậy xử lý bài viết sai sự thật, buộc cải chính, thu hồi thẻ nhà báo thuộc Bộ VHTTDL, còn điều tra hành vi tống tiền cưỡng đoạt tài sản thuộc Bộ Công an!',
      lawNote2025:
        'Từ 01/03/2025, Cục Báo chí và Cục PTTH&TTĐT chính thức trực thuộc Bộ Văn hóa, Thể thao và Du lịch — đừng gửi nhầm sang Bộ KH&CN!',
    },
    customWrongReactions: {
      BKHCN: {
        dialogue:
          'Kỹ sư Sở KH&CN lắc đầu lia lịa: "Ôi bẫy 2025 to đùng nha chị! Bộ KH&CN tụi em chỉ nhận mảng Viễn thông, Internet, Bưu chính từ Bộ TT&TT cũ thôi — còn Báo chí, Trang tin điện tử và Mạng xã hội đã chuyển sang Bộ Văn hóa, Thể thao và Du lịch (BVHTTDL) rồi! Kèm thêm tống tiền 300 triệu thì báo ngay cả Bộ Công an (BCA) nữa nhé!"',
        badgeTitle: 'Dính Bẫy Tách Đôi Bộ TT&TT',
        punchlineTip: 'Từ 2025: Báo chí/Trang tin/MXH → BVHTTDL; Viễn thông/SIM → BKHCN; Tống tiền → BCA!',
        npcMood: 'shocked',
        effectType: 'megaphone',
      },
    },
    tags: ['bao-chi', 'tong-tien', 'cai-chinh', 'cap-nhat-2025', 'lien-nganh', 'BVHTTDL', 'BCA'],
  },
  {
    id: 279,
    code: 'HS-279',
    chapter: 10,
    title: 'Xin tách thửa chuyển đất ở rồi xin phép xây dãy nhà trọ',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Nguyễn Văn Sơn',
      age: 56,
      job: 'Chủ đất gần khu công nghiệp',
      avatar: '🏘️',
      hometown: 'Xã Yên Phong, tỉnh Bắc Ninh',
      currentResidence: 'Xã Yên Phong, tỉnh Bắc Ninh',
      incidentLocation: 'Xã Yên Phong, tỉnh Bắc Ninh',
    },
    situation:
      'Ông Sơn có 600m² đất trồng cây lâu năm nằm trong quy hoạch đất ở nông thôn gần khu công nghiệp. Ông muốn tách riêng 200m² chuyển mục đích sang đất ở (thổ cư), sau đó xin Giấy phép xây dựng dãy nhà trọ 3 tầng khép kín cho công nhân thuê. Hai bước thủ tục lớn này thuộc thẩm quyền chuyên môn của 2 ngành nào (và đều thực hiện theo mô hình chính quyền 2 cấp mới)?',
    primaryAgencies: ['BNNMT', 'BXD'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Thủ tục tách thửa & chuyển mục đích đất ở nộp tại UBND xã / Văn phòng Đăng ký đất đai (chuyên ngành Bộ Nông nghiệp và Môi trường) → (2) Thủ tục xin Giấy phép xây dựng nộp tại UBND xã / Sở Xây dựng (chuyên ngành Bộ Xây dựng)',
      escalationPath: [
        'Bước 1: Xin phép chuyển mục đích sử dụng đất từ nông nghiệp sang đất ở và làm thủ tục tách thửa, cập nhật Sổ đỏ (chuyên ngành Bộ NN&MT — thực hiện qua UBND xã / VP Đăng ký đất đai)',
        'Bước 2: Sau khi có Sổ đỏ đất ở, lập bản vẽ thiết kế và xin Giấy phép xây dựng dãy nhà trọ (chuyên ngành Bộ Xây dựng — UBND xã cấp đối với nhà ở riêng lẻ/công trình cấp III–IV từ 01/07/2025)',
        'Hoàn công và đảm bảo thêm điều kiện PCCC cho nhà trọ nhiều phòng trước khi cho thuê',
      ],
      documents: [
        'Đơn xin chuyển mục đích sử dụng đất, tách thửa và bản gốc Sổ đỏ (ngành BNNMT)',
        'Đơn đề nghị cấp Giấy phép xây dựng và 2 bộ bản vẽ thiết kế xây dựng (ngành BXD)',
      ],
      explanation:
        'Nguyên tắc tách bạch bất động sản sau 2025: Mọi chuyện về "đất" (Sổ đỏ, tách thửa, chuyển mục đích đất ở) thuộc Bộ Nông nghiệp và Môi trường; mọi chuyện về "nhà/công trình trên đất" (quy hoạch kiến trúc, Giấy phép xây dựng) thuộc Bộ Xây dựng!',
      lawNote2025:
        'Từ 01/07/2025 (bỏ cấp huyện), cả hai thủ tục trên của hộ gia đình đều được đẩy mạnh phân cấp về trực tiếp Trung tâm Phục vụ hành chính công cấp xã tiếp nhận!',
    },
    tags: ['tach-thua', 'chuyen-dat-o', 'GPXD', 'nha-tro', 'lien-nganh', 'BNNMT', 'BXD'],
  },
  {
    id: 280,
    code: 'HS-280',
    chapter: 10,
    title: 'Xây nhà nằm trong vùng bảo vệ di tích lịch sử quốc gia',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bà Phan Thị Huệ',
      age: 58,
      job: 'Chủ tiệm may áo dài truyền thống',
      avatar: '🏯',
      hometown: 'Phường Phú Xuân, TP. Huế',
      currentResidence: 'Phường Phú Xuân, TP. Huế',
      incidentLocation: 'Phường Phú Xuân, TP. Huế',
    },
    situation:
      'Ngôi nhà cổ của gia đình bà Huệ đã xuống cấp dột nát nhưng lại nằm trong khu vực bảo vệ II (vùng đệm) của một Di tích lịch sử — văn hóa cấp quốc gia. Bà muốn xây lại nhà 3 tầng theo đúng chiều cao khống chế nhưng không được tự ý đập phá xây dựng khi chưa có văn bản đồng ý của cơ quan quản lý di sản lẫn Giấy phép xây dựng. Bà cần thông qua 2 ngành nào?',
    primaryAgencies: ['BXD', 'BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Sở Văn hóa, Thể thao và Du lịch / Cục Di sản văn hóa — Bộ VHTTDL (thẩm định, chấp thuận bằng văn bản không ảnh hưởng yếu tố gốc di tích) VÀ (2) Sở Xây dựng / UBND phường (cấp Giấy phép xây dựng đúng chỉ tiêu chiều cao, kiến trúc)',
      escalationPath: [
        'Xin ý kiến chấp thuận bằng văn bản về phương án kiến trúc, chiều cao công trình tại Sở VHTTDL (hoặc Bộ VHTTDL đối với di tích quốc gia đặc biệt/di sản thế giới)',
        'Đính kèm văn bản chấp thuận của ngành Di sản vào hồ sơ đề nghị cấp Giấy phép xây dựng nộp cho cơ quan quản lý xây dựng (UBND phường / Sở Xây dựng)',
        'Thi công đúng tuyệt đối mật độ, chiều cao và màu sắc mặt đứng đã được phê duyệt',
      ],
      documents: [
        'Bản vẽ phương án thiết kế kiến trúc, mặt đứng và chiều cao công trình',
        'Văn bản thẩm định, đồng ý của cơ quan quản lý di sản văn hóa (BVHTTDL)',
        'Sổ đỏ và Đơn đề nghị cấp Giấy phép xây dựng (BXD)',
      ],
      explanation:
        'Xây dựng nhà ở trong vùng bảo vệ di tích phải kết hợp song song Luật Di sản văn hóa (do Bộ VHTTDL quản lý) và Luật Xây dựng (do Bộ Xây dựng quản lý); nếu tự xây mà thiếu văn bản chấp thuận của ngành Văn hóa sẽ bị cưỡng chế tháo dỡ!',
    },
    tags: ['di-tich-lich-su', 'giay-phep-xay-dung', 'di-san', 'lien-nganh', 'BXD', 'BVHTTDL'],
  },
  {
    id: 281,
    code: 'HS-281',
    chapter: 10,
    title: 'Mở quán karaoke 8 phòng: Phép kinh doanh karaoke & Thẩm duyệt PCCC',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Hoàng Văn Tiến',
      age: 39,
      job: 'Chủ cơ sở giải trí',
      avatar: '🎤',
      hometown: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      currentResidence: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      incidentLocation: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
    },
    situation:
      'Anh Tiến đầu tư cải tạo tòa nhà 4 tầng làm quán karaoke gồm 8 phòng hát cách âm đúng quy chuẩn mới nhất. Để được phép mở cửa kinh doanh hợp pháp sau khi đã có ĐKKD, anh bắt buộc phải hoàn tất 2 nhóm giấy phép "sống còn": thẩm duyệt nghiệm thu PCCC + Giấy chứng nhận đủ điều kiện về ANTT, và Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke. Hai cơ quan quyết định thuộc 2 bộ nào?',
    primaryAgencies: ['BVHTTDL', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Công an tỉnh — Phòng Cảnh sát PCCC & CNCH và Phòng QLHC về TTXH (nghiệm thu PCCC + cấp Giấy chứng nhận đủ điều kiện ANTT, ngành Bộ Công an) → (2) Sở Văn hóa, Thể thao và Du lịch (cấp Giấy phép đủ điều kiện kinh doanh karaoke)',
      escalationPath: [
        'Thẩm định thiết kế, thi công vật liệu chống cháy, lối thoát nạn và nhận văn bản nghiệm thu PCCC của Phòng Cảnh sát PCCC & CNCH — Công an tỉnh',
        'Xin cấp Giấy chứng nhận đủ điều kiện về an ninh, trật tự tại cơ quan Công an có thẩm quyền',
        'Nộp hồ sơ kèm chứng nhận PCCC & ANTT tới Sở Văn hóa, Thể thao và Du lịch để được thẩm định thực tế và cấp Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke',
      ],
      documents: [
        'Hồ sơ thẩm duyệt và văn bản nghiệm thu về phòng cháy chữa cháy (BCA)',
        'Giấy chứng nhận đủ điều kiện về an ninh, trật tự (BCA)',
        'Đơn đề nghị cấp Giấy phép đủ điều kiện kinh doanh dịch vụ karaoke (BVHTTDL)',
      ],
      explanation:
        'Kinh doanh karaoke là ngành nghề kiểm soát cực chặt về an toàn cháy nổ và văn hóa: Bộ Công an nắm cửa ải thẩm duyệt PCCC & Giấy chứng nhận ANTT, còn Bộ VHTTDL (Sở VHTTDL) cấp Giấy phép kinh doanh dịch vụ karaoke!',
      lawNote2025:
        'Theo Luật PCCC và CNCH 2024 có hiệu lực từ 01/07/2025, cơ sở karaoke chỉ được Sở VHTTDL cấp phép hoạt động khi đã hoàn tất nghiệm thu PCCC nghiêm ngặt của lực lượng Công an.',
    },
    tags: ['karaoke', 'PCCC', 'ANTT', 'lien-nganh', 'BVHTTDL', 'BCA'],
  },
  {
    id: 282,
    code: 'HS-282',
    chapter: 10,
    title: 'Ngân hàng thu sai lãi thẻ & "hô biến" tiền gửi tiết kiệm thành bảo hiểm',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Cô Nguyễn Thị Lan Anh',
      age: 62,
      job: 'Giáo viên về hưu',
      avatar: '👩‍🏫',
      hometown: 'Phường Vũng Tàu, TP. Hồ Chí Minh',
      currentResidence: 'Phường Vũng Tàu, TP. Hồ Chí Minh',
    },
    situation:
      'Cô Lan Anh mang 500 triệu tiền dưỡng già ra ngân hàng thương mại gửi tiết kiệm nhưng bị nhân viên ngân hàng cùng tư vấn viên của hãng bảo hiểm đối tác đánh tráo khái niệm, dẫn dụ ký vào hợp đồng bảo hiểm liên kết đầu tư 100 triệu/năm với lời hứa "rút lúc nào cũng có lãi cao". Đồng thời tài khoản ngân hàng của cô còn bị tính sai lãi suất phạt thẻ. Cô muốn khiếu nại cả ngân hàng lẫn hãng bảo hiểm lên 2 cơ quan quản lý cấp Bộ nào?',
    primaryAgencies: ['NHNN', 'BTC'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        '(1) Ngân hàng Nhà nước (NHNN Chi nhánh khu vực / Thanh tra giám sát ngân hàng) xử lý sai phạm bán chéo & tính sai lãi của ngân hàng VÀ (2) Cục Quản lý, giám sát bảo hiểm — Bộ Tài chính thanh tra doanh nghiệp bảo hiểm',
      escalationPath: [
        'Yêu cầu trích xuất toàn bộ bản ghi âm tư vấn bắt buộc (theo Luật Kinh doanh bảo hiểm) tại ngân hàng và công ty bảo hiểm',
        'Gửi đơn tố cáo hành vi lợi dụng khách gửi tiết kiệm để bán chéo bảo hiểm sai quy định và tính sai lãi tới Ngân hàng Nhà nước (NHNN)',
        'Gửi đơn tố cáo vi phạm quy tắc bán bảo hiểm liên kết đầu tư tới Cục Quản lý, giám sát bảo hiểm (Bộ Tài chính) để buộc doanh nghiệp bảo hiểm hoàn tiền nếu chứng minh tư vấn gian dối',
      ],
      documents: [
        'Hợp đồng bảo hiểm liên kết đầu tư, phiếu thu và sao kê tài khoản ngân hàng',
        'Yêu cầu cung cấp file ghi âm quá trình tư vấn sản phẩm bảo hiểm liên kết đầu tư',
        'Đơn phản ánh gửi đồng thời Thanh tra NHNN và Cục Quản lý giám sát bảo hiểm (BTC)',
      ],
      explanation:
        'Ngân hàng Nhà nước quản lý chặt hoạt động huy động tiết kiệm, thẻ, lãi suất và kỷ luật đại lý ngân hàng; còn Bộ Tài chính (Cục Quản lý, giám sát bảo hiểm) quản lý trực tiếp doanh nghiệp bảo hiểm nhân thọ và quy chuẩn ghi âm tư vấn sản phẩm liên kết đầu tư!',
      lawNote2025:
        'Pháp luật hiện hành bắt buộc phải ghi âm quá trình tư vấn bảo hiểm liên kết đầu tư qua ngân hàng; khách hàng có quyền khiếu nại song song tới cả NHNN và Bộ Tài chính.',
    },
    tags: ['gui-tiet-kiem', 'bao-hiem-lien-ket', 'sai-lai', 'lien-nganh', 'NHNN', 'BTC'],
  },
  {
    id: 283,
    code: 'HS-283',
    chapter: 10,
    title: 'Người nước ngoài kết hôn tại Việt Nam rồi xin Thẻ tạm trú thăm thân',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Ngọc Diệp & anh Park Min-jun',
      age: 29,
      job: 'Phiên dịch viên tiếng Hàn',
      avatar: '💍',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Chị Diệp và chồng sắp cưới quốc tịch Hàn Quốc dự định đăng ký kết hôn tại Việt Nam trong tháng tới, sau đó làm thủ tục bảo lãnh cấp Thẻ tạm trú diện thăm thân (ký hiệu TT, thời hạn 3 năm) để anh Min-jun sống cùng vợ tại Đà Nẵng. Trọn gói hai thủ tục hộ tịch có yếu tố nước ngoài và cư trú người nước ngoài này đi qua 2 ngành nào?',
    primaryAgencies: ['BTP', 'BCA'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop:
        '(1) UBND phường/xã nơi chị Diệp cư trú (chuyên môn hộ tịch ngành Bộ Tư pháp — phân cấp mới từ 01/07/2025!) đăng ký kết hôn có yếu tố nước ngoài → (2) Phòng Quản lý Xuất nhập cảnh — Công an TP. Đà Nẵng (Bộ Công an) cấp Thẻ tạm trú diện TT',
      escalationPath: [
        'Chuẩn bị giấy xác nhận tình trạng hôn nhân của anh Min-jun (đã hợp pháp hóa lãnh sự, dịch công chứng) và giấy khám sức khỏe tâm thần cho cả hai',
        'Nộp hồ sơ đăng ký kết hôn có yếu tố nước ngoài tại UBND phường/xã nơi công dân VN cư trú (thẩm quyền mới từ 01/07/2025 theo NĐ 120/2025/NĐ-CP — ngành Bộ Tư pháp)',
        'Sau khi nhận Giấy chứng nhận kết hôn, chị Diệp nộp hồ sơ bảo lãnh cấp Thẻ tạm trú diện thăm thân (TT) cho chồng tại Phòng Quản lý Xuất nhập cảnh Công an tỉnh/TP (Bộ Công an)',
      ],
      documents: [
        'Tờ khai đăng ký kết hôn, giấy xác nhận tình trạng hôn nhân hợp pháp hóa lãnh sự, giấy khám sức khỏe (gửi UBND phường — ngành BTP)',
        'Giấy chứng nhận kết hôn, hộ chiếu anh Min-jun, đơn bảo lãnh NA7/NA8 (gửi Phòng QLXNC — ngành BCA)',
      ],
      explanation:
        'Kết hôn có yếu tố nước ngoài là nghiệp vụ hộ tịch thuộc quản lý chuyên môn của Bộ Tư pháp (từ 01/07/2025 bỏ cấp huyện nên chuyển thẳng về UBND cấp xã thực hiện); sau khi có Giấy kết hôn, cấp Thẻ tạm trú cho chồng người nước ngoài thuộc Bộ Công an!',
      lawNote2025:
        'Theo NĐ 120/2025/NĐ-CP phân định thẩm quyền 2 cấp lĩnh vực tư pháp từ 01/07/2025, đăng ký kết hôn có yếu tố nước ngoài trước đây ở UBND cấp huyện nay chuyển về UBND cấp xã!',
    },
    tags: ['ket-hon-nuoc-ngoai', 'the-tam-tru-TT', 'ho-tich-2025', 'lien-nganh', 'BTP', 'BCA'],
  },
  {
    id: 284,
    code: 'HS-284',
    chapter: 10,
    title: 'Mở trung tâm dạy nghề pha chế — làm bánh có bếp thực hành: GDNN & ATTP',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Hoàng Yến',
      age: 34,
      job: 'Đầu bếp bánh Âu',
      avatar: '🥐',
      hometown: 'Phường Cam Ly - Đà Lạt, tỉnh Lâm Đồng',
      currentResidence: 'Phường Sài Gòn, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Yến mở một Trung tâm đào tạo nghề sơ cấp pha chế đồ uống và làm bánh Âu có cấp chứng chỉ nghề, đồng thời vận hành khu bếp thực hành có bán sản phẩm bánh — đồ uống thành phẩm ngay tại quầy tầng trệt. Theo phân công mới năm 2025, chị cần xin giấy chứng nhận đăng ký hoạt động giáo dục nghề nghiệp và chứng nhận đủ điều kiện an toàn thực phẩm tại 2 ngành nào?',
    primaryAgencies: ['BGDDT', 'BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Sở Giáo dục và Đào tạo (tiếp nhận mảng Giáo dục nghề nghiệp từ Sở LĐ-TB&XH năm 2025) cấp Giấy chứng nhận đăng ký hoạt động GDNN VÀ (2) Sở Y tế / Sở An toàn thực phẩm (ngành Bộ Y tế) cấp chứng nhận cơ sở đủ điều kiện ATTP cho quầy bếp',
      escalationPath: [
        'Nộp hồ sơ đề nghị cấp Giấy chứng nhận đăng ký hoạt động giáo dục nghề nghiệp (trình độ sơ cấp) tại Sở Giáo dục và Đào tạo',
        'Hoàn thiện khu bếp một chiều, khám sức khỏe và tập huấn kiến thức ATTP cho giảng viên/nhân viên quầy bánh',
        'Xin Giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm tại Sở An toàn thực phẩm / Chi cục ATVSTP thuộc Sở Y tế',
      ],
      documents: [
        'Đề án thành lập trung tâm GDNN, chương trình đào tạo pha chế — làm bánh và chứng chỉ sư phạm nghề của giảng viên (gửi Sở GD&ĐT)',
        'Sơ đồ khu bếp, giấy khám sức khỏe, danh sách xác nhận kiến thức ATTP (gửi ngành Y tế)',
      ],
      explanation:
        'Cập nhật 2025 cực quan trọng: Toàn bộ mảng Giáo dục nghề nghiệp (trung tâm GDNN, trung cấp, cao đẳng nghề) đã chuyển từ Bộ LĐ-TB&XH cũ về BỘ GIÁO DỤC VÀ ĐÀO TẠO! Còn quầy bếp chế biến bán đồ ăn uống trực tiếp cho khách thuộc kiểm soát ATTP của ngành BỘ Y TẾ.',
      lawNote2025:
        'Từ 01/03/2025, xin phép mở trung tâm đào tạo nghề nộp thẳng Sở Giáo dục và Đào tạo — không còn nộp Sở LĐ-TB&XH hay Sở Nội vụ!',
    },
    tags: ['giao-duc-nghe-nghiep', 'ATTP', 'day-pha-che', 'cap-nhat-2025', 'lien-nganh', 'BGDDT', 'BYT'],
  },
  {
    id: 285,
    code: 'HS-285',
    chapter: 10,
    title: 'Phản ánh Một cửa cấp xã ngâm hồ sơ đất & tố cáo cán bộ vòi phong bì',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Văn Phước',
      age: 47,
      job: 'Chủ vựa trái cây',
      avatar: '🥭',
      hometown: 'Phường Mỹ Tho, tỉnh Đồng Tháp',
      currentResidence: 'Phường Mỹ Tho, tỉnh Đồng Tháp',
      incidentLocation: 'Phường Mỹ Tho, tỉnh Đồng Tháp',
    },
    situation:
      'Ông Phước nộp hồ sơ cấp Sổ đỏ lần đầu tại Trung tâm Phục vụ hành chính công cấp phường. Hồ sơ bị ngâm quá hạn gần 2 tháng không có thư xin lỗi, không cập nhật tiến độ trên hệ thống; lúc ông lên hỏi thì một cán bộ tiếp nhận còn lôi ra góc hành lang gợi ý "đưa 10 triệu uống nước thì hồ sơ trôi ngay". Ông muốn vừa gửi phản ánh công khai tình trạng ngâm hồ sơ quá hẹn trên hệ thống hành chính công quốc gia, vừa nộp đơn tố cáo hành vi vòi phong bì của cán bộ. Hai cơ quan ngang Bộ tương ứng là ai?',
    primaryAgencies: ['VPCP', 'TTCP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        '(1) Gửi Phản ánh kiến nghị việc ngâm hồ sơ quá hạn không thư xin lỗi trên Cổng Dịch vụ công Quốc gia (Văn phòng Chính phủ) VÀ (2) Nộp đơn tố cáo hành vi vòi tiền "uống nước" tới Thanh tra tỉnh / Thanh tra Chính phủ',
      escalationPath: [
        'Đăng nhập dichvucong.gov.vn (Văn phòng Chính phủ) gửi Phản ánh kiến nghị kèm mã hồ sơ quá hẹn để hệ thống ép cơ quan giải quyết báo cáo công khai tiến độ',
        'Đồng thời gửi đơn tố cáo kèm chứng cứ (ghi âm/tin nhắn) về hành vi gợi ý chung chi 10 triệu tới Thanh tra tỉnh (mô hình thanh tra 2 cấp 2025) để xác minh, xử lý kỷ luật cán bộ',
      ],
      documents: [
        'Mã hồ sơ và phiếu hẹn quá hạn tại Trung tâm Phục vụ hành chính công cấp xã (gửi Cổng DVCQG — VPCP)',
        'Đơn tố cáo và bằng chứng vòi tiền 10 triệu đồng (gửi Thanh tra tỉnh — hệ thống TTCP)',
      ],
      explanation:
        'Combo "kiềng 2 chân" siêu hiệu quả của người dân: Văn phòng Chính phủ (Cổng DVCQG) xử lý công khai vi phạm quy trình Một cửa, quá hạn hồ sơ; còn Thanh tra Chính phủ (qua Thanh tra tỉnh) xử lý đơn tố cáo hành vi nhũng nhiễu, vòi vĩnh tiêu cực của cá nhân cán bộ!',
      lawNote2025:
        'Từ 01/07/2025, mỗi xã/phường vận hành Trung tâm Phục vụ hành chính công cấp xã kết nối trực tiếp Cổng DVCQG (VPCP), còn thanh tra công vụ tập trung về Thanh tra tỉnh và TTCP.',
    },
    tags: ['DVCQG', 'ngam-ho-so', 'voi-phong-bi', 'lien-nganh', 'VPCP', 'TTCP'],
  },

  // =========================================================================
  // PHẦN 2: 15 TÌNH HUỐNG BẪY LUẬT 2025–2026 (TRICKY — 1 CƠ QUAN) [286..300]
  // =========================================================================
  {
    id: 286,
    code: 'HS-286',
    chapter: 10,
    title: 'Bẫy 2025: Xin cấp Phiếu Lý lịch tư pháp số 2 đi làm ở nước ngoài',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Khánh Linh',
      age: 24,
      job: 'Kỹ sư dữ liệu chuẩn bị đi Đức làm việc',
      avatar: '📄',
      hometown: 'Phường Lê Chân, TP. Hải Phòng',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Linh vừa trúng tuyển công ty phần mềm ở Đức và Đại sứ quán yêu cầu nộp Phiếu Lý lịch tư pháp số 2. Nghe lời chị gái từng làm hồi năm 2023 bảo "cứ chạy ra Sở Tư pháp mà xin", Linh đang chuẩn bị bắt xe tới Sở Tư pháp. Khoan đã! Từ 01/03/2025, cơ quan nào mới chính thức cấp Phiếu Lý lịch tư pháp?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Nộp trực tuyến ngay trên ứng dụng VNeID (chỉ mất vài phút) hoặc trực tiếp tại Phòng Hồ sơ nghiệp vụ — Công an tỉnh/TP (Bộ Công an)',
      escalationPath: [
        'Mở ứng dụng VNeID định danh mức 2 → mục "Thủ tục hành chính" → "Cấp Phiếu lý lịch tư pháp"',
        'Điền thông tin chọn Phiếu số 1 hoặc số 2, thanh toán lệ phí online và nhận bản điện tử trên VNeID (hoặc bản giấy qua bưu điện)',
        'Trường hợp cần nộp trực tiếp thì đến bộ phận tiếp nhận của Công an tỉnh/TP',
      ],
      documents: [
        'Tài khoản định danh điện tử VNeID mức 2 (hoặc CCCD gắn chip nếu nộp trực tiếp)',
        'Tờ khai yêu cầu cấp Phiếu lý lịch tư pháp điện tử',
      ],
      explanation:
        'Cú bẻ lái nổi tiếng nhất đầu năm 2025! Theo Nghị định 02/2025/NĐ-CP (hiệu lực 01/03/2025), nhiệm vụ quản lý nhà nước về Lý lịch tư pháp và cấp Phiếu Lý lịch tư pháp chính thức chuyển từ Bộ Tư pháp sang BỘ CÔNG AN!',
      lawNote2025:
        'Từ 01/03/2025, Sở Tư pháp KHÔNG còn cấp Phiếu Lý lịch tư pháp nữa — toàn bộ chuyển sang Bộ Công an (nộp nhanh nhất qua VNeID).',
    },
    customWrongReactions: {
      BTP: {
        dialogue:
          'Công chức Sở Tư pháp vẫy tay cười toe toét: "Ơi cô gái ơi, tin 2023 cũ xì rồi! Từ 01/03/2025 (NĐ 02/2025), tụi anh đã bàn giao trọn gói mảng cấp Phiếu Lý lịch tư pháp sang Bộ Công an rồi nha — mở VNeID bấm vài cú hoặc sang Công an tỉnh là xong liền!"',
        badgeTitle: 'Đi Xin Lý Lịch Tư Pháp Theo Ký Ức 2023',
        punchlineTip: 'Từ 01/03/2025: Cấp Phiếu Lý lịch tư pháp thuộc Bộ Công an (BCA), KHÔNG phải Bộ Tư pháp!',
        npcMood: 'laughing',
        effectType: 'stamp-reject',
      },
      BNG: {
        dialogue:
          'Chuyên viên Ngoại giao nhắc nhẹ: "Hợp pháp hóa lãnh sự phiếu đó để mang sang Đức thì quay lại mình sau nhé, còn chỗ CẤP Phiếu Lý lịch tư pháp từ 01/03/2025 là Bộ Công an (qua VNeID / Công an tỉnh)!"',
        badgeTitle: 'Chưa Xin Phiếu Đã Đem Hợp Pháp Hóa',
        punchlineTip: 'Cấp Phiếu Lý lịch tư pháp thuộc Bộ Công an (BCA).',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['ly-lich-tu-phap', 'ND-02-2025', 'bay-luat-2025', 'BCA'],
  },
  {
    id: 287,
    code: 'HS-287',
    chapter: 10,
    title: 'Bẫy 2025: Đổi Giấy phép lái xe ô tô sắp hết hạn',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Vũ Đình Phong',
      age: 38,
      job: 'Tài xế xe dịch vụ',
      avatar: '🚘',
      hometown: 'Phường Hạ Long, tỉnh Quảng Ninh',
      currentResidence: 'Phường Hải An, TP. Hải Phòng',
    },
    situation:
      'Bằng lái ô tô của anh Phong còn 15 ngày nữa là hết hạn. Anh nhớ trước đây đổi bằng ở Sở Giao thông Vận tải, nghe tin Bộ GTVT vừa hợp nhất vào Bộ Xây dựng nên anh định phóng xe thẳng lên Sở Xây dựng làm thủ tục đổi bằng. Khoan dừng lại! Theo cải cách từ 01/03/2025, cơ quan nào mới là nơi sát hạch và cấp đổi Giấy phép lái xe?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Nộp trực tuyến trên Cổng DVCQG / Cổng dịch vụ công Cục CSGT hoặc trực tiếp tại Phòng CSGT Công an tỉnh/TP / Công an xã, phường được phân cấp (Bộ Công an)',
      escalationPath: [
        'Khám sức khỏe lái xe tại cơ sở y tế liên thông dữ liệu điện tử',
        'Nộp hồ sơ đổi GPLX trực tuyến trên Cổng dịch vụ công (Cục CSGT — Bộ Công an) hoặc nộp trực tiếp tại Công an cấp xã/Phòng CSGT Công an tỉnh nơi thuận tiện',
        'Nhận GPLX tích hợp tự động lên VNeID sau 3 ngày làm việc và bản thẻ PET qua bưu điện',
      ],
      documents: [
        'Giấy khám sức khỏe lái xe điện tử',
        'Bản sao/ảnh chụp CCCD và GPLX hiện tại sắp hết hạn',
        'Ảnh chân dung nền xanh (khi nộp online)',
      ],
      explanation:
        'Bẫy kép cực hiểm 2025: Đúng là Bộ GTVT đã hợp nhất với Bộ Xây dựng, NHƯNG mảng Sát hạch và cấp, đổi Giấy phép lái xe lại được tách ra chuyển sang BỘ CÔNG AN (lực lượng CSGT) từ ngày 01/03/2025 theo NĐ 02/2025/NĐ-CP!',
      lawNote2025:
        'Ghi nhớ thần chú 2025: Bằng lái xe (GPLX) → Bộ Công an (CSGT); Đăng kiểm ô tô & Vận tải → Bộ Xây dựng!',
    },
    customWrongReactions: {
      BXD: {
        dialogue:
          'Kỹ sư Sở Xây dựng cười lớn: "Bác cập nhật được nửa bài rồi đấy — đúng là Bộ GTVT nhập về Bộ Xây dựng, NHƯNG riêng bằng lái xe (GPLX) đã sang hẳn nhà Bộ Công an (CSGT) từ 01/03/2025 rồi! Bên Xây dựng em chỉ giữ Đăng kiểm ô tô thôi bác ơi!"',
        badgeTitle: 'Biết Sáp Nhập Nhưng Nhầm Bằng Lái',
        punchlineTip: 'Từ 01/03/2025: Sát hạch & cấp đổi GPLX thuộc Bộ Công an (BCA), KHÔNG phải Bộ Xây dựng!',
        npcMood: 'laughing',
        effectType: 'whistle-shake',
      },
    },
    tags: ['doi-GPLX', 'bang-lai-xe', 'ND-02-2025', 'bay-luat-2025', 'BCA'],
  },
  {
    id: 288,
    code: 'HS-288',
    chapter: 10,
    title: 'Bẫy ngược 2025: Đi đăng kiểm ô tô & thẩm định cải tạo xe bán tải',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Nguyễn Trọng Nghĩa',
      age: 35,
      job: 'Chủ xưởng cà phê rang xay',
      avatar: '🛻',
      hometown: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      currentResidence: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
    },
    situation:
      'Nghe bạn bè nói "xe cộ giờ chuyển hết sang Công an rồi", anh Nghĩa chuẩn bị đem chiếc xe bán tải vừa lắp thêm nắp thùng cao đi xin nghiệm thu cải tạo và đăng kiểm định kỳ tại Phòng CSGT. Nhưng khoan! Thủ tục đăng kiểm kỹ thuật ô tô và cải tạo xe cơ giới (Cục Đăng kiểm Việt Nam) năm 2025–2026 thuộc quản lý của Bộ nào?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Trung tâm Đăng kiểm xe cơ giới trên toàn quốc (chịu quản lý chuyên môn của Cục Đăng kiểm Việt Nam — trực thuộc Bộ Xây dựng sau khi hợp nhất Bộ GTVT)',
      escalationPath: [
        'Chuẩn bị hồ sơ thiết kế cải tạo nắp thùng (hoặc miễn lập hồ sơ thiết kế nếu thuộc diện đơn giản theo Thông tư mới)',
        'Đưa xe đến bất kỳ Trung tâm Đăng kiểm xe cơ giới nào thuận tiện trên toàn quốc để kiểm định kỹ thuật và cấp tem đăng kiểm',
        'Khiếu nại hoặc phản ánh tiêu cực đăng kiểm gửi Sở Xây dựng / Cục Đăng kiểm Việt Nam (Bộ Xây dựng)',
      ],
      documents: [
        'Chứng nhận đăng ký xe (hoặc giấy hẹn/bản sao xác nhận ngân hàng nếu xe thế chấp)',
        'Hồ sơ nghiệm thu cải tạo xe cơ giới (nếu có cải tạo thay đổi kết cấu)',
        'Giấy chứng nhận bảo hiểm TNDS bắt buộc còn hiệu lực',
      ],
      explanation:
        'Bẫy lật kèo cực hay: Đừng nhầm "tất cả về xe đều sang Công an"! Chỉ đăng ký biển số và GPLX thuộc Bộ Công an; còn Cục Đăng kiểm Việt Nam (đăng kiểm an toàn kỹ thuật ô tô, cải tạo xe cơ giới) theo Bộ GTVT cũ nhập thẳng về BỘ XÂY DỰNG từ năm 2025!',
      lawNote2025:
        'Phân biệt cặp song sinh 2025: Đăng ký biển số + Đổi GPLX → Bộ Công an (BCA); Đăng kiểm ô tô + Cải tạo xe + Phù hiệu vận tải → Bộ Xây dựng (BXD).',
    },
    customWrongReactions: {
      BCA: {
        dialogue:
          'Chiến sĩ CSGT phẩy tay cười: "Ấy chết, dính bẫy ngược rồi bác ơi! Tụi em chỉ nhận thêm mảng bằng lái xe (GPLX) thôi, chứ Cục Đăng kiểm kiểm định gầm bệ, khí thải, nắp thùng xe bán tải đã về Bộ Xây dựng sau khi hợp nhất Bộ GTVT rồi nhé!"',
        badgeTitle: 'Dính Bẫy Ngược Đăng Kiểm — Bằng Lái',
        punchlineTip: 'GPLX sang Công an (BCA), nhưng Đăng kiểm ô tô về Bộ Xây dựng (BXD)!',
        npcMood: 'laughing',
        effectType: 'whistle-shake',
      },
    },
    tags: ['dang-kiem', 'cai-tao-xe', 'hop-nhat-GTVT', 'bay-luat-2025', 'BXD'],
  },
  {
    id: 289,
    code: 'HS-289',
    chapter: 10,
    title: 'Bẫy 2025: Chốt sổ BHXH & làm thủ tục hưởng lương hưu hàng tháng',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Cô Lê Thị Thanh Bình',
      age: 57,
      job: 'Công nhân may chuẩn bị nghỉ hưu',
      avatar: '🧶',
      hometown: 'Phường Nam Định, tỉnh Ninh Bình',
      currentResidence: 'Phường Thuận An, TP. Hồ Chí Minh',
    },
    situation:
      'Cô Bình đã đóng đủ 26 năm bảo hiểm xã hội và vừa đủ tuổi nghỉ hưu. Công ty cũ trước đây bị giải thể khiến 2 năm cuối chưa chốt được sổ BHXH trên ứng dụng VssID. Cô muốn đi chốt sổ BHXH và nộp hồ sơ hưởng lương hưu hàng tháng nhưng đang phân vân: BHXH Việt Nam từ năm 2025 trực thuộc "siêu Bộ" nào quản lý?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop:
        'Cơ quan Bảo hiểm xã hội khu vực / cơ sở trực thuộc Bảo hiểm xã hội Việt Nam — đơn vị thuộc BỘ TÀI CHÍNH (hoặc nộp trực tuyến qua Cổng DVC BHXH / VssID)',
      escalationPath: [
        'Kiểm tra quá trình đóng trên ứng dụng VssID; nộp hồ sơ chốt sổ (xác nhận thời gian đóng BHXH đối với doanh nghiệp phá sản/giải thể) tại cơ quan BHXH nơi quản lý',
        'Nộp hồ sơ đề nghị giải quyết hưởng lương hưu hàng tháng tại cơ quan BHXH nơi cư trú (thường trú hoặc tạm trú đều được)',
        'Nhận lương hưu chuyển thẳng qua tài khoản ngân hàng hàng tháng',
      ],
      documents: [
        'Sổ BHXH (nếu còn bản giấy) và tài khoản VNeID/VssID',
        'Quyết định nghỉ việc hưởng chế độ hưu trí (hoặc văn bản đề nghị theo mẫu)',
        'Số tài khoản ngân hàng chính chủ để nhận lương hưu',
      ],
      explanation:
        'Cập nhật cực lớn năm 2025: Theo NĐ 29/2025/NĐ-CP và QĐ 391/QĐ-BTC, Bảo hiểm xã hội Việt Nam chính thức chuyển thành đơn vị đặc thù trực thuộc BỘ TÀI CHÍNH! Do đó chốt sổ BHXH, lương hưu, thai sản, BHXH 1 lần, thẻ BHYT nay thuộc hệ thống Bộ Tài chính — KHÔNG phải Bộ Nội vụ!',
      lawNote2025:
        'Phân biệt sắc bén 2025: Nợ lương, tranh chấp lao động, nộp hồ sơ hưởng BHTN tại Trung tâm DVVL → Bộ Nội vụ (BNV); Chốt sổ BHXH, lương hưu, chi trả tiền BHXH/BHYT/BHTN → BHXH Việt Nam thuộc Bộ Tài chính (BTC)!',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ xua tay giải thích: "Bộ Nội vụ tụi em nhận mảng lao động, tiền lương, tranh chấp công ty từ Bộ LĐ-TB&XH thật, nhưng riêng Bảo hiểm xã hội Việt Nam (chốt sổ BHXH, tính lương hưu, thẻ BHYT) lại chuyển thẳng về Bộ Tài chính từ 01/03/2025 rồi cô ơi!"',
        badgeTitle: 'Đi Chốt Sổ BHXH Ở Sở Nội Vụ',
        punchlineTip: 'Từ 2025: BHXH Việt Nam (chốt sổ, lương hưu, thai sản) trực thuộc Bộ Tài chính (BTC), KHÔNG phải Bộ Nội vụ!',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BYT: {
        dialogue:
          'Chuyên viên Y tế mỉm cười: "Trợ cấp hưu trí xã hội cho người KHÔNG có lương hưu mới sang Bộ Y tế cô ạ! Còn lương hưu đóng từ quỹ BHXH và chốt sổ BHXH thuộc Bảo hiểm xã hội Việt Nam — Bộ Tài chính nhé!"',
        badgeTitle: 'Nhầm Lương Hưu BHXH Với Bảo Trợ Xã Hội',
        punchlineTip: 'Lương hưu từ quỹ BHXH thuộc Bộ Tài chính (BHXH VN); trợ cấp người cao tuổi không lương hưu thuộc Bộ Y tế.',
        npcMood: 'sweat',
        effectType: 'paper-fly',
      },
    },
    tags: ['BHXH', 'luong-huu', 'chot-so', 'ND-29-2025', 'bay-luat-2025', 'BTC'],
  },
  {
    id: 290,
    code: 'HS-290',
    chapter: 10,
    title: 'Bẫy 2025: Đăng ký điểm nhóm sinh hoạt tôn giáo tập trung',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Y Blơng Niê',
      age: 50,
      job: 'Người đại diện nhóm tín đồ',
      avatar: '🙏',
      hometown: 'Xã Ea Kar, tỉnh Đắk Lắk',
      currentResidence: 'Xã Ea Kar, tỉnh Đắk Lắk',
      incidentLocation: 'Xã Ea Kar, tỉnh Đắk Lắk',
    },
    situation:
      'Nhóm khoảng 40 tín đồ tại xã Ea Kar có địa điểm hợp pháp và muốn làm hồ sơ đăng ký sinh hoạt tôn giáo tập trung đúng Luật Tín ngưỡng, tôn giáo. Trước năm 2025, mảng tôn giáo nằm ở Ban Tôn giáo Chính phủ thuộc Bộ Nội vụ. Nhưng bước sang 2025–2026, đầu mối quản lý nhà nước cấp Bộ về tôn giáo đã chuyển về Bộ hoàn toàn mới nào?',
    primaryAgencies: ['BDTTG'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'UBND xã nơi dự kiến tổ chức sinh hoạt tôn giáo tập trung (cấp tỉnh hướng dẫn chuyên môn là Sở Dân tộc và Tôn giáo — trực thuộc hệ thống Bộ Dân tộc và Tôn giáo)',
      escalationPath: [
        'Nộp hồ sơ đăng ký sinh hoạt tôn giáo tập trung tại UBND xã (đối với điểm nhóm trên địa bàn 1 xã)',
        'Trường hợp sinh hoạt liên xã hoặc thành lập tổ chức tôn giáo trực thuộc, nộp tại Sở Dân tộc và Tôn giáo tỉnh (tỉnh không lập sở riêng theo NĐ 150/2025 thì Sở Nội vụ kiêm nhiệm)',
        'Các vụ việc cấp Trung ương do Ban Tôn giáo Chính phủ trực thuộc Bộ Dân tộc và Tôn giáo thụ lý',
      ],
      documents: [
        'Văn bản đăng ký sinh hoạt tôn giáo tập trung (nêu rõ tên tổ chức, số lượng tín đồ, chương trình sinh hoạt)',
        'Giấy tờ chứng minh địa điểm sinh hoạt hợp pháp',
        'Sơ yếu lý lịch của người đại diện nhóm',
      ],
      explanation:
        'Bộ Dân tộc và Tôn giáo là BỘ MỚI THÀNH LẬP NĂM 2025 trên cơ sở hợp nhất Ủy ban Dân tộc và tiếp nhận toàn bộ Ban Tôn giáo Chính phủ từ Bộ Nội vụ!',
      lawNote2025:
        'Ghi nhớ 2025: Cấp Bộ quản lý Tôn giáo là Bộ Dân tộc và Tôn giáo (BDTTG). Lưu ý tinh tế theo NĐ 150/2025: Ở cấp tỉnh nào có ít đồng bào DTTS không lập Sở Dân tộc & Tôn giáo riêng thì Sở Nội vụ kiêm nhiệm, nhưng chuyên ngành cấp Bộ vẫn là BDTTG!',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Bộ Nội vụ chắp tay cười hiền: "Đó là chuyện trước năm 2025 rồi bác ơi! Ban Tôn giáo Chính phủ đã chính thức chuyển nhà sang Bộ Dân tộc và Tôn giáo (Bộ mới tinh 2025) rồi nhé! Bộ Nội vụ tụi em giờ tập trung lo công chức và lao động việc làm thôi!"',
        badgeTitle: 'Quên Mất Bộ Mới 2025',
        punchlineTip: 'Từ 2025: Quản lý nhà nước về Tôn giáo chuyển từ Bộ Nội vụ sang Bộ Dân tộc và Tôn giáo (BDTTG)!',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
      BVHTTDL: {
        dialogue:
          'Chuyên viên Văn hóa xua tay: "Lễ hội dân gian, di sản đình chùa thì bên Văn hóa phối hợp bảo tồn, còn đăng ký sinh hoạt tôn giáo tập trung và công nhận chức sắc là thẩm quyền của Bộ Dân tộc và Tôn giáo bác nhé!"',
        badgeTitle: 'Nhầm Tôn Giáo Thành Sự Kiện Văn Hóa',
        punchlineTip: 'Thủ tục tín ngưỡng, tôn giáo thuộc Bộ Dân tộc và Tôn giáo (BDTTG).',
        npcMood: 'confused',
        effectType: 'paper-fly',
      },
    },
    tags: ['ton-giao', 'bo-moi-2025', 'ND-150-2025', 'bay-luat-2025', 'BDTTG'],
  },
  {
    id: 291,
    code: 'HS-291',
    chapter: 10,
    title: 'Bẫy NĐ 150/2025: Tỉnh không lập Sở Ngoại vụ thì nộp hồ sơ đối ngoại ở đâu?',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Quang Huy',
      age: 36,
      job: 'Chuyên viên hợp tác quốc tế trường đại học',
      avatar: '🌐',
      hometown: 'Phường Phố Hiến, tỉnh Hưng Yên',
      currentResidence: 'Phường Phố Hiến, tỉnh Hưng Yên',
      incidentLocation: 'Phường Phố Hiến, tỉnh Hưng Yên',
    },
    situation:
      'Trường đại học của anh Huy đóng tại một tỉnh nội địa không có đường biên giới, nay cần xin phép tổ chức hội nghị khoa học quốc tế cấp tỉnh và làm thủ tục tiếp nhận hồ sơ chứng nhận lãnh sự ủy quyền địa phương. Tra danh bạ mới theo Nghị định 150/2025/NĐ-CP, anh ngạc nhiên thấy tỉnh mình KHÔNG CÓ Sở Ngoại vụ riêng! Vậy hồ sơ này nộp tại Văn phòng UBND tỉnh nhưng thuộc quản lý chuyên ngành của Bộ nào?',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Văn phòng UBND tỉnh (đơn vị kiêm nhiệm công tác ngoại vụ ở tỉnh không lập Sở Ngoại vụ riêng theo NĐ 150/2025/NĐ-CP) — thuộc hướng dẫn chuyên môn của Bộ Ngoại giao (cần chứng nhận lãnh sự trực tiếp thì nộp Cục Lãnh sự Hà Nội / Sở Ngoại vụ TP.HCM)',
      escalationPath: [
        'Tại tỉnh không lập Sở Ngoại vụ riêng: nộp hồ sơ xin phép tổ chức hội nghị quốc tế / công tác đối ngoại địa phương tại Văn phòng UBND tỉnh (Phòng Ngoại vụ)',
        'Đối với chứng nhận lãnh sự / hợp pháp hóa lãnh sự giấy tờ: nộp qua đầu mối được Bộ Ngoại giao ủy quyền tại tỉnh hoặc trực tiếp tại Cục Lãnh sự (Hà Nội) / Sở Ngoại vụ TP.HCM',
      ],
      documents: [
        'Đề án tổ chức hội nghị, hội thảo quốc tế và danh sách khách mời nước ngoài',
        'Văn bản đề nghị của đơn vị chủ trì gửi UBND tỉnh (qua Văn phòng UBND tỉnh)',
      ],
      explanation:
        'Bẫy kiến thức cực sâu về NĐ 150/2025/NĐ-CP: Sở Ngoại vụ là 1 trong các Sở ĐẶC THÙ — chỉ những tỉnh/TP đạt tiêu chí lớn về biên giới, đối ngoại mới lập Sở Ngoại vụ riêng; các tỉnh khác giao Văn phòng UBND tỉnh kiêm nhiệm nhưng toàn bộ nghiệp vụ đối ngoại, hội nghị quốc tế và lãnh sự vẫn thuộc quản lý nhà nước của BỘ NGOẠI GIAO!',
      lawNote2025:
        'NĐ 150/2025/NĐ-CP quy định 4 sở đặc thù ở cấp tỉnh gồm: Sở Ngoại vụ, Sở Dân tộc và Tôn giáo, Sở Du lịch và Sở Quy hoạch - Kiến trúc (chỉ ở HN & TP.HCM).',
    },
    customWrongReactions: {
      VPCP: {
        dialogue:
          'Tổng đài viên Văn phòng Chính phủ cười hiền: "Đúng là ở tỉnh đó Văn phòng UBND tỉnh kiêm nhiệm thật, nhưng đừng thấy chữ \'Văn phòng\' mà chọn Văn phòng Chính phủ nhé! Nghiệp vụ hội nghị quốc tế và lãnh sự là chức năng chuyên ngành của Bộ Ngoại giao (BNG) ủy quyền/hướng dẫn đấy!"',
        badgeTitle: 'Thấy Chữ Văn Phòng Là Bấm VPCP',
        punchlineTip: 'Tỉnh không lập Sở Ngoại vụ → Văn phòng UBND tỉnh kiêm nhiệm nghiệp vụ của Bộ Ngoại giao (BNG)!',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      BNV: {
        dialogue:
          'Chuyên viên Nội vụ lắc đầu: "Tổ chức bộ máy thì bên mình tham mưu, còn chuyên môn tổ chức hội nghị quốc tế và hợp pháp hóa lãnh sự vẫn thuộc Bộ Ngoại giao (BNG) — dù ở tỉnh không lập Sở Ngoại vụ riêng!"',
        badgeTitle: 'Đi Xin Phép Hội Nghị Quốc Tế Ở Sở Nội Vụ',
        punchlineTip: 'Nghiệp vụ đối ngoại/lãnh sự luôn thuộc Bộ Ngoại giao (BNG).',
        npcMood: 'awkward',
        effectType: 'stamp-reject',
      },
    },
    tags: ['ND-150-2025', 'so-dac-thu', 'so-ngoai-vu', 'bay-luat-2025', 'BNG'],
  },
  {
    id: 292,
    code: 'HS-292',
    chapter: 10,
    title: 'Bẫy NĐ 150/2025: Sở Quy hoạch - Kiến trúc riêng tại Hà Nội & TP.HCM',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Kiến trúc sư Nguyễn Đình Quân',
      age: 37,
      job: 'Chủ trì thiết kế dự án đô thị',
      avatar: '🏙️',
      hometown: 'Phường Bến Thành, TP. Hồ Chí Minh',
      currentResidence: 'Phường Bến Thành, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Quân đang tư vấn lập đồ án quy hoạch chi tiết 1/500 và xin cung cấp thông tin chỉ giới đường đỏ, chỉ tiêu quy hoạch kiến trúc cho một tòa nhà văn phòng tại trung tâm TP. Hồ Chí Minh. Theo NĐ 150/2025/NĐ-CP, khác với 32 tỉnh/TP khác gộp chung vào Sở Xây dựng, riêng TP. Hà Nội và TP. Hồ Chí Minh được lập một sở đặc thù riêng là Sở Quy hoạch - Kiến trúc. Sở đặc thù này chịu sự quản lý chuyên môn của Bộ nào?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Sở Quy hoạch - Kiến trúc TP. Hồ Chí Minh (hoặc Sở Quy hoạch - Kiến trúc TP. Hà Nội) — cơ quan chuyên môn đặc thù thuộc ngành quản lý của Bộ Xây dựng',
      escalationPath: [
        'Tại TP. Hà Nội và TP. Hồ Chí Minh: nộp hồ sơ xin cung cấp thông tin quy hoạch, chỉ tiêu kiến trúc tại Sở Quy hoạch - Kiến trúc',
        'Tại 32 tỉnh/TP trực thuộc TW còn lại: chức năng quy hoạch — kiến trúc nằm ngay trong Sở Xây dựng',
        'Cả Sở Xây dựng và Sở Quy hoạch - Kiến trúc đều chịu sự chỉ đạo, hướng dẫn chuyên môn thống nhất của Bộ Xây dựng',
      ],
      documents: [
        'Đơn đề nghị cung cấp thông tin quy hoạch / thẩm định đồ án quy hoạch 1/500',
        'Bản đồ hiện trạng vị trí khu đất và hồ sơ pháp lý khu đất',
      ],
      explanation:
        'Theo Nghị định 150/2025/NĐ-CP, chỉ duy nhất TP. Hà Nội và TP. Hồ Chí Minh có quy mô siêu đô thị được tổ chức Sở Quy hoạch - Kiến trúc riêng biệt; và ở cấp Bộ, toàn bộ công tác quy hoạch đô thị — kiến trúc thuộc BỘ XÂY DỰNG!',
      lawNote2025:
        'Cập nhật NĐ 150/2025/NĐ-CP: 32 tỉnh/TP gộp Quy hoạch - Kiến trúc vào Sở Xây dựng; riêng Hà Nội & TP.HCM giữ Sở Quy hoạch - Kiến trúc trực thuộc UBND TP, chuyên môn thuộc Bộ Xây dựng.',
    },
    customWrongReactions: {
      BNNMT: {
        dialogue:
          'Cán bộ Sở NN&MT giải thích tinh tế: "Quy hoạch SỬ DỤNG ĐẤT (đất lúa, đất rừng, kế hoạch sử dụng đất) mới bên NN&MT tụi mình! Còn quy hoạch chi tiết 1/500, chỉ giới đường đỏ, mật độ xây dựng, chiều cao tòa nhà tại Sở Quy hoạch - Kiến trúc Hà Nội/TP.HCM là chuyên môn của Bộ Xây dựng nhé!"',
        badgeTitle: 'Nhầm Quy Hoạch Xây Dựng Với Quy Hoạch Đất',
        punchlineTip: 'Sở Quy hoạch - Kiến trúc (chỉ có ở HN & TP.HCM theo NĐ 150/2025) thuộc chuyên môn Bộ Xây dựng (BXD)!',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['ND-150-2025', 'so-quy-hoach-kien-truc', 'so-dac-thu', 'bay-luat-2025', 'BXD'],
  },
  {
    id: 293,
    code: 'HS-293',
    chapter: 10,
    title: 'Bẫy NĐ 150/2025: Sở Du lịch riêng tại tỉnh trọng điểm du lịch',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Hoàng Mai Phương',
      age: 32,
      job: 'Du khách đi nghỉ dưỡng',
      avatar: '🏖️',
      hometown: 'Phường Cầu Giấy, TP. Hà Nội',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Phường Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      'Gia đình chị Phương đặt combo du lịch 4 ngày 3 đêm tại TP. Đà Nẵng (một trong những địa phương trọng điểm du lịch được tổ chức Sở Du lịch riêng theo NĐ 150/2025/NĐ-CP). Tới nơi, công ty lữ hành tự ý đổi từ khách sạn 4 sao sang nhà nghỉ ẩm thấp, cắt bỏ 2 điểm tham quan và dọa bỏ rơi đoàn nếu không đóng thêm phụ phí. Chị cần phản ánh đường dây nóng tới Sở Du lịch thuộc quản lý chuyên ngành cấp Bộ nào?',
    primaryAgencies: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Đường dây nóng Sở Du lịch TP. Đà Nẵng (tỉnh/TP không lập Sở Du lịch riêng thì gọi Sở VHTTDL) — chuyên ngành thuộc Bộ Văn hóa, Thể thao và Du lịch',
      escalationPath: [
        'Lưu giữ hợp đồng tour, hóa đơn chuyển khoản, ảnh thực tế phòng khách sạn và tin nhắn đòi phụ phí',
        'Gọi ngay Đường dây nóng hỗ trợ du khách của Sở Du lịch (địa phương trọng điểm du lịch) hoặc Sở VHTTDL (các tỉnh khác)',
        'Cơ quan du lịch kiểm tra giấy phép lữ hành, xử phạt vi phạm và yêu cầu doanh nghiệp hoàn tiền/đảm bảo lịch trình cho du khách',
      ],
      documents: [
        'Hợp đồng tour / xác nhận đặt combo du lịch',
        'Biên lai thanh toán và hình ảnh phòng nghỉ thực tế sai cam kết',
      ],
      explanation:
        'Theo NĐ 150/2025/NĐ-CP, các tỉnh/TP trọng điểm du lịch (đạt tiêu chí di sản UNESCO hoặc doanh thu du lịch ≥ 10% GRDP như Hà Nội, TP.HCM, Đà Nẵng, Huế, Quảng Ninh, Khánh Hòa...) được phép thành lập Sở Du lịch riêng; nhưng ở cấp Bộ, du lịch nằm thống nhất trong Bộ Văn hóa, Thể thao và Du lịch (Cục Du lịch Quốc gia Việt Nam).',
      lawNote2025:
        'Tỉnh trọng điểm có Sở Du lịch riêng; tỉnh khác gộp vào Sở VHTTDL — cả hai đều thuộc ngành dọc Bộ VHTTDL.',
    },
    tags: ['ND-150-2025', 'so-du-lich', 'lu-hanh', 'so-dac-thu', 'BVHTTDL'],
  },
  {
    id: 294,
    code: 'HS-294',
    chapter: 10,
    title: 'Bẫy 34 tỉnh 2025: Thẻ CCCD gắn chip cũ còn hạn có bắt buộc đi đổi không?',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Anh Đặng Quốc Việt',
      age: 34,
      job: 'Nhân viên kinh doanh bất động sản',
      avatar: '🪪',
      hometown: 'Phường Dĩ An, TP. Hồ Chí Minh',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Sau khi sắp xếp còn 34 tỉnh/TP và bỏ cấp huyện từ 01/07/2025, quê cũ trên mặt thẻ CCCD gắn chip của anh Việt vẫn in tên tỉnh và thành phố thuộc tỉnh cũ, nhưng thẻ vẫn còn hạn tới năm 2032. Đọc tin đồn trên mạng bảo "không đi đổi thẻ ngay sẽ bị khóa tài khoản ngân hàng", anh hoang mang hỏi xem mình có bắt buộc phải đi đổi thẻ Căn cước không và cơ quan nào quản lý, đồng bộ địa chỉ hành chính mới trên VNeID?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'KHÔNG BẮT BUỘC đổi thẻ vật lý khi còn hạn! Địa chỉ hành chính mới theo 34 tỉnh/TP được Bộ Công an tự động cập nhật trong Cơ sở dữ liệu quốc gia về dân cư & hiển thị trên VNeID; nếu có nhu cầu tự nguyện đổi thẻ thì nộp qua VNeID / Công an (Bộ Công an)',
      escalationPath: [
        'Kiểm tra mục "Thông tin cư trú" trên ứng dụng VNeID — hệ thống dữ liệu dân cư của Bộ Công an tự động đồng bộ tên xã/phường và tỉnh/TP mới',
        'Tiếp tục dùng bình thường thẻ CCCD/Căn cước cũ còn thời hạn ghi trên thẻ cho mọi giao dịch ngân hàng, công chứng, bay nội địa (theo Nghị quyết của Quốc hội về sắp xếp ĐVHC)',
        'Chỉ khi thẻ hết hạn, hư hỏng hoặc công dân tự nguyện muốn in tên tỉnh/xã mới lên mặt thẻ thì đặt lịch cấp đổi tại Công an cấp xã/tỉnh qua VNeID (miễn phí đổi do thay đổi địa giới hành chính)',
      ],
      documents: [
        'Tài khoản định danh điện tử VNeID (để kiểm tra địa chỉ mới đã đồng bộ)',
        'Thẻ CCCD/Căn cước cũ (nếu công dân tự nguyện đăng ký cấp đổi)',
      ],
      explanation:
        'Cú lừa tin giả rất phổ biến sau sáp nhập còn 34 tỉnh: Pháp luật quy định rõ giấy tờ đã cấp còn thời hạn VẪN CÓ GIÁ TRỊ SỬ DỤNG, KHÔNG bắt buộc đổi hàng loạt! Cơ quan quản lý Căn cước, Cơ sở dữ liệu quốc gia về dân cư và đồng bộ địa chỉ trên VNeID là BỘ CÔNG AN!',
      lawNote2025:
        'Theo Nghị quyết sắp xếp ĐVHC năm 2025 và Luật Căn cước, thẻ CCCD cũ còn hạn tiếp tục sử dụng bình thường; nếu người dân tự nguyện xin đổi thẻ do thay đổi địa giới hành chính thì được miễn lệ phí tại cơ quan Công an.',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ cười xòa: "Bộ Nội vụ tụi em tham mưu đề án sắp xếp 34 tỉnh và địa giới hành chính thôi! Còn quản lý thẻ Căn cước, cơ sở dữ liệu dân cư và tự động cập nhật địa chỉ mới trên VNeID là thẩm quyền của Bộ Công an (BCA) nhé — mà thẻ cũ còn hạn thì KHÔNG phải đi xếp hàng đổi đâu bác!"',
        badgeTitle: 'Đi Đổi Căn Cước Ở Bộ Nội Vụ',
        punchlineTip: 'Sắp xếp địa giới là BNV, nhưng quản lý thẻ Căn cước/CCCD & VNeID thuộc Bộ Công an (BCA)!',
        npcMood: 'laughing',
        effectType: 'confetti-oops',
      },
      VPCP: {
        dialogue:
          'Tổng đài viên DVCQG nhắc nhẹ: "Thông tin địa chỉ mới trên VNeID và quy định cấp đổi thẻ Căn cước do Bộ Công an (Cục C06) trực tiếp quản lý và đồng bộ tự động nhé anh!"',
        badgeTitle: 'Hỏi Hạn Thẻ Căn Cước Ở Cổng DVCQG',
        punchlineTip: 'Thẻ Căn cước & VNeID thuộc quản lý của Bộ Công an (BCA).',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['sap-nhap-34-tinh', 'CCCD-cu', 'VNeID', 'bay-luat-2025', 'BCA'],
  },
  {
    id: 295,
    code: 'HS-295',
    chapter: 10,
    title: 'Bẫy 2025: Hồ sơ trợ cấp bảo trợ xã hội hàng tháng cho người khuyết tật nặng',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Kim Liên',
      age: 41,
      job: 'Chăm sóc người thân khuyết tật',
      avatar: '♿',
      hometown: 'Xã Đông Anh, TP. Hà Nội',
      currentResidence: 'Xã Đông Anh, TP. Hà Nội',
    },
    situation:
      'Em trai chị Liên bị tai nạn lao động mất khả năng tự phục vụ, vừa được Hội đồng xác định mức độ khuyết tật xã xác nhận là người khuyết tật nặng. Chị cần làm hồ sơ hưởng trợ cấp bảo trợ xã hội hàng tháng và kinh phí hỗ trợ chăm sóc. Trước năm 2025, mảng bảo trợ xã hội thuộc Bộ LĐ-TB&XH; sau khi giải thể Bộ LĐ-TB&XH năm 2025, mảng bảo trợ xã hội và trẻ em đã chuyển về Bộ nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop:
        'Nộp hồ sơ tại UBND xã/phường nơi cư trú (chuyên môn quản lý nhà nước thuộc Sở Y tế — BỘ Y TẾ từ 01/03/2025!)',
      escalationPath: [
        'Nộp tờ khai đề nghị hưởng trợ cấp xã hội kèm Giấy xác nhận khuyết tật tại Trung tâm Phục vụ hành chính công cấp xã',
        'UBND cấp xã thẩm định và ra quyết định chi trả trợ cấp bảo trợ xã hội hàng tháng (từ 01/07/2025 bỏ cấp huyện)',
        'Mọi hướng dẫn chuyên môn, khiếu nại chính sách bảo trợ xã hội, trẻ em và trợ cấp hưu trí xã hội thuộc Sở Y tế và Bộ Y tế',
      ],
      documents: [
        'Tờ khai đề nghị trợ giúp xã hội theo mẫu',
        'Giấy xác nhận mức độ khuyết tật nặng/đặc biệt nặng',
        'Bản sao CCCD/VNeID của người khuyết tật và người nhận chăm sóc',
      ],
      explanation:
        'Bẫy siêu dễ dính của năm 2025: Khi giải thể Bộ LĐ-TB&XH cũ, các mảng được chia làm 4 ngả — riêng mảng BẢO TRỢ XÃ HỘI (người khuyết tật, người cao tuổi không lương hưu), TRẺ EM và phòng chống tệ nạn xã hội chuyển về BỘ Y TẾ (KHÔNG phải Bộ Nội vụ)!',
      lawNote2025:
        'Ghi nhớ sơ đồ chia tách Bộ LĐ-TB&XH năm 2025: Lao động/Người có công → Bộ Nội vụ; Giáo dục nghề nghiệp → Bộ GD&ĐT; Bảo trợ xã hội & Trẻ em → Bộ Y tế; Cai nghiện ma túy → Bộ Công an!',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu đầy thấu hiểu: "Rất nhiều người tưởng Bộ Nội vụ ôm trọn Bộ LĐ-TB&XH cũ! Thực tế tụi em chỉ nhận mảng Lao động — Việc làm và Người có công thôi; còn Bảo trợ xã hội cho người khuyết tật, người già không lương hưu và Trẻ em đã chuyển sang Bộ Y tế từ 01/03/2025 rồi chị nhé!"',
        badgeTitle: 'Tưởng Bộ Nội Vụ Ôm Trọn LĐ-TB&XH',
        punchlineTip: 'Từ 2025: Bảo trợ xã hội (người khuyết tật, trẻ em) thuộc Bộ Y tế (BYT), KHÔNG phải Bộ Nội vụ!',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
      BTC: {
        dialogue:
          'Chuyên viên BHXH (Bộ Tài chính) nhắc nhẹ: "Chế độ tai nạn lao động từ quỹ BHXH thì bên mình chi trả; còn trợ cấp bảo trợ xã hội hàng tháng cho người khuyết tật nặng theo ngân sách xã hội thì từ 2025 thuộc ngành Bộ Y tế quản lý nhé!"',
        badgeTitle: 'Nhầm Bảo Trợ Xã Hội Với Quỹ BHXH',
        punchlineTip: 'Trợ cấp bảo trợ xã hội người khuyết tật thuộc Bộ Y tế (BYT).',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
    },
    tags: ['bao-tro-xa-hoi', 'nguoi-khuyet-tat', 'tach-LDTBXH', 'bay-luat-2025', 'BYT'],
  },
  {
    id: 296,
    code: 'HS-296',
    chapter: 10,
    title: 'Bẫy 2025: Trường Cao đẳng nghề chậm cấp bằng tốt nghiệp & thu phí sai',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Trần Hữu Lộc',
      age: 21,
      job: 'Sinh viên vừa tốt nghiệp Cao đẳng nghề cơ điện tử',
      avatar: '⚙️',
      hometown: 'Phường Biên Hòa, tỉnh Đồng Nai',
      currentResidence: 'Phường Biên Hòa, tỉnh Đồng Nai',
      incidentLocation: 'Phường Biên Hòa, tỉnh Đồng Nai',
    },
    situation:
      'Lộc hoàn thành toàn bộ chương trình học và bảo vệ đồ án tốt nghiệp tại một trường Cao đẳng nghề từ 6 tháng trước, nhưng nhà trường tự ý đặt ra khoản "phí in phôi bằng 3 triệu đồng" trái quy định rồi giữ không chịu phát bằng kỹ sư thực hành cho sinh viên. Trước đây trường nghề thuộc Tổng cục Giáo dục nghề nghiệp — Bộ LĐ-TB&XH. Từ năm 2025, Lộc phải khiếu nại lên cơ quan quản lý thuộc Bộ nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Sở Giáo dục và Đào tạo tỉnh Đồng Nai hoặc Cục Giáo dục nghề nghiệp và Giáo dục thường xuyên — BỘ GIÁO DỤC VÀ ĐÀO TẠO',
      escalationPath: [
        'Gửi đơn đề nghị giải quyết bằng văn bản tới Hiệu trưởng trường Cao đẳng nghề',
        'Nếu nhà trường vẫn thu phí trái quy định và giam bằng, gửi đơn phản ánh/khiếu nại tới Sở Giáo dục và Đào tạo nơi trường đóng trụ sở hoặc Bộ Giáo dục và Đào tạo',
      ],
      documents: [
        'Quyết định công nhận tốt nghiệp / bảng điểm tích lũy toàn khóa',
        'Thông báo thu "phí in phôi bằng" trái quy định của nhà trường',
        'Đơn phản ánh gửi Sở GD&ĐT / Bộ GD&ĐT',
      ],
      explanation:
        'Một trong những cải cách tinh gọn quan trọng nhất năm 2025: Toàn bộ hệ thống Giáo dục nghề nghiệp (Trường cao đẳng nghề, trung cấp nghề, trung tâm GDNN) đã chuyển từ Bộ LĐ-TB&XH cũ về thống nhất một đầu mối tại BỘ GIÁO DỤC VÀ ĐÀO TẠO!',
      lawNote2025:
        'Từ 01/03/2025, học phổ thông, đại học lẫn cao đẳng nghề/trung cấp nghề đều về chung mái nhà Bộ Giáo dục và Đào tạo (BGDDT) — KHÔNG còn Bộ LĐ-TB&XH và KHÔNG thuộc Bộ Nội vụ!',
    },
    customWrongReactions: {
      BNV: {
        dialogue:
          'Chuyên viên Sở Nội vụ bật cười: "Lại dính bẫy LĐ-TB&XH cũ rồi em trai ơi! Tụi anh nhận mảng việc làm và tiền lương, chứ Cao đẳng nghề, Trung cấp nghề đã về chung một nhà với Đại học ở Bộ Giáo dục và Đào tạo (BGDDT) từ 01/03/2025 rồi!"',
        badgeTitle: 'Đưa Bằng Trường Nghề Sang Sở Nội Vụ',
        punchlineTip: 'Từ 2025: Trường cao đẳng nghề, trung cấp nghề chuyển về Bộ Giáo dục và Đào tạo (BGDDT)!',
        npcMood: 'laughing',
        effectType: 'stamp-reject',
      },
    },
    tags: ['cao-dang-nghe', 'giao-duc-nghe-nghiep', 'tach-LDTBXH', 'bay-luat-2025', 'BGDDT'],
  },
  {
    id: 297,
    code: 'HS-297',
    chapter: 10,
    title: 'Bẫy 3-trong-1 NĐ 02/2025: An ninh hàng không, An toàn thông tin & Cai nghiện',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Nguyễn Tiến Đạt',
      age: 33,
      job: 'Quản trị hệ thống CNTT kiêm hành khách bay thường xuyên',
      avatar: '🛫',
      hometown: 'Phường Tây Hồ, TP. Hà Nội',
      currentResidence: 'Phường Tân Sơn Nhất, TP. Hồ Chí Minh',
      incidentLocation: 'Cảng hàng không quốc tế Tân Sơn Nhất, TP. Hồ Chí Minh',
    },
    situation:
      'Trong cùng một tuần, công ty anh Đạt bị tin tặc tấn công mã hóa dữ liệu mạng nghiêm trọng (cần ứng cứu sự cố an toàn thông tin mạng), còn khi đi công tác qua cổng kiểm tra an ninh soi chiếu sân bay, anh phát hiện hành vi móc túi gian lận ngay tại dây chuyền an ninh hàng không. Đúng lúc đó anh họ anh cũng đang hỏi thủ tục cai nghiện ma túy tự nguyện sau cải cách 01/03/2025. Cả 3 mảng tưởng chừng rời rạc này (An toàn thông tin mạng, An ninh hàng không, Cai nghiện ma túy) từ NĐ 02/2025/NĐ-CP đã cùng quy về một đầu mối duy nhất — Bộ nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'BỘ CÔNG AN: Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05 — tiếp nhận An toàn thông tin mạng); lực lượng An ninh hàng không Công an tại sân bay (Cục Quản lý XNC / Công an TP); và cơ sở cai nghiện ma túy do Công an tỉnh quản lý',
      escalationPath: [
        'Sự cố tấn công mạng & an toàn thông tin mạng: báo khẩn Cục A05 / Phòng An ninh mạng Công an tỉnh (tiếp nhận từ Bộ TT&TT năm 2025)',
        'Sự cố an ninh soi chiếu tại sân bay: trình báo lực lượng An ninh hàng không thuộc Bộ Công an ngay tại cảng hàng không (tiếp nhận từ Bộ GTVT năm 2025)',
        'Thủ tục cai nghiện ma túy & quản lý sau cai: liên hệ Công an cấp xã / Phòng CSĐT tội phạm về ma túy Công an tỉnh (tiếp nhận từ Bộ LĐ-TB&XH năm 2025)',
      ],
      documents: [
        'Báo cáo sự cố hệ thống mạng, file log tấn công (gửi A05 / PA05 Công an)',
        'Thẻ lên tàu bay, biên bản ghi nhận sự cố tại khu vực kiểm tra an ninh hàng không',
        'Đơn đăng ký cai nghiện tự nguyện (nếu làm thủ tục cai nghiện tại Công an cơ sở)',
      ],
      explanation:
        'Combo 5 nhiệm vụ mới chuyển về Bộ Công an theo Nghị định 02/2025/NĐ-CP (từ 01/03/2025) gồm: (1) Lý lịch tư pháp, (2) Sát hạch & cấp đổi GPLX, (3) An toàn thông tin mạng, (4) An ninh hàng không và (5) Cai nghiện ma túy! Nhớ trọn bộ 5 món này là không bao giờ sập bẫy 2025!',
      lawNote2025:
        'NĐ 02/2025/NĐ-CP đánh dấu bước chuyển lịch sử khi Bộ Công an tiếp nhận đồng bộ 5 chức năng an ninh phi truyền thống từ 3 Bộ cũ (Tư pháp, GTVT, TT&TT, LĐ-TB&XH).',
    },
    customWrongReactions: {
      BXD: {
        dialogue:
          'Cán bộ Hàng không (Bộ Xây dựng) gật gù: "Khai thác chuyến bay, chậm hủy chuyến và hạ tầng sân bay thì về Bộ Xây dựng (hợp nhất GTVT) thật, NHƯNG mảng An ninh hàng không (lực lượng soi chiếu sân bay) cùng với An toàn thông tin mạng và Cai nghiện ma túy đều đã về Bộ Công an từ 01/03/2025 theo NĐ 02/2025 rồi bác!"',
        badgeTitle: 'Tưởng Soi Chiếu Sân Bay Vẫn Ở GTVT/Xây Dựng',
        punchlineTip: 'Từ 01/03/2025 (NĐ 02/2025): An ninh hàng không + An toàn thông tin mạng + Cai nghiện ma túy đều về Bộ Công an (BCA)!',
        npcMood: 'awkward',
        effectType: 'siren-flash',
      },
      BKHCN: {
        dialogue:
          'Kỹ sư Bộ KH&CN xua tay: "Viễn thông, Internet, tên miền .vn về Bộ KH&CN, nhưng mảng An toàn thông tin mạng (chống tấn công mạng, ứng cứu sự cố an ninh mạng) từ 01/03/2025 đã nhập thẳng về Bộ Công an (A05) cùng An ninh hàng không và Cai nghiện rồi nhé!"',
        badgeTitle: 'Nhầm An Toàn Thông Tin Mạng Với Viễn Thông',
        punchlineTip: 'An toàn thông tin mạng chuyển về Bộ Công an (BCA); Viễn thông/SIM/Bưu chính về Bộ KH&CN!',
        npcMood: 'shocked',
        effectType: 'stamp-reject',
      },
      BQP: {
        dialogue:
          'Chiến sĩ trực ban Bộ Quốc phòng nghiêm trang cười: "Vùng trời bay flycam và tác chiến quân sự mới là bên Quốc phòng tụi em! Còn soi chiếu An ninh hàng không sân bay dân dụng, An toàn thông tin mạng doanh nghiệp và Cai nghiện ma túy đều là 3 mảng mới của Bộ Công an từ 01/03/2025 bác nhé!"',
        badgeTitle: 'Điều Bộ Đội Ra Soi Chiếu Sân Bay',
        punchlineTip: 'An ninh hàng không dân dụng thuộc Bộ Công an (BCA), không phải Bộ Quốc phòng!',
        npcMood: 'salute',
        effectType: 'whistle-shake',
      },
    },
    tags: ['an-ninh-hang-khong', 'an-toan-thong-tin', 'cai-nghien', 'ND-02-2025', 'BCA'],
  },
  {
    id: 298,
    code: 'HS-298',
    chapter: 10,
    title: 'Bẫy tách đôi Bộ TT&TT: Nhà mạng kích hoạt gói rác & bão cuộc gọi SIM rác',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Chị Trương Hồng Hạnh',
      age: 36,
      job: 'Chủ shop thời trang',
      avatar: '📵',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Ninh Kiều, TP. Cần Thơ',
    },
    situation:
      'Suốt 2 tháng nay điện thoại chị Hạnh bị "khủng bố" bởi hàng chục cuộc gọi quảng cáo SIM rác mỗi ngày dù đã đăng ký Danh sách không quảng cáo (DNC), lại còn phát hiện nhà mạng di động tự ý kích hoạt 2 gói dịch vụ giá trị gia tăng trừ ngầm 150.000đ/tháng mà chị không hề bấm đăng ký. Sau khi giải thể Bộ Thông tin & Truyền thông năm 2025, mảng Viễn thông — SIM rác — Nhà mạng di động chuyển về Bộ nào (đừng nhầm với mảng Báo chí/MXH nhé!)?',
    primaryAgencies: ['BKHCN'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop:
        'Cục Viễn thông / Tổng đài tiếp nhận phản ánh cuộc gọi rác 156 & 5656 hoặc Sở Khoa học và Công nghệ — trực thuộc BỘ KHOA HỌC VÀ CÔNG NGHỆ',
      escalationPath: [
        'Gửi tin nhắn phản ánh miễn phí theo cú pháp tới đầu số 156 / 5656 (Cục Viễn thông — Bộ Khoa học và Công nghệ)',
        'Gửi đơn khiếu nại nhà mạng di động tự ý kích hoạt gói cước giá trị gia tăng không có sự đồng ý tới Sở Khoa học và Công nghệ hoặc Cục Viễn thông',
        'Yêu cầu nhà mạng kiểm tra log đăng ký và hoàn tiền toàn bộ cước trừ sai',
      ],
      documents: [
        'Lịch sử cước viễn thông thể hiện khoản trừ gói dịch vụ giá trị gia tăng không đăng ký',
        'Danh sách số điện thoại SIM rác, thời gian cuộc gọi rác và xác nhận đã đăng ký DNC',
      ],
      explanation:
        'Bẫy tách đôi Bộ TT&TT cũ năm 2025 siêu kinh điển: Bộ TT&TT được tách thành 3 nhánh — (1) Viễn thông, Internet, SIM rác, Bưu chính, Chuyển đổi số → BỘ KHOA HỌC VÀ CÔNG NGHỆ; (2) Báo chí, Xuất bản, MXH → Bộ VHTTDL; (3) An toàn thông tin mạng → Bộ Công an!',
      lawNote2025:
        'Nhớ quy tắc vàng sau 01/03/2025: Đụng nhà mạng, SIM rác, internet, tên miền .vn, bưu gửi mất hàng → Bộ Khoa học và Công nghệ (BKHCN); Đụng báo chí, tin giả MXH → Bộ VHTTDL!',
    },
    customWrongReactions: {
      BVHTTDL: {
        dialogue:
          'Chuyên viên Bộ VHTTDL vẫy tay cười: "Suýt trúng! Bộ VHTTDL tụi em nhận mảng Báo chí, Xuất bản và Mạng xã hội từ Bộ TT&TT cũ; còn Viễn thông, Nhà mạng di động trừ cước láo và SIM rác 156 đã về hẳn Bộ Khoa học và Công nghệ (BKHCN) rồi chị ơi!"',
        badgeTitle: 'Nhầm Cuộc Gọi Rác Với Tin Giả Báo Chí',
        punchlineTip: 'Từ 2025: Viễn thông, nhà mạng, SIM rác → Bộ KH&CN (BKHCN); Báo chí & MXH → Bộ VHTTDL!',
        npcMood: 'laughing',
        effectType: 'megaphone',
      },
      BCA: {
        dialogue:
          'Cán bộ Công an giải thích nhanh: "Nếu số đó giả danh công an lừa đảo chuyển tiền thì báo tụi em bắt ngay! Còn chuyện nhà mạng trừ cước gói giá trị gia tăng sai quy định và quản lý SIM rác viễn thông thì từ 2025 thuộc Bộ Khoa học và Công nghệ (Cục Viễn thông) xử lý nhà mạng nhé!"',
        badgeTitle: 'Gọi Công An Bắt Gói Cước Nhà Mạng',
        punchlineTip: 'Khiếu nại nhà mạng di động, SIM rác, dịch vụ viễn thông thuộc Bộ KH&CN (BKHCN).',
        npcMood: 'awkward',
        effectType: 'whistle-shake',
      },
    },
    tags: ['sim-rac', 'vien-thong', 'nha-mang', 'tach-BTTTT', 'bay-luat-2025', 'BKHCN'],
  },
  {
    id: 299,
    code: 'HS-299',
    chapter: 10,
    title: 'Bẫy bỏ cấp huyện 01/07/2025: Cấp Sổ đỏ lần đầu cho hộ gia đình nộp thẳng ở đâu?',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Văn Khải',
      age: 40,
      job: 'Thợ sửa ô tô',
      avatar: '🏡',
      hometown: 'Xã Đông Anh, TP. Hà Nội',
      currentResidence: 'Xã Đông Anh, TP. Hà Nội',
      incidentLocation: 'Xã Đông Anh, TP. Hà Nội',
    },
    situation:
      'Gia đình anh Khải sử dụng ổn định thửa đất ở cha ông để lại từ năm 1995, không tranh chấp và nay làm hồ sơ xin cấp Sổ đỏ (Giấy chứng nhận quyền sử dụng đất) lần đầu. Anh từng nghe "Sổ đỏ lần đầu do UBND cấp huyện ký cấp", nhưng từ 01/07/2025 đã BỎ HOÀN TOÀN CẤP HUYỆN! Vậy nay ai ký cấp Sổ đỏ lần đầu cho hộ gia đình anh (cũng như GPXD nhà riêng lẻ và đăng ký Hộ kinh doanh cá thể đều về thẳng cấp xã), và thủ tục Sổ đỏ này thuộc ngành chuyên môn của Bộ nào?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Trung tâm Phục vụ hành chính công cấp xã — Chủ tịch UBND xã/phường trực tiếp ký cấp Sổ đỏ lần đầu cho hộ gia đình, cá nhân từ 01/07/2025 (thuộc chuyên môn ngành Bộ Nông nghiệp và Môi trường)',
      escalationPath: [
        'Nộp hồ sơ đăng ký đất đai, cấp Giấy chứng nhận lần đầu tại Trung tâm Phục vụ hành chính công cấp xã nơi có đất (hoặc nộp trực tuyến trên DVCQG)',
        'UBND xã kiểm tra nguồn gốc, niêm yết công khai, chuyển thông tin xác định nghĩa vụ tài chính và Chủ tịch UBND xã trực tiếp ký cấp Sổ đỏ lần đầu',
        'Khiếu nại chuyên môn hoặc đăng ký biến động/tách thửa phức tạp liên hệ Văn phòng Đăng ký đất đai / Sở Nông nghiệp và Môi trường (Bộ NN&MT)',
      ],
      documents: [
        'Đơn đăng ký đất đai, tài sản gắn liền với đất lần đầu',
        'Giấy tờ chứng minh nguồn gốc, quá trình sử dụng đất ổn định lâu dài không tranh chấp',
        'Chứng từ thực hiện nghĩa vụ tài chính (thuế, tiền sử dụng đất nếu có)',
      ],
      explanation:
        'Thay đổi lịch sử từ 01/07/2025 (chính quyền địa phương 2 cấp, bỏ cấp huyện): Bộ 3 thủ tục dân sinh lớn nhất từng ở cấp huyện nay đều về thẳng UBND CẤP XÃ — (1) Cấp Sổ đỏ lần đầu hộ gia đình (chuyên môn Bộ Nông nghiệp và Môi trường), (2) Cấp GPXD nhà ở riêng lẻ (Bộ Xây dựng), (3) Đăng ký Hộ kinh doanh cá thể (Bộ Tài chính)!',
      lawNote2025:
        'Đừng tìm UBND quận/huyện nữa! Từ 01/07/2025, làm Sổ đỏ lần đầu hộ gia đình nộp thẳng UBND xã/phường nơi có đất, thuộc quản lý chuyên ngành của Bộ Nông nghiệp và Môi trường (BNNMT).',
    },
    customWrongReactions: {
      BXD: {
        dialogue:
          'Kỹ sư Sở Xây dựng gật gù: "Đúng là từ 01/07/2025 bỏ cấp huyện thì cả GPXD nhà ở riêng lẻ (ngành Xây dựng) lẫn Sổ đỏ lần đầu đều về UBND xã thật — nhưng riêng cấp Sổ đỏ lần đầu là chuyên môn đất đai của Bộ Nông nghiệp và Môi trường (BNNMT) nhé!"',
        badgeTitle: 'Nhầm Sổ Đỏ Với Giấy Phép Xây Nhà',
        punchlineTip: 'Từ 01/07/2025 ở UBND xã: Sổ đỏ lần đầu → ngành BNNMT; GPXD nhà riêng lẻ → ngành BXD; Hộ kinh doanh → ngành BTC!',
        npcMood: 'awkward',
        effectType: 'paper-fly',
      },
      BTP: {
        dialogue:
          'Công chức Tư pháp xã cười trừ: "Tụi em làm khai sinh, kết hôn, chứng thực ngay bàn kế bên; còn hồ sơ cấp Sổ đỏ lần đầu cho hộ gia đình là mảng đất đai của Bộ Nông nghiệp và Môi trường (công chức Địa chính xã tham mưu Chủ tịch UBND xã ký) nhé anh!"',
        badgeTitle: 'Xin Cấp Sổ Đỏ Ở Bàn Hộ Tịch',
        punchlineTip: 'Cấp Sổ đỏ lần đầu tại UBND xã thuộc chuyên môn ngành Bộ Nông nghiệp và Môi trường (BNNMT).',
        npcMood: 'sweat',
        effectType: 'stamp-reject',
      },
    },
    tags: ['bo-cap-huyen', 'so-do-cap-xa', '01-07-2025', 'bay-luat-2025', 'BNNMT'],
  },
  {
    id: 300,
    code: 'HS-300',
    chapter: 10,
    title: 'Bẫy trùm cuối: Lên Cổng DVCQG kiện hàng xóm xây tường lấn 1,5m đất vườn?',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Đỗ Văn Sáu',
      age: 59,
      job: 'Chủ vườn bưởi',
      avatar: '🌳',
      hometown: 'Xã Châu Thành, tỉnh Vĩnh Long',
      currentResidence: 'Xã Châu Thành, tỉnh Vĩnh Long',
      incidentLocation: 'Xã Châu Thành, tỉnh Vĩnh Long',
    },
    situation:
      'Cả hai nhà đều đã có Sổ đỏ rõ ràng, nhưng tuần trước hàng xóm tự ý xây tường rào lấn sang vườn bưởi nhà ông Sáu 1,5 mét chạy dài 20 mét. UBND xã đã tổ chức hòa giải tranh chấp đất đai bắt buộc nhưng hàng xóm ngoan cố không chịu đập tường trả đất (hòa giải không thành). Nghe người ta mách "lên Cổng Dịch vụ công Quốc gia gửi phản ánh cho Thủ tướng phân xử", ông Sáu định nộp đơn kiện hàng xóm lên DVCQG. Sai bét! Ông Sáu phải nộp đơn khởi kiện ở cơ quan nào?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop:
        'Khởi kiện tranh chấp quyền sử dụng đất (ranh giới đất đã có Sổ đỏ) tại Tòa án nhân dân khu vực nơi có thửa đất (1 trong 355 TAND khu vực từ 01/07/2025) — sau khi đã có Biên bản hòa giải không thành của UBND xã!',
      escalationPath: [
        'Bắt buộc hòa giải tranh chấp đất đai tại UBND cấp xã nơi có đất (ông Sáu đã thực hiện và có Biên bản hòa giải không thành)',
        'Do đất đã có Sổ đỏ (GCNQSDĐ), thẩm quyền giải quyết tranh chấp thuộc DUY NHẤT Tòa án nhân dân khu vực nơi có đất',
        'Nộp đơn khởi kiện yêu cầu buộc tháo dỡ tường rào, trả lại diện tích đất bị lấn chiếm tại TAND khu vực; có bản án có hiệu lực thì yêu cầu Phòng THADS khu vực (Bộ Tư pháp) cưỡng chế nếu hàng xóm không tự tháo dỡ',
      ],
      documents: [
        'Đơn khởi kiện tranh chấp ranh giới quyền sử dụng đất',
        'Biên bản hòa giải tranh chấp đất đai không thành của UBND xã (điều kiện bắt buộc!)',
        'Bản sao Sổ đỏ và sơ đồ hiện trạng thể hiện phần tường rào xây lấn 1,5m',
      ],
      explanation:
        'TRÙM CUỐI PHÂN ĐỊNH QUYỀN LỰC: Cổng DVCQG (Văn phòng Chính phủ) CHỈ nhận phản ánh về thủ tục hành chính & thái độ công vụ của cơ quan nhà nước — TUYỆT ĐỐI KHÔNG giải quyết kiện tụng dân sự giữa hai nhà hàng xóm! Tranh chấp ranh giới đất đã có Sổ đỏ, sau khi hòa giải không thành ở UBND xã, bắt buộc khởi kiện ra TÒA ÁN NHÂN DÂN KHU VỰC!',
      lawNote2025:
        'Luật Đất đai 2024 + Luật Tổ chức TAND sửa đổi 2025: Tranh chấp đất đai đã có Sổ đỏ (hoặc một trong các giấy tờ theo Điều 137) → Hòa giải bắt buộc tại UBND xã → Khởi kiện tại 1 trong 355 TAND khu vực!',
    },
    customWrongReactions: {
      VPCP: {
        dialogue:
          'Tổng đài viên Cổng DVCQG giơ hai tay đầu hàng cười ngất: "Bác Sáu ơi, Cổng Dịch vụ công Quốc gia chỉ tiếp nhận phản ánh cán bộ làm khó hay thủ tục hành chính trục trặc thôi! Hàng xóm xây tường lấn đất vườn là tranh chấp dân sự — đã hòa giải ở xã không thành thì bác cầm biên bản ra thẳng Tòa án nhân dân khu vực khởi kiện nhé, đừng gọi Thủ tướng đi đo hàng rào ạ!"',
        badgeTitle: 'Bắt Cổng DVCQG Đi Đo Tường Rào Hàng Xóm',
        punchlineTip: 'Cổng DVCQG (VPCP) KHÔNG xử kiện dân sự! Tranh chấp ranh giới đất có Sổ đỏ → Hòa giải UBND xã → Khởi kiện TAND khu vực!',
        npcMood: 'laughing',
        effectType: 'megaphone',
      },
      BNNMT: {
        dialogue:
          'Cán bộ Địa chính (Sở NN&MT) giải thích chuẩn: "Bên em có thể đo đạc trích đo lại hiện trạng ranh giới để bác làm chứng cứ, nhưng đất ĐÃ CÓ SỔ ĐỎ mà hai bên tranh chấp hòa giải xã không thành thì duy nhất Tòa án nhân dân khu vực mới có quyền phán quyết buộc đập tường trả đất bác nhé!"',
        badgeTitle: 'Nhờ Địa Chính Đập Tường Hàng Xóm',
        punchlineTip: 'Đất đã có Sổ đỏ tranh chấp ranh giới sau hòa giải xã → Duy nhất Tòa án nhân dân khu vực (TAND) phân xử!',
        npcMood: 'awkward',
        effectType: 'gavel-bonk',
      },
      TTCP: {
        dialogue:
          'Thanh tra viên lắc đầu: "Thanh tra chỉ kiểm tra sai phạm của cơ quan, cán bộ nhà nước chứ không đi xử chuyện hai ông hàng xóm xây tường lấn vườn bưởi nhau đâu bác Sáu! Mang biên bản hòa giải xã ra Tòa án nhân dân khu vực khởi kiện nha!"',
        badgeTitle: 'Mời Thanh Tra Chính Phủ Khảo Sát Vườn Bưởi',
        punchlineTip: 'Tranh chấp đất giữa hai người dân không phải khiếu nại công vụ → Khởi kiện tại Tòa án nhân dân (TAND).',
        npcMood: 'facepalm',
        effectType: 'stamp-reject',
      },
    },
    tags: ['DVCQG-trap', 'lan-dat-hang-xom', 'hoa-giai-xa', '355-TAND', 'TAND'],
  },
];
