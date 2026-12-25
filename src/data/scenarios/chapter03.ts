import type { Scenario } from '../../types/game';

export const CHAPTER_03_SCENARIOS: Scenario[] = [
  // ========================
  // NHÓM BNNMT (61 -> 72)
  // ========================
  {
    id: 61,
    code: 'HS-061',
    chapter: 3,
    title: 'Xin cấp Sổ đỏ lần đầu đất ông bà để lại',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bác Nguyễn Văn Mạnh',
      age: 58,
      job: 'Nông dân trồng cây ăn trái',
      avatar: '👨‍🌾',
      hometown: 'Xã Yên Mỹ, tỉnh Hưng Yên',
      currentResidence: 'Xã Yên Mỹ, tỉnh Hưng Yên',
      incidentLocation: 'Thửa đất ở lâu năm tại Xã Yên Mỹ, tỉnh Hưng Yên',
    },
    situation:
      'Gia đình bác Mạnh ở ổn định trên mảnh đất vườn ao cha ông để lại từ năm 1988, không tranh chấp với ai nhưng xưa giờ chỉ có giấy viết tay chứ chưa làm Giấy chứng nhận quyền sử dụng đất (Sổ đỏ). Nay bác muốn làm hồ sơ xin cấp Sổ đỏ lần đầu cho hộ gia đình thì nộp cơ quan thuộc ngành nào?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trung tâm Phục vụ hành chính công xã Yên Mỹ (UBND cấp xã nơi có đất)',
      escalationPath: [
        'Nộp hồ sơ đăng ký đất đai lần đầu tại Trung tâm Phục vụ hành chính công cấp xã nơi có đất',
        'UBND xã xác minh nguồn gốc, niêm yết công khai 15 ngày và chuyển cơ quan thuế xác định nghĩa vụ tài chính',
        'Chủ tịch UBND xã ký cấp Sổ đỏ lần đầu trực tiếp cho hộ gia đình, cá nhân',
      ],
      documents: [
        'Đơn đăng ký đất đai, tài sản gắn liền với đất (Mẫu 04/ĐK)',
        'Giấy tờ về nguồn gốc sử dụng đất ổn định (giấy viết tay, biên lai thuế nhà đất cũ, sổ mục kê...)',
        'Căn cước công dân / VNeID định danh mức 2',
        'Mảnh trích đo địa chính thửa đất (nếu chưa có bản đồ địa chính chính quy)',
      ],
      explanation:
        'Đất đai và cấp Giấy chứng nhận quyền sử dụng đất (Sổ đỏ) thuộc lĩnh vực quản lý của Bộ Nông nghiệp và Môi trường (hợp nhất Bộ TN&MT và Bộ NN&PTNT). Đặc biệt từ 01/07/2025, khi bỏ cấp huyện, thẩm quyền cấp Sổ đỏ lần đầu cho hộ gia đình, cá nhân được phân cấp thẳng về Chủ tịch UBND cấp xã nơi có đất.',
      lawNote2025:
        'Cập nhật cực lớn từ 01/07/2025 (NĐ 151/2025/NĐ-CP): Bỏ UBND cấp huyện — Chủ tịch UBND xã/phường trực tiếp ký cấp Sổ đỏ lần đầu cho hộ gia đình, cá nhân ngay tại địa phương!',
    },
    customWrongReactions: {
      BXD: {
        npcMood: 'awkward',
        dialogue:
          'Kỹ sư Sở Xây dựng gãi đầu: "Bác xây nhà trên đất thì bên em cấp phép xây dựng, còn cấp Sổ đỏ công nhận quyền sử dụng đất là mảng của ngành Nông nghiệp và Môi trường, bác mang ra UBND xã làm ngay nhé!"',
        badgeTitle: 'Xin Sổ Đỏ Ở Phòng Bản Vẽ',
        punchlineTip: 'Cấp Sổ đỏ lần đầu hộ gia đình thuộc ngành Nông nghiệp & Môi trường (UBND xã ký cấp từ 01/07/2025).',
        effectType: 'paper-fly',
      },
      BTP: {
        npcMood: 'confused',
        dialogue:
          'Công chức Tư pháp lắc đầu: "Bên em chỉ làm giấy khai sinh, chứng thực chữ ký thôi bác Mạnh ơi, chứ cấp Sổ đỏ lần đầu bác phải sang quầy Địa chính — Nông nghiệp & Môi trường tại UBND xã ạ!"',
        badgeTitle: 'Khai Sinh Cho Mảnh Đất',
        punchlineTip: 'Đất đai, Sổ đỏ thuộc Bộ Nông nghiệp và Môi trường, không phải Tư pháp.',
        effectType: 'stamp-reject',
      },
      BTC: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Thuế bật cười: "Bác cứ nộp hồ sơ cấp Sổ đỏ bên ngành Nông nghiệp & Môi trường trước đã, bao giờ có phiếu chuyển thông tin sang đây thì bên em mới tính tiền sử dụng đất với lệ phí trước bạ giúp bác được!"',
        badgeTitle: 'Đóng Thuế Trước Khi Có Sổ',
        punchlineTip: 'Hồ sơ cấp Sổ đỏ nộp cơ quan đất đai (Bộ NN&MT) trước rồi mới thực hiện nghĩa vụ thuế.',
        effectType: 'sweat-drop',
      },
    },
    tags: ['sổ đỏ lần đầu', 'đất đai', 'UBND cấp xã', 'luật 2025', 'BNNMT'],
  },
  {
    id: 62,
    code: 'HS-062',
    chapter: 3,
    title: 'Sang tên Sổ hồng nhà phố đã mua ở phường mới',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Trần Thị Kim Oanh',
      age: 34,
      job: 'Nhân viên kế toán',
      avatar: '👩‍💼',
      hometown: 'Phường Thành Vinh, tỉnh Nghệ An',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
      incidentLocation: 'Căn nhà mua mới tại Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Vợ chồng chị Oanh vừa công chứng xong hợp đồng mua một căn nhà phố tại phường Dĩ An và đã cầm bản gốc Sổ hồng của chủ cũ trong tay. Bây giờ chị muốn nộp hồ sơ đăng ký biến động để sang tên mình trên Sổ hồng thì thuộc ngành nào phụ trách?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi nhánh Văn phòng Đăng ký đất đai khu vực / Trung tâm Phục vụ hành chính công nơi có nhà đất',
      escalationPath: [
        'Nộp hồ sơ đăng ký biến động tại Chi nhánh Văn phòng Đăng ký đất đai hoặc Bộ phận Một cửa nơi có bất động sản',
        'Nhận thông báo thuế, nộp lệ phí trước bạ và thuế TNCN chuyển nhượng theo quy định',
        'Nhận Sổ hồng đã cập nhật trang bổ sung hoặc cấp phôi sổ mới mang tên người mua',
      ],
      documents: [
        'Đơn đăng ký biến động đất đai, tài sản gắn liền với đất',
        'Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở đã công chứng',
        'Bản gốc Giấy chứng nhận (Sổ đỏ/Sổ hồng) của bên bán',
        'Tờ khai lệ phí trước bạ, tờ khai thuế TNCN và CCCD hai bên',
      ],
      explanation:
        'Thủ tục đăng ký biến động sang tên Sổ đỏ/Sổ hồng do Văn phòng Đăng ký đất đai (trực thuộc Sở Nông nghiệp và Môi trường) thực hiện tại địa phương nơi có bất động sản, không phụ thuộc hộ khẩu thường trú của người mua ở tỉnh khác.',
      lawNote2025:
        'Văn phòng Đăng ký đất đai nay trực thuộc Sở Nông nghiệp và Môi trường (sau hợp nhất Bộ TN&MT và Bộ NN&PTNT năm 2025).',
    },
    tags: ['sang tên sổ đỏ', 'đăng ký biến động', 'VPĐKĐĐ', 'nơi có đất'],
  },
  {
    id: 63,
    code: 'HS-063',
    chapter: 3,
    title: 'Xin chuyển 150m² đất vườn sang đất thổ cư',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lê Quốc Bảo',
      age: 39,
      job: 'Thợ sửa xe ô tô',
      avatar: '👨‍🔧',
      hometown: 'Xã Hòa Vang, TP. Đà Nẵng',
      currentResidence: 'Xã Hòa Vang, TP. Đà Nẵng',
      incidentLocation: 'Thửa đất vườn tại Xã Hòa Vang, TP. Đà Nẵng',
    },
    situation:
      'Anh Bảo có mảnh đất trồng cây lâu năm rộng 500m² nằm cạnh đường bê tông, nay con lớn nên muốn xin chuyển mục đích 150m² sang đất ở (thổ cư) để chuẩn bị xây nhà riêng. Thủ tục xin lên thổ cư này thuộc ngành nào và cấp nào quyết định từ 01/07/2025?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trung tâm Phục vụ hành chính công xã Hòa Vang (UBND cấp xã nơi có đất)',
      escalationPath: [
        'Nộp đơn xin chuyển mục đích sử dụng đất tại Trung tâm Phục vụ hành chính công cấp xã nơi có đất',
        'Cơ quan chuyên môn cấp xã kiểm tra sự phù hợp với quy hoạch sử dụng đất và trình Chủ tịch UBND xã',
        'Nộp tiền sử dụng đất theo thông báo của cơ quan thuế và nhận Sổ đỏ cập nhật diện tích đất ở',
      ],
      documents: [
        'Đơn xin chuyển mục đích sử dụng đất theo mẫu quy định',
        'Bản gốc Giấy chứng nhận quyền sử dụng đất (Sổ đỏ)',
        'Bản trích lục hoặc trích đo vị trí phần diện tích 150m² xin lên đất ở',
        'CCCD / định danh điện tử VNeID của chủ đất',
      ],
      explanation:
        'Chuyển mục đích sử dụng đất từ đất nông nghiệp/đất vườn sang đất ở thuộc lĩnh vực đất đai của Bộ Nông nghiệp và Môi trường. Từ 01/07/2025, khi bỏ cấp huyện, Chủ tịch UBND cấp xã nơi có đất là người có thẩm quyền ký quyết định cho phép hộ gia đình, cá nhân chuyển mục đích sử dụng đất.',
      lawNote2025:
        'Theo NĐ 151/2025/NĐ-CP (hiệu lực 01/07/2025), thẩm quyền cho phép cá nhân chuyển mục đích sử dụng đất nông nghiệp sang đất ở được chuyển từ UBND cấp huyện về Chủ tịch UBND cấp xã.',
    },
    tags: ['chuyển mục đích đất', 'lên thổ cư', 'UBND cấp xã', 'luật 2025'],
  },
  {
    id: 64,
    code: 'HS-064',
    chapter: 3,
    title: 'Tách thửa mảnh đất 400m² chia cho hai con',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Cô Phạm Thị Hương',
      age: 61,
      job: 'Tiểu thương chợ quê',
      avatar: '👩‍🦳',
      hometown: 'Xã Long Thành, tỉnh Đồng Nai',
      currentResidence: 'Xã Long Thành, tỉnh Đồng Nai',
      incidentLocation: 'Thửa đất 400m² tại Xã Long Thành, tỉnh Đồng Nai',
    },
    situation:
      'Cô Hương đứng tên một mảnh đất thổ cư rộng 400m² ngang 12m mặt đường, nay muốn đo đạc tách thành hai thửa riêng mỗi thửa 200m² để sau này mỗi người con có một cuốn Sổ đỏ riêng. Cô cần nộp hồ sơ tách thửa tới cơ quan thuộc ngành nào?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi nhánh Văn phòng Đăng ký đất đai khu vực / Trung tâm Phục vụ hành chính công nơi có đất',
      escalationPath: [
        'Đặt lịch đo đạc lập bản vẽ tách thửa đảm bảo diện tích tối thiểu và lối đi theo quy định UBND tỉnh',
        'Nộp hồ sơ đề nghị tách thửa tại Chi nhánh Văn phòng Đăng ký đất đai hoặc Bộ phận Một cửa cấp xã',
        'Nhận 2 cuốn Giấy chứng nhận mới cho hai thửa đất đã tách',
      ],
      documents: [
        'Đơn đề nghị tách thửa đất theo mẫu quy định',
        'Bản gốc Giấy chứng nhận quyền sử dụng đất hiện tại',
        'Bản vẽ tách thửa có xác nhận của đơn vị đo đạc đủ điều kiện',
        'CCCD của chủ sử dụng đất',
      ],
      explanation:
        'Tách thửa, hợp thửa đất đai là thủ tục hành chính do Văn phòng Đăng ký đất đai (thuộc Sở Nông nghiệp và Môi trường tỉnh/TP nơi có đất) thực hiện căn cứ điều kiện diện tích tách thửa tối thiểu của từng địa phương.',
    },
    tags: ['tách thửa', 'sổ đỏ', 'VPĐKĐĐ', 'BNNMT'],
  },
  {
    id: 65,
    code: 'HS-065',
    chapter: 3,
    title: 'Tố cáo nhà máy giấy lén xả nước thải đen ra sông',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Hoàng Văn Tùng',
      age: 52,
      job: 'Nuôi cá lồng trên sông',
      avatar: '🎣',
      hometown: 'Phường Từ Sơn, tỉnh Bắc Ninh',
      currentResidence: 'Phường Từ Sơn, tỉnh Bắc Ninh',
      incidentLocation: 'Đoạn sông chảy qua cụm công nghiệp ở Phường Từ Sơn, tỉnh Bắc Ninh',
    },
    situation:
      'Mỗi khi trời mưa to hoặc nửa đêm, chú Tùng lại thấy một nhà máy tái chế giấy mở cống ngầm xả dòng nước đen kịt, nổi bọt trắng xóa, bốc mùi hóa chất thẳng ra sông làm cá nuôi nổi đầu chết trắng. Chú phải báo cơ quan nào để lấy mẫu quan trắc và xử phạt xả thải?',
    primaryAgencies: ['BNNMT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đường dây nóng Sở Nông nghiệp và Môi trường tỉnh Bắc Ninh & UBND phường Từ Sơn',
      escalationPath: [
        'Quay video, chụp ảnh ống xả và gọi ngay đường dây nóng bảo vệ môi trường của Sở NN&MT + UBND phường',
        'Chi cục Bảo vệ môi trường phối hợp lấy mẫu nước thải đột xuất, đo thông số vượt chuẩn',
        'Lập biên bản xử phạt nặng, đình chỉ hoạt động xả thải; nếu có dấu hiệu tội phạm môi trường sẽ chuyển Cảnh sát môi trường (Công an)',
      ],
      documents: [
        'Đơn phản ánh hoặc tin báo qua đường dây nóng bảo vệ môi trường',
        'Video, hình ảnh có mốc thời gian ghi lại cảnh xả thải, cá chết',
        'Vị trí ống xả và tên cơ sở sản xuất nghi vi phạm',
      ],
      explanation:
        'Quản lý nhà nước về bảo vệ môi trường, quan trắc nước thải và xử phạt doanh nghiệp xả thải gây ô nhiễm sông ngòi là nhiệm vụ cốt lõi của Bộ Nông nghiệp và Môi trường (trước đây thuộc Bộ TN&MT). Trường hợp xả thải nghiêm trọng có dấu hiệu hình sự, Công an sẽ phối hợp điều tra.',
      lawNote2025:
        'Từ 01/03/2025, chức năng bảo vệ môi trường và tài nguyên nước của Bộ TN&MT cũ hợp nhất về Bộ Nông nghiệp và Môi trường (Sở Nông nghiệp và Môi trường cấp tỉnh).',
    },
    tags: ['ô nhiễm môi trường', 'xả thải', 'nước sông', 'BNNMT'],
  },
  {
    id: 66,
    code: 'HS-066',
    chapter: 3,
    title: 'Trang trại heo bốc mùi hôi thối hành hạ cả xóm',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Cô Đỗ Thị Mai',
      age: 47,
      job: 'Bán tạp hóa',
      avatar: '👩',
      hometown: 'Xã Cẩm Mỹ, tỉnh Đồng Nai',
      currentResidence: 'Xã Cẩm Mỹ, tỉnh Đồng Nai',
      incidentLocation: 'Trang trại heo sát khu dân cư tại Xã Cẩm Mỹ, tỉnh Đồng Nai',
    },
    situation:
      'Cách nhà cô Mai 200m có trang trại nuôi gần 2.000 con heo nhưng hầm biogas bị rò rỉ lâu ngày không sửa. Hễ gió thổi ngang là mùi phân heo nồng nặc xộc thẳng vào nhà khiến bà con ăn cơm không nổi, ruồi nhặng bu đen. Bà con nên gửi đơn kiến nghị tập thể đến ngành nào?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND xã Cẩm Mỹ & Sở Nông nghiệp và Môi trường tỉnh Đồng Nai',
      escalationPath: [
        'Gửi đơn phản ánh có chữ ký các hộ dân bị ảnh hưởng lên UBND xã nơi đặt trang trại',
        'UBND xã kiểm tra hiện trường, báo cáo Sở Nông nghiệp và Môi trường kiểm tra giấy phép môi trường & khoảng cách an toàn chăn nuôi',
        'Xử phạt vi phạm hành chính, buộc khắc phục hệ thống xử lý chất thải hoặc di dời khỏi khu dân cư',
      ],
      documents: [
        'Đơn kiến nghị tập thể của các hộ dân bị ảnh hưởng mùi hôi',
        'Ảnh/video chụp tình trạng chất thải tràn bờ, rò rỉ biogas và khoảng cách tới nhà dân',
      ],
      explanation:
        'Sau hợp nhất năm 2025, cả lĩnh vực Chăn nuôi lẫn Bảo vệ môi trường đều quy về một mối là Bộ Nông nghiệp và Môi trường — giúp việc kiểm tra trang trại gây ô nhiễm mùi, chất thải chăn nuôi thuận tiện và thống nhất hơn rất nhiều!',
      lawNote2025:
        'Trước 2025, chăn nuôi thuộc Bộ NN&PTNT còn môi trường thuộc Bộ TN&MT; từ 01/03/2025 cả hai hợp nhất thành Bộ Nông nghiệp và Môi trường.',
    },
    tags: ['chăn nuôi', 'ô nhiễm mùi', 'trang trại heo', 'môi trường'],
  },
  {
    id: 67,
    code: 'HS-067',
    chapter: 3,
    title: 'Tố cáo xà lan "cát tặc" hút cát lậu gây sạt lở bờ sông',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Võ Minh Sang',
      age: 55,
      job: 'Chủ vườn sầu riêng ven sông',
      avatar: '🛶',
      hometown: 'Xã Cái Bè, tỉnh Đồng Tháp',
      currentResidence: 'Xã Cái Bè, tỉnh Đồng Tháp',
      incidentLocation: 'Khúc sông Tiền giáp vườn cây tại Xã Cái Bè, tỉnh Đồng Tháp',
    },
    situation:
      'Gần đây cứ tầm 2 giờ sáng lại có hai chiếc xà lan tắt đèn lén lút thả vòi rồng hút cát rầm rầm sát bờ vườn nhà chú Sang, làm sạt lở mất cả chục mét đất trồng sầu riêng. Cơ quan quản lý nhà nước chuyên ngành về tài nguyên khoáng sản mà chú cần tố cáo là ngành nào?',
    primaryAgencies: ['BNNMT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nông nghiệp và Môi trường tỉnh Đồng Tháp & UBND xã (đồng báo Công an trực ban bắt quả tang)',
      escalationPath: [
        'Báo tin khẩn về vị trí, biển số xà lan cho UBND xã, Công an xã và đường dây nóng Sở Nông nghiệp và Môi trường',
        'Đoàn kiểm tra liên ngành (Khoáng sản — Cảnh sát giao thông đường thủy/Cảnh sát kinh tế) mật phục bắt quả tang',
        'Tịch thu phương tiện, xử phạt vi phạm khai thác khoáng sản trái phép hoặc khởi tố hình sự nếu khối lượng lớn',
      ],
      documents: [
        'Tin báo khẩn (nên quay clip từ xa đảm bảo an toàn, ghi nhận tọa độ và khung giờ hoạt động)',
        'Ảnh hiện trường bờ sông bị sạt lở',
      ],
      explanation:
        'Cát lòng sông thuộc nhóm tài nguyên khoáng sản do Bộ Nông nghiệp và Môi trường quản lý cấp phép, kiểm tra và xử phạt vi phạm hành chính. Khi cần truy bắt nóng "cát tặc" ban đêm hoặc xử lý hình sự, lực lượng Công an sẽ trực tiếp phối hợp trấn áp.',
    },
    tags: ['cát tặc', 'khoáng sản', 'sạt lở', 'BNNMT'],
  },
  {
    id: 68,
    code: 'HS-068',
    chapter: 3,
    title: 'Xin giấy kiểm dịch cho chó Poodle đi máy bay xuất cảnh',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Nguyễn Thảo Vy',
      age: 26,
      job: 'Thiết kế đồ họa chuẩn bị định cư',
      avatar: '🐶',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
      incidentLocation: 'Nơi xuất phát bay tại TP. Hồ Chí Minh',
    },
    situation:
      'Thảo Vy chuẩn bị sang Úc định cư và muốn đưa bé chó Poodle nuôi 4 năm theo đường hàng không. Sau khi tiêm phòng dại và gắn microchip ở phòng khám thú y, Vy cần xin Giấy chứng nhận kiểm dịch động vật xuất cảnh tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục Thú y vùng VI (Cục Chăn nuôi và Thú y — Bộ NN&MT) hoặc Chi cục Chăn nuôi & Thú y TP.HCM',
      escalationPath: [
        'Đưa thú cưng tiêm phòng dại, gắn microchip và xét nghiệm kháng thể theo yêu cầu nước nhập cảnh',
        'Khai báo hồ sơ kiểm dịch động vật xuất khẩu tại Cơ quan Thú y vùng (thuộc Bộ Nông nghiệp và Môi trường)',
        'Đưa bé chó đến kiểm tra lâm sàng và nhận Giấy chứng nhận kiểm dịch động vật xuất cảnh để làm thủ tục bay',
      ],
      documents: [
        'Đơn đăng ký kiểm dịch động vật xuất khẩu',
        'Sổ tiêm phòng vắc-xin dại còn hiệu lực và chứng nhận gắn microchip',
        'Kết quả xét nghiệm định lượng kháng thể dại (tùy quy định nước đến)',
        'Hộ chiếu/CCCD chủ vật nuôi và lịch trình chuyến bay',
      ],
      explanation:
        'Kiểm dịch động vật (chó, mèo, vật nuôi đi máy bay nội địa hay xuất cảnh) thuộc thẩm quyền ngành Thú y — trực thuộc Bộ Nông nghiệp và Môi trường. Rất nhiều bạn nhầm sang Bộ Y tế (khám người) hoặc Bộ Xây dựng (hàng không)!',
      lawNote2025:
        'Từ 01/03/2025, Cục Thú y hợp nhất thành Cục Chăn nuôi và Thú y trực thuộc Bộ Nông nghiệp và Môi trường.',
    },
    customWrongReactions: {
      BYT: {
        npcMood: 'laughing',
        dialogue:
          'Bác sĩ Sở Y tế phì cười xoa đầu cún: "Bé Poodle cưng quá nhưng bên anh chỉ khám cho người thôi em ơi! Giấy kiểm dịch thú cưng đi máy bay phải sang Chi cục Thú y (Bộ Nông nghiệp và Môi trường) nhé!"',
        badgeTitle: 'Đưa Cún Đi Khám Tổng Quát Người',
        punchlineTip: 'Kiểm dịch chó mèo, động vật là thẩm quyền ngành Thú y — Bộ Nông nghiệp và Môi trường.',
        effectType: 'confetti-oops',
      },
      BXD: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Hàng không — Bộ Xây dựng lắc đầu: "Hãng bay chỉ kiểm tra lồng vận chuyển với giấy kiểm dịch có sẵn thôi bạn ơi, chứ bên mình không cấp giấy kiểm dịch chó mèo — qua Cục Chăn nuôi và Thú y (Bộ NN&MT) nha!"',
        badgeTitle: 'Đăng Kiểm Cho Thú Cưng',
        punchlineTip: 'Cơ quan Thú y thuộc Bộ Nông nghiệp và Môi trường mới cấp giấy kiểm dịch động vật.',
        effectType: 'paper-fly',
      },
      BNG: {
        npcMood: 'confused',
        dialogue:
          'Chuyên viên Lãnh sự chỉnh kính: "Cục Lãnh sự chỉ hỗ trợ giấy tờ cho công dân Việt Nam thôi bạn ơi, còn hộ chiếu sức khỏe cho cún cưng thì phải sang cơ quan Thú y thuộc Bộ Nông nghiệp và Môi trường!"',
        badgeTitle: 'Xin Visa Ngoại Giao Cho Poodle',
        punchlineTip: 'Kiểm dịch động vật xuất cảnh nộp tại Cơ quan Thú y vùng (Bộ NN&MT).',
        effectType: 'stamp-reject',
      },
    },
    tags: ['kiểm dịch động vật', 'chó mèo đi máy bay', 'thú y', 'BNNMT'],
  },
  {
    id: 69,
    code: 'HS-069',
    chapter: 3,
    title: 'Đại lý bán phân bón giả, thuốc trừ sâu chứa chất cấm',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chú Bùi Văn Hậu',
      age: 49,
      job: 'Nông dân trồng lúa',
      avatar: '🌾',
      hometown: 'Xã Thoại Sơn, tỉnh An Giang',
      currentResidence: 'Xã Thoại Sơn, tỉnh An Giang',
      incidentLocation: 'Đại lý vật tư nông nghiệp tại Xã Thoại Sơn, tỉnh An Giang',
    },
    situation:
      'Cả chục hộ nông dân ở ấp chú Hậu mua phân NPK và chai thuốc trừ sâu không rõ nguồn gốc từ một đại lý gần chợ. Phun xong không những sâu không chết mà cả 5 hecta lúa trổ đòng bị cháy lá hàng loạt, nghi phân bón giả và thuốc chứa hoạt chất cấm. Bà con báo cơ quan chuyên ngành nào kiểm nghiệm và xử lý?',
    primaryAgencies: ['BNNMT'],
    acceptableAlternate: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục Trồng trọt và Bảo vệ thực vật (Sở Nông nghiệp và Môi trường tỉnh An Giang)',
      escalationPath: [
        'Giữ nguyên vỏ bao phân, chai thuốc còn dư cùng hóa đơn mua hàng và báo UBND xã + Sở Nông nghiệp và Môi trường',
        'Thanh tra chuyên ngành nông nghiệp niêm phong lấy mẫu phân bón, thuốc BVTV tại đại lý đi kiểm nghiệm định lượng',
        'Xử phạt nặng cơ sở kinh doanh phân bón giả/thuốc ngoài danh mục cấm, đồng thời phối hợp QLTT/Công an truy tận xưởng sản xuất',
      ],
      documents: [
        'Đơn tố cáo của các hộ nông dân bị thiệt hại',
        'Mẫu phân bón, chai thuốc trừ sâu còn nguyên tem mác hoặc hóa đơn bán lẻ',
        'Ảnh/video chụp ruộng lúa bị cháy lá sau khi sử dụng',
      ],
      explanation:
        'Quản lý chất lượng vật tư nông nghiệp, danh mục thuốc bảo vệ thực vật được phép/cấm lưu hành và thanh tra phân bón thuộc thẩm quyền chuyên ngành của Bộ Nông nghiệp và Môi trường (Sở NN&MT). Nếu thiên về hàng nhái thương hiệu lưu thông ngoài chợ, Quản lý thị trường (Bộ Công Thương) sẽ phối hợp xử lý.',
      lawNote2025:
        'Chi cục Trồng trọt & Bảo vệ thực vật nay trực thuộc Sở Nông nghiệp và Môi trường theo cơ cấu hợp nhất 2025.',
    },
    tags: ['phân bón giả', 'thuốc trừ sâu cấm', 'vật tư nông nghiệp', 'BNNMT'],
  },
  {
    id: 70,
    code: 'HS-070',
    chapter: 3,
    title: 'Đàn heo chết hàng loạt nghi dịch tả heo châu Phi',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lý Thị Thanh',
      age: 41,
      job: 'Hộ chăn nuôi gia đình',
      avatar: '🐖',
      hometown: 'Xã Trảng Bom, tỉnh Đồng Nai',
      currentResidence: 'Xã Trảng Bom, tỉnh Đồng Nai',
      incidentLocation: 'Chuồng heo gia đình tại Xã Trảng Bom, tỉnh Đồng Nai',
    },
    situation:
      'Chỉ trong hai ngày mà 12 con heo thịt nhà chị Thanh đột ngột sốt cao, bỏ ăn, tím tai rồi lăn ra chết. Chị nghi ngờ bùng phát dịch tả heo châu Phi và tuyệt đối không bán chạy heo bệnh. Chị cần khai báo gấp với cơ quan thuộc ngành nào để khoanh vùng dập dịch và được hỗ trợ tiêu hủy?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND xã Trảng Bom / Cán bộ Thú y cơ sở & Chi cục Chăn nuôi và Thú y (Sở NN&MT)',
      escalationPath: [
        'Khai báo khẩn cấp cho UBND xã và nhân viên thú y địa phương, không tự ý vứt xác heo ra sông suối',
        'Cán bộ thú y lấy mẫu xét nghiệm virus, phun khử trùng tiêu độc chuồng trại',
        'Lập biên bản tiêu hủy đúng quy trình để gia đình được hưởng chính sách hỗ trợ thiệt hại dịch bệnh động vật',
      ],
      documents: [
        'Thông tin số lượng, trọng lượng đàn vật nuôi bị bệnh/chết',
        'Biên bản kiểm tra xác nhận dịch bệnh và tiêu hủy do UBND xã & Thú y lập',
      ],
      explanation:
        'Phòng chống dịch bệnh động vật trên cạn và thủy sản (dịch tả heo châu Phi, cúm gia cầm, lở mồm long móng...) do hệ thống Thú y thuộc Bộ Nông nghiệp và Môi trường chủ trì phối hợp cùng UBND cấp xã nơi xảy ra ổ dịch.',
    },
    tags: ['dịch tả heo', 'cúm gia cầm', 'thú y', 'dịch bệnh động vật'],
  },
  {
    id: 71,
    code: 'HS-071',
    chapter: 3,
    title: 'Phát hiện lâm tặc cưa hạ gỗ quý trong rừng phòng hộ',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Y Khăm Niê',
      age: 35,
      job: 'Người đi rẫy gần bìa rừng',
      avatar: '🌲',
      hometown: 'Xã Krông Bông, tỉnh Đắk Lắk',
      currentResidence: 'Xã Krông Bông, tỉnh Đắk Lắk',
      incidentLocation: 'Tiểu khu rừng phòng hộ đầu nguồn tại Xã Krông Bông, tỉnh Đắk Lắk',
    },
    situation:
      'Sáng sớm đi thăm rẫy cà phê giáp rừng phòng hộ, anh Y Khăm nghe tiếng máy cưa lốc gầm rú và thấy một nhóm người đang xẻ nhiều khúc gỗ pơ-mu cổ thụ chất lên xe độ chế. Anh cần gọi đường dây nóng cho lực lượng chuyên trách thuộc Bộ nào?',
    primaryAgencies: ['BNNMT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Hạt Kiểm lâm địa bàn / Chi cục Kiểm lâm (Sở Nông nghiệp và Môi trường tỉnh Đắk Lắk)',
      escalationPath: [
        'Giữ an toàn cho bản thân, ghi nhận tọa độ tiểu khu rừng và gọi ngay đường dây nóng Kiểm lâm (hoặc UBND xã/Công an xã)',
        'Lực lượng Kiểm lâm cơ động chốt chặn, bắt giữ tang vật gỗ và lập hồ sơ vi phạm lâm nghiệp',
        'Nếu khối lượng gỗ phá rừng vượt khung hình sự, chuyển Cơ quan Cảnh sát điều tra khởi tố',
      ],
      documents: [
        'Thông tin vị trí phá rừng, hướng di chuyển xe chở gỗ (nếu chụp được ảnh từ xa càng tốt)',
      ],
      explanation:
        'Lực lượng Kiểm lâm và công tác quản lý, bảo vệ rừng phòng hộ, rừng đặc dụng, động vật hoang dã trực thuộc Cục Lâm nghiệp và Kiểm lâm — Bộ Nông nghiệp và Môi trường.',
    },
    tags: ['kiểm lâm', 'phá rừng phòng hộ', 'lâm tặc', 'BNNMT'],
  },
  {
    id: 72,
    code: 'HS-072',
    chapter: 3,
    title: 'Đính chính sai số CCCD và báo mất Sổ đỏ cũ',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Cô Phan Thị Bích Ngọc',
      age: 54,
      job: 'Nhân viên nấu ăn trường học',
      avatar: '📄',
      hometown: 'Phường Ngô Quyền, TP. Hải Phòng',
      currentResidence: 'Phường Ngô Quyền, TP. Hải Phòng',
      incidentLocation: 'Căn nhà đứng tên trên Sổ đỏ tại Phường Ngô Quyền, TP. Hải Phòng',
    },
    situation:
      'Khi dọn nhà chống bão, cô Ngọc làm thất lạc mất cuốn Sổ đỏ căn nhà đang ở (trên sổ cũ hồi xưa còn ghi nhầm năm sinh của cô từ 1972 thành 1973). Nay cô muốn làm thủ tục báo mất để xin cấp lại Sổ đỏ mới và cập nhật đúng thông tin CCCD thì làm việc với ngành nào?',
    primaryAgencies: ['BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi nhánh Văn phòng Đăng ký đất đai / Trung tâm Phục vụ hành chính công nơi có nhà đất',
      escalationPath: [
        'Nộp đơn khai báo mất Sổ đỏ và đề nghị cấp lại tại Bộ phận Một cửa / Chi nhánh VPĐKĐĐ nơi có đất',
        'UBND phường nơi có đất niêm yết công khai thông báo mất Giấy chứng nhận trong 15 ngày',
        'VPĐKĐĐ hủy giá trị phôi sổ cũ, cập nhật đúng số CCCD/năm sinh và cấp lại Sổ đỏ mới cho cô Ngọc',
      ],
      documents: [
        'Đơn đăng ký biến động đất đai (nội dung cấp lại GCN bị mất & cập nhật thông tin nhân thân)',
        'Bản sao Sổ đỏ cũ (nếu còn lưu ảnh chụp) để tra cứu số phát hành',
        'CCCD gắn chip / VNeID và giấy khai sinh chứng minh đúng năm sinh',
      ],
      explanation:
        'Mọi thủ tục liên quan đến cấp lại Sổ đỏ bị mất, đính chính sai sót thông tin trên Sổ đỏ hoặc cập nhật từ CMND 9 số sang CCCD 12 số đều do Văn phòng Đăng ký đất đai (ngành Nông nghiệp và Môi trường) giải quyết tại địa phương nơi có bất động sản.',
    },
    tags: ['mất sổ đỏ', 'đính chính sổ đỏ', 'VPĐKĐĐ', 'BNNMT'],
  },

  // ========================
  // NHÓM BXD (73 -> 81)
  // ========================
  {
    id: 73,
    code: 'HS-073',
    chapter: 3,
    title: 'Xin Giấy phép xây dựng nhà phố 3 tầng từ 01/07/2025',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Vũ Đức Huy',
      age: 36,
      job: 'Kỹ sư phần mềm',
      avatar: '🏠',
      hometown: 'Phường Thanh Khê, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Lô đất ở đô thị tại Phường Liên Chiểu, TP. Đà Nẵng',
    },
    situation:
      'Tích góp nhiều năm, vợ chồng anh Huy mua được lô đất 90m² có Sổ đỏ tại phường Liên Chiểu và đã thuê kiến trúc sư vẽ thiết kế căn nhà phố 3 tầng. Trước khi khởi công đào móng, anh Huy cần xin Giấy phép xây dựng nhà ở riêng lẻ thuộc ngành nào và nộp ở cấp nào từ 01/07/2025?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trung tâm Phục vụ hành chính công phường Liên Chiểu (UBND cấp xã nơi xây nhà)',
      escalationPath: [
        'Nộp hồ sơ đề nghị cấp Giấy phép xây dựng nhà ở riêng lẻ tại Trung tâm Phục vụ HCC phường nơi có lô đất (hoặc nộp online qua DVCQG)',
        'Bộ phận chuyên môn xây dựng cấp phường kiểm tra mật độ xây dựng, chiều cao tầng, khoảng lùi theo quy hoạch',
        'UBND phường cấp Giấy phép xây dựng trong thời hạn quy định (thường tối đa 15 ngày làm việc)',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy phép xây dựng nhà ở riêng lẻ',
        'Bản sao Giấy chứng nhận quyền sử dụng đất (Sổ đỏ)',
        '02 bộ bản vẽ thiết kế xây dựng (mặt bằng, mặt đứng, mặt cắt, móng, cấp thoát nước)',
        'Bản cam kết bảo đảm an toàn đối với công trình liền kề (nếu xây xen ghép sát vách nhà hàng xóm)',
      ],
      explanation:
        'Cấp Giấy phép xây dựng thuộc chuyên môn ngành Bộ Xây dựng. Theo mô hình chính quyền địa phương 2 cấp từ 01/07/2025 (bỏ cấp quận/huyện), thẩm quyền cấp GPXD nhà ở riêng lẻ và công trình cấp III–IV được giao thẳng về UBND xã/phường nơi xây dựng công trình.',
      lawNote2025:
        'Cập nhật lớn từ 01/07/2025 (NĐ 140/2025/NĐ-CP): UBND cấp xã/phường trực tiếp cấp Giấy phép xây dựng nhà ở riêng lẻ thay cho UBND quận/huyện trước đây!',
    },
    customWrongReactions: {
      BNNMT: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Địa chính cười xòa: "Bác có Sổ đỏ ngon lành rồi thì xong phần đất bên em rồi đó! Muốn dựng cột đổ mái nhà 3 tầng thì bác nộp hồ sơ xin Giấy phép xây dựng bên ngành Xây dựng (UBND phường) nhé!"',
        badgeTitle: 'Xin Xây Nhà Ở Quầy Đo Đất',
        punchlineTip: 'Sổ đỏ thuộc Bộ NN&MT, còn Giấy phép xây dựng thuộc Bộ Xây dựng (UBND cấp xã cấp cho nhà ở riêng lẻ).',
        effectType: 'paper-fly',
      },
      BTP: {
        npcMood: 'confused',
        dialogue:
          'Công chức Tư pháp nhìn cuộn bản vẽ dài ngoằng: "Anh Huy ơi, bản vẽ móng băng với sắt phi 16 này bên Tư pháp em đọc không hiểu đâu, xin phép xây nhà là của ngành Xây dựng ạ!"',
        badgeTitle: 'Công Chứng Bản Vẽ Móng Nhà',
        punchlineTip: 'Giấy phép xây dựng thuộc thẩm quyền ngành Xây dựng (UBND phường/xã cấp cho nhà ở riêng lẻ).',
        effectType: 'stamp-reject',
      },
      BCA: {
        npcMood: 'laughing',
        dialogue:
          'Chiến sĩ Công an phường gãi đầu: "Khi nào thợ xây đến ở lại công trình thì anh qua bên em đăng ký tạm trú cho mấy anh thợ nhé, còn giấy phép xây dựng nhà ở anh nộp UBND phường — mảng Xây dựng ạ!"',
        badgeTitle: 'Xin Công An Cho Đổ Móng',
        punchlineTip: 'Giấy phép xây dựng do UBND cấp xã/Sở Xây dựng (ngành Xây dựng) cấp.',
        effectType: 'whistle-shake',
      },
    },
    tags: ['giấy phép xây dựng', 'nhà ở riêng lẻ', 'UBND cấp xã', 'luật 2025', 'BXD'],
  },
  {
    id: 74,
    code: 'HS-074',
    chapter: 3,
    title: 'Xin giấy phép xây tòa nhà văn phòng 12 tầng',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Ông Đặng Minh Trí',
      age: 48,
      job: 'Giám đốc công ty thương mại',
      avatar: '🏢',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Ninh Kiều, TP. Cần Thơ',
      incidentLocation: 'Lô đất thương mại dịch vụ tại Phường Cái Răng, TP. Cần Thơ',
    },
    situation:
      'Công ty của ông Trí chuẩn bị đầu tư xây dựng tòa nhà văn phòng kết hợp khách sạn cao 12 tầng, có 2 tầng hầm (công trình cấp II) trên khu đất thương mại dịch vụ. Khác với nhà ở riêng lẻ làm ở phường, hồ sơ xin Giấy phép xây dựng công trình lớn này nộp tại cơ quan nào?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Xây dựng TP. Cần Thơ (qua Trung tâm Phục vụ hành chính công thành phố)',
      escalationPath: [
        'Hoàn thiện thẩm định thiết kế cơ sở, thẩm duyệt PCCC và đánh giá tác động môi trường (nếu thuộc diện)',
        'Nộp hồ sơ xin Giấy phép xây dựng công trình cấp I, cấp II tại Sở Xây dựng tỉnh/TP nơi đặt công trình',
        'Nhận Giấy phép xây dựng và thông báo ngày khởi công tới UBND phường địa bàn',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy phép xây dựng công trình',
        'Giấy tờ chứng minh quyền sử dụng đất dự án',
        'Văn bản thẩm duyệt thiết kế về PCCC và kết quả thẩm định thiết kế triển khai sau thiết kế cơ sở',
        'Bộ bản vẽ thiết kế xây dựng kèm chứng chỉ năng lực của đơn vị thiết kế',
      ],
      explanation:
        'Dù nhà ở riêng lẻ và công trình cấp III–IV đã phân cấp về UBND xã/phường, nhưng các công trình quy mô lớn (cấp đặc biệt, cấp I, cấp II như tòa nhà cao tầng có nhiều tầng hầm) vẫn do Sở Xây dựng tỉnh/thành phố (thuộc hệ thống Bộ Xây dựng) trực tiếp thẩm định và cấp phép.',
      lawNote2025:
        'Phân cấp rõ theo NĐ 140/2025/NĐ-CP: Nhà ở riêng lẻ/công trình cấp III–IV tại UBND xã/phường; công trình lớn cấp I–II tại Sở Xây dựng.',
    },
    tags: ['GPXD công trình lớn', 'Sở Xây dựng', 'phân cấp 2025', 'BXD'],
  },
  {
    id: 75,
    code: 'HS-075',
    chapter: 3,
    title: 'Tra cứu quy hoạch treo trước khi mua đất tại TP.HCM',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Hồng Nhung',
      age: 32,
      job: 'Trưởng nhóm marketing',
      avatar: '🗺️',
      hometown: 'Phường Nha Trang, tỉnh Khánh Hòa',
      currentResidence: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
      incidentLocation: 'Lô đất dự định mua tại Phường Long Trường, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Nhung thấy một lô đất giá rẻ bất ngờ tại TP. Hồ Chí Minh nhưng hàng xóm rỉ tai khu đó có thể dính "quy hoạch treo" đất công viên cây xanh không xây nhà được. Chị muốn xin văn bản cung cấp thông tin quy hoạch kiến trúc chính thức để yên tâm xuống tiền thì liên hệ ngành nào (và lưu ý đặc thù riêng ở Hà Nội, TP.HCM)?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Quy hoạch - Kiến trúc TP. Hồ Chí Minh (cơ quan chuyên môn ngành Xây dựng đặc thù tại HN & TP.HCM) hoặc UBND phường',
      escalationPath: [
        'Tra cứu sơ bộ trên cổng thông tin quy hoạch trực tuyến của thành phố hoặc hỏi tại UBND phường nơi có đất',
        'Nộp hồ sơ đề nghị cung cấp thông tin quy hoạch chính thức tại Sở Quy hoạch - Kiến trúc (tại Hà Nội & TP.HCM) hoặc Sở Xây dựng (tại 32 tỉnh/TP còn lại)',
        'Nhận văn bản xác nhận chức năng sử dụng đất theo đồ án quy hoạch phân khu hiện hành trước khi đặt cọc',
      ],
      documents: [
        'Đơn đề nghị cung cấp thông tin quy hoạch',
        'Bản sao Sổ đỏ kèm bản đồ vị trí/tọa độ VN-2000 của thửa đất',
        'CCCD của người đề nghị',
      ],
      explanation:
        'Quy hoạch đô thị và nông thôn, kiến trúc công trình thuộc lĩnh vực quản lý của Bộ Xây dựng. Tại phần lớn các tỉnh/TP, người dân liên hệ Sở Xây dựng; riêng Hà Nội và TP. Hồ Chí Minh có cơ quan chuyên môn đặc thù là Sở Quy hoạch - Kiến trúc!',
      lawNote2025:
        'Lưu ý cực hay theo NĐ 150/2025/NĐ-CP: Chỉ có TP. Hà Nội và TP. Hồ Chí Minh được tổ chức Sở Quy hoạch - Kiến trúc riêng; 32 tỉnh/TP còn lại tích hợp chức năng quy hoạch vào Sở Xây dựng.',
    },
    customWrongReactions: {
      BNNMT: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Địa chính chỉ sang bản đồ đô thị: "Bên em tra hiện trạng Sổ đỏ với quy hoạch sử dụng đất nông lâm, còn quy hoạch xây dựng phân khu, chỉ giới đường đỏ, tầng cao kiến trúc ở TP.HCM phải hỏi Sở Quy hoạch - Kiến trúc thuộc ngành Xây dựng nhé!"',
        badgeTitle: 'Nhầm Bản Đồ Ruộng Với Quy Hoạch Phố',
        punchlineTip: 'Quy hoạch xây dựng đô thị thuộc Bộ Xây dựng (Hà Nội & TP.HCM có Sở Quy hoạch - Kiến trúc riêng).',
        effectType: 'paper-fly',
      },
      BTC: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Tài chính xua tay: "Giá đất rẻ hay đắt thị trường quyết, chứ check xem đất có dính quy hoạch công viên treo không thì bên em chịu — chị hỏi Sở Quy hoạch - Kiến trúc / Sở Xây dựng nha!"',
        badgeTitle: 'Định Giá Đất Treo',
        punchlineTip: 'Thông tin quy hoạch đô thị do Sở Quy hoạch - Kiến trúc (HN/TP.HCM) hoặc Sở Xây dựng cung cấp.',
        effectType: 'sweat-drop',
      },
    },
    tags: ['quy hoạch treo', 'Sở Quy hoạch Kiến trúc', 'NĐ 150/2025', 'BXD'],
  },
  {
    id: 76,
    code: 'HS-076',
    chapter: 3,
    title: 'Chủ đầu tư chung cư "ôm" 12 tỷ quỹ bảo trì 2%',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Ông Trương Quang Vinh',
      age: 63,
      job: 'Trưởng Ban quản trị chung cư',
      avatar: '🏬',
      hometown: 'Phường Cầu Giấy, TP. Hà Nội',
      currentResidence: 'Phường Hoàng Mai, TP. Hà Nội',
      incidentLocation: 'Chung cư thương mại tại Phường Hoàng Mai, TP. Hà Nội',
    },
    situation:
      'Chung cư nơi ông Vinh ở đã thành lập Ban quản trị hợp pháp gần 3 năm, thang máy bắt đầu hỏng vặt liên tục nhưng chủ đầu tư vẫn cố tình chây ì "ôm" hơn 12 tỷ đồng kinh phí bảo trì 2% không chịu bàn giao. Ban quản trị phải gửi văn bản yêu cầu thanh tra và cưỡng chế bàn giao tới cơ quan thuộc ngành nào?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Xây dựng TP. Hà Nội & UBND phường Hoàng Mai',
      escalationPath: [
        'Ban quản trị gửi văn bản chính thức yêu cầu chủ đầu tư quyết toán và bàn giao quỹ bảo trì 2% (có biên bản làm việc)',
        'Gửi đơn đề nghị xử lý tới UBND phường và Sở Xây dựng kiểm tra, tham mưu UBND TP ban hành quyết định cưỡng chế trích tài khoản chủ đầu tư',
        'Ngân hàng phong tỏa, chuyển tiền quỹ bảo trì về tài khoản đồng chủ sở hữu của Ban quản trị theo quyết định cưỡng chế',
      ],
      documents: [
        'Quyết định công nhận Ban quản trị nhà chung cư',
        'Văn bản yêu cầu bàn giao kinh phí bảo trì đã gửi chủ đầu tư và biên bản đối chiếu (nếu có)',
        'Danh sách căn hộ đã bàn giao và hợp đồng mua bán thể hiện khoản thu 2% phí bảo trì',
      ],
      explanation:
        'Quản lý vận hành nhà chung cư và cưỡng chế chủ đầu tư bàn giao quỹ bảo trì 2% thuộc thẩm quyền quản lý nhà nước về nhà ở của Bộ Xây dựng (Sở Xây dựng địa phương tham mưu UBND tỉnh/TP thực hiện cưỡng chế theo Luật Nhà ở 2023).',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Tài chính lắc đầu: "Thấy chữ Quỹ 12 tỷ là bác tìm sang đây liền phải không? Đây là quỹ bảo trì nhà chung cư theo Luật Nhà ở, Sở Xây dựng mới là nơi kiểm tra và cưỡng chế chủ đầu tư bàn giao bác Vinh ơi!"',
        badgeTitle: 'Thấy Chữ Quỹ Là Sang Tài Chính',
        punchlineTip: 'Tranh chấp & cưỡng chế quỹ bảo trì 2% chung cư thuộc Sở Xây dựng (Bộ Xây dựng).',
        effectType: 'stamp-reject',
      },
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an ghi chú: "Nếu chủ đầu tư có dấu hiệu chiếm đoạt bỏ trốn thì bên em điều tra hình sự, còn cưỡng chế bàn giao quỹ bảo trì chung cư đúng trình tự trước tiên phải qua Sở Xây dựng và UBND thành phố bác nhé!"',
        badgeTitle: 'Gọi Hình Sự Đòi Quỹ Bảo Trì',
        punchlineTip: 'Thủ tục cưỡng chế bàn giao quỹ bảo trì 2% do Sở Xây dựng chủ trì tham mưu.',
        effectType: 'siren-flash',
      },
      TAND: {
        npcMood: 'confused',
        dialogue:
          'Thư ký Tòa án giải thích: "Kiện dân sự cũng được nhưng mất thời gian lắm bác ơi! Luật Nhà ở đã cho phép UBND/Sở Xây dựng ra quyết định cưỡng chế hành chính phong tỏa tài khoản chủ đầu tư giao lại quỹ bảo trì 2% nhanh hơn nhiều!"',
        badgeTitle: 'Đi Đường Vòng Ra Tòa',
        punchlineTip: 'Quỹ bảo trì 2% có cơ chế cưỡng chế hành chính qua Sở Xây dựng theo Luật Nhà ở.',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['quỹ bảo trì 2%', 'chung cư', 'chủ đầu tư', 'Sở Xây dựng'],
  },
  {
    id: 77,
    code: 'HS-077',
    chapter: 3,
    title: 'Dự án chung cư chưa xong móng đã thu tiền cọc trái phép',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Phạm Tuấn Anh',
      age: 31,
      job: 'Nhân viên kinh doanh',
      avatar: '🏗️',
      hometown: 'Phường Biên Hòa, tỉnh Đồng Nai',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
      incidentLocation: 'Dự án chung cư đang quây tôn tại Phường Thuận An, TP. Hồ Chí Minh',
    },
    situation:
      'Một sàn môi giới rầm rộ mở bán căn hộ dự án mới, ép khách ký "thỏa thuận giữ chỗ" đóng ngay 30% giá trị căn hộ dù công trường mới chỉ quây tôn, chưa thi công xong phần móng và không đưa ra được văn bản thông báo đủ điều kiện bán nhà ở hình thành trong tương lai. Anh Tuấn Anh muốn kiểm tra pháp lý và phản ánh hành vi huy động vốn trái phép của chủ đầu tư tới ngành nào?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Xây dựng TP. Hồ Chí Minh (Phòng Quản lý nhà và thị trường bất động sản)',
      escalationPath: [
        'Tra cứu danh sách dự án đủ điều kiện bán nhà ở hình thành trong tương lai trên website Sở Xây dựng nơi có dự án',
        'Gửi đơn phản ánh kèm phiếu thu, thỏa thuận đặt cọc/giữ chỗ để Sở Xây dựng thanh tra điều kiện kinh doanh bất động sản',
        'Xử phạt vi phạm huy động vốn trái phép và cảnh báo công khai trên cổng thông tin địa phương',
      ],
      documents: [
        'Đơn phản ánh hành vi mở bán nhà ở hình thành trong tương lai chưa đủ điều kiện',
        'Tờ rơi quảng cáo, phiếu thu tiền, bản sao hợp đồng đặt cọc/thỏa thuận giữ chỗ',
        'Ảnh hiện trường công trình chưa hoàn thiện phần móng',
      ],
      explanation:
        'Cấp văn bản thông báo dự án đủ điều kiện bán nhà ở hình thành trong tương lai, kiểm tra và xử phạt chủ đầu tư huy động vốn trái phép thuộc quản lý thị trường bất động sản của Bộ Xây dựng (Sở Xây dựng tỉnh/TP nơi có dự án).',
    },
    tags: ['bất động sản', 'huy động vốn trái phép', 'nhà hình thành trong tương lai', 'BXD'],
  },
  {
    id: 78,
    code: 'HS-078',
    chapter: 3,
    title: 'Chiếm dụng nhà sinh hoạt cộng đồng và hành lang chung cư',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đinh Thị Lan',
      age: 38,
      job: 'Giáo viên tiểu học',
      avatar: '🏢',
      hometown: 'Phường Hồng Bàng, TP. Hải Phòng',
      currentResidence: 'Phường Lê Chân, TP. Hải Phòng',
      incidentLocation: 'Tòa nhà chung cư tại Phường Lê Chân, TP. Hải Phòng',
    },
    situation:
      'Tại tòa chung cư chị Lan sinh sống, đơn vị quản lý cũ tự ý ngăn vách kính chiếm nửa phòng sinh hoạt cộng đồng làm văn phòng cho thuê, còn một hộ cuối hành lang thì dựng tủ giày, rào lưới sắt chiếm luôn lối đi chung. Cư dân cần báo cơ quan thuộc ngành nào xử phạt và buộc tháo dỡ trả lại phần sở hữu chung?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND phường Lê Chân & Sở Xây dựng TP. Hải Phòng',
      escalationPath: [
        'Ban quản trị/cư dân lập biên bản nhắc nhở và gửi đơn phản ánh lên UBND phường nơi có chung cư',
        'UBND phường và Thanh tra Xây dựng kiểm tra bản vẽ hoàn công phân định phần sở hữu chung — riêng',
        'Xử phạt vi phạm quy định về quản lý sử dụng nhà chung cư, buộc tháo dỡ khôi phục nguyên trạng',
      ],
      documents: [
        'Đơn phản ánh của Ban quản trị hoặc tập thể cư dân chung cư',
        'Bản vẽ mặt bằng tầng/hồ sơ hoàn công thể hiện diện tích sinh hoạt cộng đồng và hành lang chung',
        'Hình ảnh chụp hiện trạng vách ngăn, rào sắt lấn chiếm',
      ],
      explanation:
        'Hành vi lấn chiếm không gian chung, sử dụng sai mục đích nhà sinh hoạt cộng đồng trong chung cư vi phạm Luật Nhà ở và Nghị định xử phạt lĩnh vực xây dựng — thuộc thẩm quyền kiểm tra, xử lý của UBND phường và Sở Xây dựng (Bộ Xây dựng).',
    },
    tags: ['sở hữu chung chung cư', 'nhà sinh hoạt cộng đồng', 'lấn hành lang', 'BXD'],
  },
  {
    id: 79,
    code: 'HS-079',
    chapter: 3,
    title: 'Công nhân làm hồ sơ đăng ký mua Nhà ở xã hội',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Văn Cường',
      age: 29,
      job: 'Công nhân lắp ráp điện tử',
      avatar: '👷‍♂️',
      hometown: 'Xã Nga Sơn, tỉnh Thanh Hóa',
      currentResidence: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      incidentLocation: 'Dự án Nhà ở xã hội tại Phường Kinh Bắc, tỉnh Bắc Ninh',
    },
    situation:
      'Vợ chồng anh Cường đi làm công nhân xa quê suốt 6 năm, thu nhập thuộc diện không phải đóng thuế TNCN và chưa có nhà đất tại Bắc Ninh. Nghe tin tỉnh chuẩn bị mở bán đợt mới một dự án Nhà ở xã hội, anh muốn biết cơ quan nhà nước nào công bố dự án và thẩm định danh sách đối tượng đủ điều kiện mua Nhà ở xã hội?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Xây dựng tỉnh Bắc Ninh (công bố dự án & thẩm định danh sách từ chủ đầu tư nộp lên)',
      escalationPath: [
        'Theo dõi thông báo mở bán công khai, giá bán trần trên Cổng thông tin của Sở Xây dựng nơi có dự án',
        'Chuẩn bị hồ sơ chứng minh đối tượng, thu nhập và tình trạng chưa có nhà ở nộp trực tiếp cho chủ đầu tư dự án',
        'Chủ đầu tư gửi danh sách về Sở Xây dựng thẩm tra, tránh trùng lặp đối tượng rồi tổ chức bốc thăm công khai',
      ],
      documents: [
        'Đơn đăng ký mua nhà ở xã hội theo mẫu quy định',
        'Giấy xác nhận về điều kiện nhà ở (do Văn phòng Đăng ký đất đai nơi có dự án xác nhận)',
        'Giấy xác nhận điều kiện thu nhập (do cơ quan/công ty nơi làm việc xác nhận)',
        'CCCD / VNeID của hai vợ chồng và giấy đăng ký kết hôn',
      ],
      explanation:
        'Chính sách phát triển, công bố giá bán và thẩm định danh sách người đủ điều kiện mua/thuê mua Nhà ở xã hội do Sở Xây dựng tỉnh/TP (hệ thống Bộ Xây dựng) trực tiếp quản lý theo Luật Nhà ở 2023.',
    },
    tags: ['nhà ở xã hội', 'công nhân', 'Sở Xây dựng', 'BXD'],
  },
  {
    id: 80,
    code: 'HS-080',
    chapter: 3,
    title: 'Hàng xóm xây vượt phép 2 tầng làm nứt tường nhà bên',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Lâm Văn Thiện',
      age: 57,
      job: 'Cán bộ ngân hàng nghỉ hưu',
      avatar: '🧱',
      hometown: 'Phường Đống Đa, TP. Hà Nội',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
      incidentLocation: 'Ngõ nhỏ tại Phường Đống Đa, TP. Hà Nội',
    },
    situation:
      'Nhà hàng xóm sát vách nhà chú Thiện chỉ được cấp phép xây 4 tầng nhưng vẫn ngang nhiên đổ thêm 2 tầng lửng và chuồng cọp kín mít, lại không che chắn làm gạch vữa rơi vỡ mái tôn và nứt toác cả mảng tường phòng khách nhà chú. Chú cần báo ngay cơ quan nào để đình chỉ thi công công trình xây sai phép?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND phường Đống Đa (cán bộ trật tự xây dựng đô thị) & Sở Xây dựng TP. Hà Nội',
      escalationPath: [
        'Nộp đơn tố giác khẩn cấp kèm ảnh chụp vết nứt và công trình đang xây vượt tầng tại UBND phường',
        'UBND phường lập biên bản vi phạm trật tự xây dựng, yêu cầu dừng thi công ngay lập tức và thỏa thuận khắc phục vết nứt',
        'Ban hành quyết định xử phạt hành chính, buộc tự tháo dỡ hoặc cưỡng chế phần xây sai giấy phép',
      ],
      documents: [
        'Đơn phản ánh công trình xây dựng sai phép gây ảnh hưởng công trình liền kề',
        'Ảnh/video chụp rõ số tầng đang xây vượt phép và hiện trạng tường nứt, mái tôn vỡ nhà mình',
      ],
      explanation:
        'Kiểm tra trật tự xây dựng, lập biên bản đình chỉ thi công và cưỡng chế phần công trình xây dựng sai phép thuộc chức năng quản lý ngành Bộ Xây dựng (triển khai trực tiếp tại UBND phường/xã và Sở Xây dựng).',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an phường lắc đầu: "Nếu hai nhà xô xát đánh nhau thì anh gọi 113 bên em có mặt ngay, còn kiểm tra xây vượt tầng sai giấy phép xây dựng thì anh nộp đơn ra UBND phường — tổ trật tự xây dựng (ngành Xây dựng) nhé!"',
        badgeTitle: 'Gọi 113 Đi Đo Chiều Cao Tầng',
        punchlineTip: 'Xử lý công trình xây sai phép, vượt tầng là thẩm quyền UBND phường/xã và Sở Xây dựng.',
        effectType: 'whistle-shake',
      },
      TAND: {
        npcMood: 'sweat',
        dialogue:
          'Thư ký Tòa án khuyên: "Chú kiện đòi bồi thường vết nứt thì ra Tòa sau, chứ giờ thợ đang đổ bê tông ầm ầm ngoài kia mà chờ mở phiên tòa là họ xây xong luôn rồi! Báo UBND phường & ngành Xây dựng đình chỉ thi công ngay đi chú!"',
        badgeTitle: 'Chờ Ra Tòa Thì Xây Xong Tầng 6',
        punchlineTip: 'Đình chỉ thi công xây sai phép phải báo UBND phường/Sở Xây dựng trước.',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['xây sai phép', 'trật tự xây dựng', 'nứt tường', 'BXD'],
  },
  {
    id: 81,
    code: 'HS-081',
    chapter: 3,
    title: 'Cải tạo nhà cấp 4 nâng thêm gác đúc bê tông mặt phố',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Ngô Thị Hạnh',
      age: 43,
      job: 'Chủ tiệm làm tóc',
      avatar: '✂️',
      hometown: 'Phường Phú Xuân, TP. Huế',
      currentResidence: 'Phường Phú Xuân, TP. Huế',
      incidentLocation: 'Nhà phố mặt đường tại Phường Phú Xuân, TP. Huế',
    },
    situation:
      'Chị Hạnh định cải tạo lại căn nhà cấp 4 mặt tiền: đập tường ngăn, cấy thêm cột chịu lực, đổ thêm một tầng gác bê tông cốt thép và thay đổi toàn bộ mặt đứng giáp đường phố. Thợ thầu bảo "sửa nhà cũ không cần xin phép đâu", nhưng chị cẩn thận hỏi lại cơ quan nào phụ trách cấp phép cải tạo công trình này?',
    primaryAgencies: ['BXD'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trung tâm Phục vụ hành chính công phường Phú Xuân (UBND cấp xã nơi có nhà)',
      escalationPath: [
        'Chuẩn bị bản vẽ hiện trạng và bản vẽ phương án cải tạo, gia cố móng cột chịu lực',
        'Nộp hồ sơ xin Giấy phép xây dựng sửa chữa, cải tạo tại UBND phường nơi có nhà',
        'Nhận giấy phép cải tạo rồi mới tiến hành đập phá và đổ sàn bê tông để tránh bị phạt xây không phép',
      ],
      documents: [
        'Đơn đề nghị cấp giấy phép sửa chữa, cải tạo công trình/nhà ở riêng lẻ',
        'Bản sao Sổ hồng nhà đất hiện hữu',
        'Bản vẽ hiện trạng và bản vẽ thiết kế sửa chữa có ảnh chụp hiện trạng các mặt',
      ],
      explanation:
        'Chỉ sửa chữa nhỏ bên trong (sơn tường, lát gạch, chống thấm) không làm thay đổi kết cấu chịu lực và mặt ngoài giáp đường mới được miễn GPXD. Việc cấy cột, đổ thêm gác đúc làm thay đổi kết cấu và mặt tiền BẮT BUỘC phải xin Giấy phép sửa chữa, cải tạo thuộc ngành Xây dựng (do UBND cấp xã cấp từ 01/07/2025)!',
      lawNote2025:
        'Theo NĐ 140/2025/NĐ-CP từ 01/07/2025, Giấy phép sửa chữa, cải tạo nhà ở riêng lẻ do UBND xã/phường trực tiếp tiếp nhận và cấp phép.',
    },
    tags: ['cải tạo nhà', 'thay đổi kết cấu', 'GPXD sửa chữa', 'BXD'],
  },

  // ========================
  // NHÓM TAND (82 -> 84)
  // ========================
  {
    id: 82,
    code: 'HS-082',
    chapter: 3,
    title: 'Tranh chấp ranh đất có Sổ đỏ sau khi xã hòa giải bất thành',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bác Trần Đình Khải',
      age: 64,
      job: 'Hưu trí',
      avatar: '🧭',
      hometown: 'Xã Phú Xuyên, TP. Hà Nội',
      currentResidence: 'Xã Phú Xuyên, TP. Hà Nội',
      incidentLocation: 'Hai thửa đất liền kề tại Xã Phú Xuyên, TP. Hà Nội',
    },
    situation:
      'Nhà bác Khải và hàng xóm đều đã được cấp Sổ đỏ từ lâu, nhưng khi hàng xóm phá hàng rào dâm bụt xây tường gạch lại cố tình dịch mốc sang đất vườn nhà bác gần 2 mét. UBND xã đã mời hai nhà lên hòa giải 2 lần nhưng hàng xóm vẫn kiên quyết không trả đất. Cầm biên bản hòa giải không thành trong tay, bác Khải phải gửi đơn khởi kiện tới cơ quan nào?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tòa án nhân dân khu vực nơi có thửa đất tranh chấp',
      escalationPath: [
        'Hoàn tất thủ tục hòa giải tranh chấp đất đai bắt buộc tại UBND cấp xã (đã có Biên bản hòa giải không thành)',
        'Nộp đơn khởi kiện đòi lại phần đất bị lấn chiếm tại Tòa án nhân dân khu vực nơi có bất động sản',
        'Tòa án trưng cầu đo đạc thẩm định tại chỗ, xét xử và ra Bản án phân định ranh giới có hiệu lực thi hành',
      ],
      documents: [
        'Đơn khởi kiện tranh chấp quyền sử dụng đất (ranh giới đất)',
        'Biên bản hòa giải không thành do UBND xã lập',
        'Bản sao Sổ đỏ của gia đình và sơ đồ vị trí phần đất tranh chấp',
        'CCCD và các tài liệu chứng minh quá trình sử dụng đất ổn định',
      ],
      explanation:
        'Đây là "bẫy" kinh điển: Khi đất ĐÃ CÓ SỔ ĐỎ mà xảy ra tranh chấp ranh giới, sau khi UBND xã hòa giải bất thành thì cơ quan hành chính (Sở NN&MT hay UBND) KHÔNG có thẩm quyền phán xử — bắt buộc phải khởi kiện tại Tòa án nhân dân khu vực nơi có đất!',
      lawNote2025:
        'Từ 01/07/2025, hệ thống 355 Tòa án nhân dân khu vực thay thế TAND cấp huyện thụ lý sơ thẩm các vụ án tranh chấp đất đai dân sự.',
    },
    customWrongReactions: {
      BNNMT: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Sở Nông nghiệp & Môi trường xua tay: "Cả hai nhà đều đã có Sổ đỏ mà UBND xã hòa giải bất thành rồi thì bên hành chính tụi em không được quyền xử thắng thua đâu bác Khải ơi! Bác mang biên bản hòa giải ra Tòa án nhân dân khu vực kiện nhé!"',
        badgeTitle: 'Bắt Sở Đất Làm Quan Tòa',
        punchlineTip: 'Tranh chấp đất ĐÃ CÓ SỔ ĐỎ sau khi xã hòa giải bất thành thuộc thẩm quyền Tòa án nhân dân khu vực.',
        effectType: 'stamp-reject',
      },
      BXD: {
        npcMood: 'confused',
        dialogue:
          'Kỹ sư Xây dựng lắc đầu: "Tranh chấp ranh giới Sổ đỏ ai đúng ai sai thì phải Tòa án phán quyết bác ạ, bên em chỉ coi tường có xây đúng phép hay không chứ không chia lại ranh đất được!"',
        badgeTitle: 'Đo Ranh Bằng Thước Thợ Hồ',
        punchlineTip: 'Phân xử tranh chấp ranh giới đất đã có Sổ đỏ thuộc Tòa án nhân dân.',
        effectType: 'paper-fly',
      },
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an khuyên: "Chuyện hàng rào lấn nhau 2 mét là tranh chấp dân sự về đất đai, không phải án hình sự bác ơi! Bác giữ bình tĩnh đừng cự cãi rồi nộp đơn ra Tòa án nhân dân khu vực phân xử cho chuẩn luật!"',
        badgeTitle: 'Báo Công An Cắm Mốc Vườn',
        punchlineTip: 'Tranh chấp ranh đất dân sự khởi kiện tại Tòa án nhân dân khu vực.',
        effectType: 'whistle-shake',
      },
    },
    tags: ['tranh chấp ranh đất', 'hòa giải bất thành', 'TAND khu vực', 'luật 2025'],
  },
  {
    id: 83,
    code: 'HS-083',
    chapter: 3,
    title: 'Anh em bất hòa chuyện chia thừa kế căn nhà không di chúc',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Thanh Thúy',
      age: 45,
      job: 'Kế toán kho',
      avatar: '⚖️',
      hometown: 'Phường Quy Nhơn, tỉnh Gia Lai',
      currentResidence: 'Phường Quy Nhơn, tỉnh Gia Lai',
      incidentLocation: 'Căn nhà bố mẹ để lại tại Phường Quy Nhơn, tỉnh Gia Lai',
    },
    situation:
      'Bố mẹ chị Thúy qua đời đột ngột không để lại di chúc, tài sản gồm một căn nhà mặt phố đứng tên hai cụ. Anh trai cả sống trong nhà tuyên bố "con trai trưởng hưởng hết", nhất quyết không ký văn bản thỏa thuận phân chia di sản cho hai cô em gái. Chị Thúy cần gửi đơn yêu cầu cơ quan nào chia thừa kế theo pháp luật?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tòa án nhân dân khu vực nơi có căn nhà di sản thừa kế',
      escalationPath: [
        'Thu thập giấy tờ chứng minh quan hệ huyết thống, giấy chứng tử của bố mẹ và thông tin nhà đất di sản',
        'Nộp đơn khởi kiện yêu cầu chia di sản thừa kế theo pháp luật tại Tòa án nhân dân khu vực',
        'Tòa án hòa giải; nếu không thỏa thuận được sẽ định giá tài sản và xét xử chia đều cho hàng thừa kế thứ nhất',
      ],
      documents: [
        'Đơn khởi kiện chia di sản thừa kế',
        'Giấy chứng tử của cha mẹ và Giấy khai sinh của các anh chị em chứng minh hàng thừa kế',
        'Bản sao Sổ hồng căn nhà hoặc giấy tờ chứng minh quyền sở hữu của cha mẹ',
        'CCCD và thông tin nơi cư trú của các đồng thừa kế',
      ],
      explanation:
        'Khi các đồng thừa kế đồng thuận thì chỉ cần ra Văn phòng Công chứng (ngành Tư pháp) lập văn bản phân chia di sản. Nhưng một khi đã có tranh chấp, bất đồng ý kiến thì duy nhất Tòa án nhân dân mới có thẩm quyền xét xử chia thừa kế!',
      lawNote2025:
        'Từ 01/07/2025, đơn khởi kiện chia thừa kế sơ thẩm nộp tại Tòa án nhân dân khu vực (355 TAND khu vực trên cả nước).',
    },
    customWrongReactions: {
      BTP: {
        npcMood: 'awkward',
        dialogue:
          'Công chứng viên lắc đầu: "Văn phòng công chứng chỉ làm văn bản thỏa thuận chia thừa kế khi cả ba anh em cùng vui vẻ ký tên thôi chị Thúy ơi! Anh cả đã không chịu ký thì chị phải nộp đơn ra Tòa án nhân dân khu vực xử nhé!"',
        badgeTitle: 'Ép Công Chứng Chia Tài Sản',
        punchlineTip: 'Đồng thuận mới đi Công chứng (BTP); đã tranh chấp thừa kế bắt buộc ra Tòa án (TAND).',
        effectType: 'stamp-reject',
      },
      BNNMT: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Đăng ký đất đai nhún vai: "Chừng nào có Bản án chia thừa kế của Tòa án hoặc văn bản công chứng đủ chữ ký mọi người thì bên em mới sang tên Sổ đỏ được, chứ tụi em không đứng ra phân chia giúp gia đình được đâu ạ!"',
        badgeTitle: 'Nhờ Địa Chính Xử Án Gia Đình',
        punchlineTip: 'Tranh chấp chia thừa kế nhà đất thuộc thẩm quyền Tòa án nhân dân.',
        effectType: 'paper-fly',
      },
    },
    tags: ['chia thừa kế', 'nhà đất không di chúc', 'TAND khu vực', 'dân sự'],
  },
  {
    id: 84,
    code: 'HS-084',
    chapter: 3,
    title: 'Đòi hủy hợp đồng đặt cọc 300 triệu khi chủ đất lật kèo',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Hồ Minh Quân',
      age: 37,
      job: 'Chủ xưởng in ấn',
      avatar: '📝',
      hometown: 'Phường Tân An, tỉnh Tây Ninh',
      currentResidence: 'Phường Tân An, tỉnh Tây Ninh',
      incidentLocation: 'Lô đất và nơi cư trú của bên bán tại Phường Tân An, tỉnh Tây Ninh',
    },
    situation:
      'Anh Quân ký hợp đồng đặt cọc 300 triệu đồng (có ghi rõ nếu bên bán đổi ý phải trả cọc và đền gấp đôi) để mua lô đất nền. Đến sát ngày ra công chứng, thấy đất lên giá, chủ đất ngang nhiên quay xe bán cho người khác và viện cớ khất lần không chịu trả lại tiền cọc lẫn tiền phạt cọc. Anh Quân phải kiện đòi tiền ở đâu?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tòa án nhân dân khu vực nơi bị đơn (chủ đất) cư trú hoặc nơi thực hiện hợp đồng',
      escalationPath: [
        'Gửi thông báo yêu cầu thực hiện nghĩa vụ trả cọc & phạt cọc lần cuối (lưu bằng chứng tin nhắn/chuyển phát)',
        'Nộp đơn khởi kiện tranh chấp hợp đồng đặt cọc tại Tòa án nhân dân khu vực',
        'Khi Bản án có hiệu lực mà chủ đất vẫn chây ì không trả, yêu cầu Phòng Thi hành án dân sự khu vực cưỡng chế',
      ],
      documents: [
        'Đơn khởi kiện tranh chấp hợp đồng đặt cọc',
        'Bản gốc Hợp đồng đặt cọc mua bán nhà đất',
        'Sao kê ngân hàng chuyển khoản 300 triệu đồng tiền cọc và tin nhắn xác nhận bên bán từ chối bán',
        'CCCD của người khởi kiện và địa chỉ cư trú rõ ràng của bị đơn',
      ],
      explanation:
        'Tranh chấp hợp đồng đặt cọc, yêu cầu tuyên hủy hợp đồng và buộc trả lại tiền cọc kèm phạt cọc là quan hệ dân sự thuần túy (khi bên bán vẫn cư trú rõ ràng, không gian dối chiếm đoạt bỏ trốn). Thẩm quyền giải quyết duy nhất là Tòa án nhân dân khu vực.',
      lawNote2025:
        'TAND khu vực (mô hình 355 tòa từ 01/07/2025) thụ lý sơ thẩm các tranh chấp hợp đồng dân sự về đặt cọc mua bán bất động sản.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công an giải thích: "Chủ đất có nhà cửa rõ ràng, có đất thật nhưng thấy đất sốt rồi lật kèo không chịu đền cọc thì đây là tranh chấp hợp đồng dân sự anh Quân ơi! Công an không hình sự hóa quan hệ dân sự — anh nộp đơn ra Tòa án nhân dân khu vực đòi cọc + phạt cọc nhé!"',
        badgeTitle: 'Hình Sự Hóa Tiền Đặt Cọc',
        punchlineTip: 'Lật kèo hợp đồng đặt cọc dân sự (không có dấu hiệu lừa đảo bỏ trốn) phải khởi kiện ra Tòa án.',
        effectType: 'whistle-shake',
      },
      BTP: {
        npcMood: 'awkward',
        dialogue:
          'Công chứng viên lắc đầu: "Hủy hợp đồng tại Phòng Công chứng chỉ làm được khi CẢ HAI BÊN cùng vui vẻ ngồi ký thôi anh ơi! Bên kia đã lật kèo rồi thì anh mang giấy cọc ra Tòa án tuyên hủy và buộc đền tiền nhé!"',
        badgeTitle: 'Hủy Cọc Đơn Phương Ở Phòng Công Chứng',
        punchlineTip: 'Muốn đơn phương hủy hợp đồng cọc và buộc phạt cọc phải khởi kiện Tòa án nhân dân.',
        effectType: 'stamp-reject',
      },
      BNNMT: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Địa chính xua tay: "Chuyện mua bán trả cọc 300 triệu giữa hai bên là giao dịch dân sự, bên em chỉ quản lý Sổ đỏ chứ không đòi tiền cọc giúp anh được đâu — sang Tòa án khu vực nha anh!"',
        badgeTitle: 'Nhờ Địa Chính Đòi Tiền Cọc',
        punchlineTip: 'Tranh chấp hợp đồng đặt cọc nhà đất giải quyết tại Tòa án nhân dân.',
        effectType: 'paper-fly',
      },
    },
    tags: ['hợp đồng đặt cọc', 'phạt cọc', 'lật kèo đất', 'TAND'],
  },

  // ========================
  // NHÓM MULTI LIÊN NGÀNH (85 -> 90)
  // ========================
  {
    id: 85,
    code: 'HS-085',
    chapter: 3,
    title: 'Hàng xóm xây kho không phép lại đổ móng lấn ranh đất',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Nguyễn Thành Đạt',
      age: 50,
      job: 'Chủ vựa vật liệu xây dựng',
      avatar: '🚧',
      hometown: 'Xã Đông Anh, TP. Hà Nội',
      currentResidence: 'Xã Đông Anh, TP. Hà Nội',
      incidentLocation: 'Hai thửa đất giáp ranh tại Xã Đông Anh, TP. Hà Nội',
    },
    situation:
      'Lợi dụng nhà chú Đạt đi du lịch 1 tuần, chủ xưởng sát bên đã tự ý xây nhà kho khung thép hai tầng hoàn toàn không có Giấy phép xây dựng, đồng thời đào móng xây tường rào lấn thẳng sang phần đất đã cấp Sổ đỏ của chú Đạt tới 1,5 mét! Chú cần đồng thời gõ cửa 2 ngành nào để vừa đình chỉ xây dựng không phép, vừa đo đạc xử phạt hành vi lấn chiếm đất đai?',
    primaryAgencies: ['BXD', 'BNNMT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND xã Đông Anh (đồng bộ phận Trật tự Xây dựng & Địa chính) và Sở Xây dựng / Sở NN&MT',
      escalationPath: [
        'Gửi đơn tố giác khẩn cấp tới UBND xã nơi có đất để lập biên bản đình chỉ thi công công trình xây không phép (ngành Xây dựng)',
        'Đồng thời yêu cầu cán bộ Địa chính / Văn phòng Đăng ký đất đai đo đạc kiểm tra mốc tọa độ, xử phạt hành vi lấn chiếm đất đai (ngành NN&MT)',
        'Buộc tháo dỡ phần công trình xây dựng trái phép và khôi phục ranh giới đất ban đầu (nếu vẫn tranh chấp quyền sở hữu thì chuyển Tòa án)',
      ],
      documents: [
        'Đơn phản ánh hành vi xây dựng không phép kèm lấn chiếm đất đai',
        'Bản sao Sổ đỏ có sơ đồ kích thước các cạnh thửa đất',
        'Ảnh/video chụp công trình nhà kho đang thi công và vị trí móng lấn ranh',
      ],
      explanation:
        'Sự việc chứa đồng thời 2 vi phạm hành chính thuộc 2 lĩnh vực khác nhau: Xây nhà kho không có GPXD thuộc quản lý Bộ Xây dựng (trật tự xây dựng), còn hành vi lấn chiếm 1,5m ranh đất đai thuộc quản lý Bộ Nông nghiệp và Môi trường (đất đai).',
    },
    tags: ['liên ngành', 'xây không phép', 'lấn ranh đất', 'BXD', 'BNNMT'],
  },
  {
    id: 86,
    code: 'HS-086',
    chapter: 3,
    title: 'Nhà máy xả hóa chất gây ô nhiễm giếng và làm dân làng đổ bệnh',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đào Thị Lệ',
      age: 40,
      job: 'Chi hội trưởng phụ nữ thôn',
      avatar: '☣️',
      hometown: 'Xã Phú Bình, tỉnh Thái Nguyên',
      currentResidence: 'Xã Phú Bình, tỉnh Thái Nguyên',
      incidentLocation: 'Thôn ven khu xưởng dệt nhuộm tại Xã Phú Bình, tỉnh Thái Nguyên',
    },
    situation:
      'Một cơ sở dệt nhuộm xả trộm nước thải hóa chất có mùi hắc nồng xuống mương thoát nước khiến toàn bộ giếng khoan sinh hoạt trong thôn chuyển màu vàng đục, còn gần 30 người dân (nhiều nhất là trẻ nhỏ) bị nổi mẩn đỏ toàn thân, buồn nôn, đau bụng phải đưa đi cấp cứu. Vụ việc cần sự vào cuộc khẩn cấp của 2 ngành nào?',
    primaryAgencies: ['BNNMT', 'BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nông nghiệp và Môi trường & Sở Y tế tỉnh Thái Nguyên (qua UBND xã & Trạm Y tế xã)',
      escalationPath: [
        'Trạm Y tế xã và Trung tâm Kiểm soát bệnh tật (CDC — Sở Y tế) cấp cứu, khám sàng lọc người dân và xét nghiệm chuẩn nước sinh hoạt',
        'Sở Nông nghiệp và Môi trường phong tỏa nguồn xả thải, lấy mẫu nước thải dệt nhuộm và mẫu nước ngầm quan trắc xử phạt nghiêm cơ sở',
        'Đình chỉ hoạt động xưởng xả thải, buộc khắc phục ô nhiễm môi trường và bồi thường chi phí y tế cho người dân',
      ],
      documents: [
        'Báo cáo khẩn của UBND xã/thôn và danh sách các hộ dân bị ảnh hưởng sức khỏe',
        'Hồ sơ bệnh án/phiếu khám của người dân nhập viện nghi do nhiễm độc nguồn nước',
        'Mẫu nước giếng và video quay điểm xả thải hóa chất',
      ],
      explanation:
        'Đây là tình huống liên ngành điển hình: Bộ Nông nghiệp và Môi trường kiểm tra nguồn xả thải, quan trắc ô nhiễm môi trường nước/đất; còn Bộ Y tế (Sở Y tế, CDC) khám chữa bệnh, điều tra dịch tễ và kiểm nghiệm quy chuẩn chất lượng nước sạch sinh hoạt bảo vệ sức khỏe cộng đồng.',
    },
    tags: ['liên ngành', 'xả thải hóa chất', 'dân đổ bệnh', 'BNNMT', 'BYT'],
  },
  {
    id: 87,
    code: 'HS-087',
    chapter: 3,
    title: 'Chủ đầu tư chung cư ôm quỹ bảo trì lại chưa nghiệm thu PCCC',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Tạ Minh Đức',
      age: 42,
      job: 'Kỹ sư điện — thành viên BQT chung cư',
      avatar: '🧯',
      hometown: 'Phường Hà Đông, TP. Hà Nội',
      currentResidence: 'Phường Hà Đông, TP. Hà Nội',
      incidentLocation: 'Tòa chung cư 25 tầng tại Phường Hà Đông, TP. Hà Nội',
    },
    situation:
      'Hơn 500 hộ dân ở tòa chung cư anh Đức đang sống trong cảnh thấp thỏm: chủ đầu tư không chỉ ôm khư khư hơn 18 tỷ đồng quỹ bảo trì 2% không giao cho Ban quản trị, mà còn đưa dân vào ở khi tòa nhà chưa có văn bản nghiệm thu Phòng cháy chữa cháy (PCCC), tủ cứu hỏa hành lang rỗng không và còi báo cháy tê liệt! Cư dân cần gửi đơn đồng thời đến 2 ngành nào?',
    primaryAgencies: ['BXD', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Xây dựng TP. Hà Nội & Phòng Cảnh sát PCCC và CNCH (Công an TP. Hà Nội)',
      escalationPath: [
        'Gửi đơn tới Sở Xây dựng yêu cầu thanh tra vận hành chung cư và cưỡng chế chủ đầu tư bàn giao quỹ bảo trì 2%',
        'Đồng thời gửi đơn tới Phòng Cảnh sát PCCC & CNCH (Công an TP) kiểm tra đột xuất, xử phạt hành vi đưa công trình vào sử dụng chưa nghiệm thu PCCC',
        'Buộc chủ đầu tư hoàn thiện ngay hệ thống báo cháy, chữa cháy đạt chuẩn nghiệm thu và giao trả quỹ bảo trì theo đúng hạn',
      ],
      documents: [
        'Đơn kiến nghị tập thể có chữ ký Ban quản trị và cư dân',
        'Biên bản kiểm tra hiện trạng hệ thống PCCC (ảnh tủ cứu hỏa không có nước, không có đầu phun)',
        'Văn bản yêu cầu bàn giao quỹ bảo trì 2% đã gửi chủ đầu tư',
      ],
      explanation:
        'Hai sai phạm lớn tại chung cư thuộc hai cơ quan chuyên trách khác nhau: Quỹ bảo trì 2% và quản lý sử dụng nhà chung cư do Bộ Xây dựng (Sở Xây dựng) xử lý, còn nghiệm thu và an toàn Phòng cháy chữa cháy (PCCC) thuộc thẩm quyền tuyệt đối của Bộ Công an (Cảnh sát PCCC & CNCH).',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Tài chính lắc đầu lia lịa: "Quỹ bảo trì chung cư thì qua Sở Xây dựng, còn còi báo cháy với nghiệm thu PCCC là việc của Cảnh sát PCCC (Bộ Công an) nhé anh Đức ơi, đừng mang bình chữa cháy qua Bộ Tài chính!"',
        badgeTitle: 'Nộp Bình Chữa Cháy Cho Tài Chính',
        punchlineTip: 'Quỹ bảo trì chung cư -> Bộ Xây dựng; Nghiệm thu PCCC -> Bộ Công an.',
        effectType: 'siren-flash',
      },
      TAND: {
        npcMood: 'dramatic',
        dialogue:
          'Thư ký Tòa án hoảng hốt: "Chung cư 500 hộ dân chưa nghiệm thu PCCC mà cháy một phát là nguy to anh ơi! Báo khẩn Cảnh sát PCCC (Bộ Công an) và Sở Xây dựng kiểm tra xử lý ngay, đừng đợi mở phiên tòa dân sự!"',
        badgeTitle: 'Đợi Phiên Tòa Chữa Cháy',
        punchlineTip: 'Cần phối hợp Bộ Xây dựng (quỹ bảo trì) + Bộ Công an (Cảnh sát PCCC).',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['liên ngành', 'chung cư', 'quỹ bảo trì 2%', 'PCCC', 'BXD', 'BCA'],
  },
  {
    id: 88,
    code: 'HS-088',
    chapter: 3,
    title: 'Sang tên Sổ hồng nhà mua lại kèm nộp thuế trước bạ & TNCN',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Cao Mỹ Linh',
      age: 33,
      job: 'Dược sĩ nhà thuốc',
      avatar: '🏡',
      hometown: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      currentResidence: 'Phường Nha Trang, tỉnh Khánh Hòa',
      incidentLocation: 'Căn hộ mua lại tại Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      'Chị Linh vừa ký công chứng mua lại một căn hộ chung cư tại Nha Trang. Để hoàn tất trọn gói việc đứng tên mình trên Sổ hồng, hồ sơ của chị phải đi qua quy trình liên thông giữa 2 ngành nào: một bên thẩm định cập nhật đăng ký biến động đất đai, một bên tính và thu lệ phí trước bạ nhà đất (0,5%) cùng thuế TNCN chuyển nhượng (2%)?',
    primaryAgencies: ['BNNMT', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trung tâm Phục vụ hành chính công / Chi nhánh VPĐKĐĐ (liên thông sang Cơ quan Thuế nơi có nhà)',
      escalationPath: [
        'Nộp hồ sơ đăng ký biến động sang tên tại Chi nhánh Văn phòng Đăng ký đất đai (ngành NN&MT)',
        'VPĐKĐĐ chuyển phiếu thông tin địa chính liên thông điện tử sang Cơ quan Thuế (ngành Tài chính) ra thông báo nộp thuế',
        'Người dân nộp lệ phí trước bạ & thuế TNCN qua ngân hàng/DVCQG rồi quay lại VPĐKĐĐ nhận Sổ hồng đứng tên mình',
      ],
      documents: [
        'Đơn đăng ký biến động đất đai, tài sản gắn liền với đất',
        'Hợp đồng mua bán nhà ở đã công chứng & Bản gốc Sổ hồng',
        'Tờ khai lệ phí trước bạ và Tờ khai thuế TNCN chuyển nhượng bất động sản',
        'CCCD hai bên mua bán',
      ],
      explanation:
        'Quy trình sang tên nhà đất luôn là sự phối hợp liên thông chặt chẽ giữa 2 ngành: Bộ Nông nghiệp và Môi trường (Văn phòng Đăng ký đất đai cập nhật biến động Sổ hồng) và Bộ Tài chính (Cơ quan Thuế thẩm định giá tính thuế, thu lệ phí trước bạ và thuế TNCN).',
    },
    tags: ['liên ngành', 'sang tên sổ hồng', 'lệ phí trước bạ', 'thuế TNCN', 'BNNMT', 'BTC'],
  },
  {
    id: 89,
    code: 'HS-089',
    chapter: 3,
    title: 'Công chứng hợp đồng tặng cho đất con gái rồi sang tên Sổ đỏ',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Ông Lê Văn Sơn',
      age: 66,
      job: 'Cựu công nhân cơ khí',
      avatar: '🎁',
      hometown: 'Phường Vinh, tỉnh Nghệ An',
      currentResidence: 'Phường Vinh, tỉnh Nghệ An',
      incidentLocation: 'Thửa đất ở tại Phường Vinh, tỉnh Nghệ An',
    },
    situation:
      'Con gái ông Sơn vừa lập gia đình nên vợ chồng ông muốn tặng cho riêng con gái một mảnh đất thổ cư làm vốn. Để việc tặng cho hợp pháp từ đầu đến cuối, gia đình phải lần lượt thực hiện thủ tục tại tổ chức/cơ quan thuộc 2 ngành nào: bước 1 công chứng (hoặc chứng thực) hợp đồng tặng cho quyền sử dụng đất, bước 2 đăng ký biến động sang tên Sổ đỏ?',
    primaryAgencies: ['BTP', 'BNNMT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tổ chức hành nghề công chứng (hoặc UBND phường chứng thực) → Chi nhánh VPĐKĐĐ nơi có đất',
      escalationPath: [
        'Hai vợ chồng ông Sơn cùng con gái đến Văn phòng Công chứng (thuộc quản lý ngành Tư pháp) ký công chứng Hợp đồng tặng cho QSDĐ',
        'Mang hợp đồng công chứng, Sổ đỏ gốc và giấy khai sinh chứng minh quan hệ cha mẹ — con (để được miễn thuế) nộp VPĐKĐĐ (ngành NN&MT)',
        'Nhận thông báo miễn thuế TNCN & lệ phí trước bạ, sau đó nhận Sổ đỏ mang tên con gái',
      ],
      documents: [
        'Bản gốc Giấy chứng nhận quyền sử dụng đất',
        'CCCD, Giấy đăng ký kết hôn của bố mẹ và Giấy khai sinh của con gái',
        'Hợp đồng tặng cho quyền sử dụng đất được công chứng/chứng thực',
        'Đơn đăng ký biến động đất đai',
      ],
      explanation:
        'Hợp đồng tặng cho bất động sản bắt buộc phải công chứng (tại tổ chức hành nghề công chứng do Bộ Tư pháp/Sở Tư pháp quản lý) hoặc chứng thực tại UBND xã/phường; sau đó mới chuyển sang Văn phòng Đăng ký đất đai (thuộc Bộ Nông nghiệp và Môi trường) để sang tên Sổ đỏ.',
    },
    tags: ['liên ngành', 'tặng cho đất', 'công chứng', 'sang tên sổ đỏ', 'BTP', 'BNNMT'],
  },
  {
    id: 90,
    code: 'HS-090',
    chapter: 3,
    title: 'Xưởng lậu vừa xả nước rửa thuốc sâu ra mương vừa làm nhãn giả',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Nguyễn Hữu Phước',
      age: 53,
      job: 'Trưởng nhóm nông dân hợp tác xã',
      avatar: '🧪',
      hometown: 'Xã Châu Thành, tỉnh Vĩnh Long',
      currentResidence: 'Xã Châu Thành, tỉnh Vĩnh Long',
      incidentLocation: 'Nhà kho thuê kín cổng cao tường tại Xã Châu Thành, tỉnh Vĩnh Long',
    },
    situation:
      'Bà con hợp tác xã phát hiện một nhà kho thuê gần kênh thủy lợi ban đêm lén lút sang chiết hóa chất đóng chai, in tem nhãn giả mạo thương hiệu thuốc bảo vệ thực vật nổi tiếng đem bán khắp chợ nông thôn, lại còn xả thẳng nước súc rửa thùng hóa chất mùi khét lẹt xuống kênh tưới vườn cây ăn trái. Cần phối hợp 2 ngành nào kiểm tra xử lý dứt điểm?',
    primaryAgencies: ['BNNMT', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Nông nghiệp và Môi trường & Chi cục Quản lý thị trường (Sở Công Thương tỉnh Vĩnh Long)',
      escalationPath: [
        'Báo tin khẩn tới Sở Nông nghiệp và Môi trường (kiểm tra xả thải độc hại ra kênh thủy lợi & kiểm nghiệm hóa chất bảo vệ thực vật)',
        'Đồng thời báo Chi cục Quản lý thị trường trực thuộc Sở Công Thương kiểm tra kho hàng giả mạo nhãn hiệu, hóa đơn chứng từ lưu thông',
        'Niêm phong thu giữ toàn bộ lô thuốc giả, xử phạt vi phạm xả thải môi trường và chuyển Công an nếu đủ yếu tố hình sự',
      ],
      documents: [
        'Đơn tố giác có mô tả địa chỉ nhà kho, khung giờ vận chuyển hàng',
        'Mẫu chai thuốc nghi làm giả mua ngoài thị trường kèm video xả nước rửa hóa chất xuống kênh',
      ],
      explanation:
        'Vụ việc đánh vào thẩm quyền của 2 ngành: Bộ Nông nghiệp và Môi trường xử lý vi phạm xả thải gây ô nhiễm nguồn nước thủy lợi và chất lượng thuốc bảo vệ thực vật; còn Bộ Công Thương (Chi cục Quản lý thị trường trực thuộc Sở Công Thương từ 2025) kiểm tra, tịch thu hàng giả mạo thương hiệu lưu thông trên thị trường.',
      lawNote2025:
        'Từ 2025 (NĐ 40/2025/NĐ-CP), các Cục QLTT tỉnh chuyển thành Chi cục Quản lý thị trường trực thuộc Sở Công Thương địa phương.',
    },
    tags: ['liên ngành', 'thuốc sâu giả', 'xả thải kênh mương', 'BNNMT', 'BCT'],
  },
];
