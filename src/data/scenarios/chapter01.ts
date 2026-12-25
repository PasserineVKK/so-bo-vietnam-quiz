import type { Scenario } from '../../types/game';

export const CHAPTER_01_SCENARIOS: Scenario[] = [
  {
    id: 1,
    code: 'HS-001',
    chapter: 1,
    title: 'Mất thẻ Căn cước khi đi làm xa, có phải về quê làm lại?',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Lan',
      age: 29,
      job: 'Công nhân may khu công nghiệp',
      avatar: '👩',
      hometown: 'Xã Yên Thành, Tỉnh Nghệ An',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Đi chợ chiều về bị rơi mất ví, trong đó có thẻ Căn cước công dân. Chị Lan lo sốt vó vì đang cao điểm tăng ca cuối tháng, không xin nghỉ về Nghệ An được. Chị hỏi phải gõ cửa cơ quan nào và có làm lại ngay tại nơi ở trọ được không?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Công an xã/phường được phân cấp thu nhận Căn cước hoặc Công an TP. Hồ Chí Minh (đặt lịch trên VNeID)',
      escalationPath: [
        'Đăng ký lịch hẹn cấp lại thẻ Căn cước qua ứng dụng VNeID hoặc Cổng DVC Bộ Công an',
        'Đến trực tiếp điểm thu nhận Căn cước gần nhất (không phân biệt thường trú hay tạm trú)',
        'Nhận thẻ Căn cước mới tại cơ quan Công an hoặc gửi chuyển phát về phòng trọ',
      ],
      documents: [
        'Tài khoản VNeID hoặc mã số định danh cá nhân (không cần sổ hộ khẩu giấy)',
        'Không cần giấy xác nhận mất thẻ của phường',
      ],
      explanation:
        'Cấp đổi, cấp lại thẻ Căn cước thuộc thẩm quyền Bộ Công an và thực hiện KHÔNG phụ thuộc địa giới hành chính trên toàn quốc. Chị Lan hoàn toàn làm lại được ngay tại TP. Hồ Chí Minh mà không cần về Nghệ An.',
      lawNote2025:
        'Theo Luật Căn cước và mô hình Công an 3 cấp từ 01/03/2025 (bỏ cấp huyện), hồ sơ Căn cước được thu nhận tại Công an cấp tỉnh và các điểm Công an xã/phường được phân cấp.',
    },
    tags: ['CCCD', 'Căn cước', 'toàn quốc', 'mất giấy tờ'],
  },
  {
    id: 2,
    code: 'HS-002',
    chapter: 1,
    title: 'Làm thẻ Căn cước lần đầu cho bé 3 tuổi không cần ra khỏi nhà',
    difficulty: 'basic',
    persona: {
      name: 'Anh Trần Quốc Bảo',
      age: 33,
      job: 'Nhân viên kinh doanh vật liệu',
      avatar: '👨',
      hometown: 'Phường Hà Đông, TP. Hà Nội',
      currentResidence: 'Phường Hà Đông, TP. Hà Nội',
    },
    situation:
      'Sắp đưa con gái 3 tuổi đi du lịch Phú Quốc bằng máy bay, anh Bảo muốn làm thẻ Căn cước cho bé để đỡ phải cầm giấy khai sinh bản gốc dễ nhàu nát. Anh thắc mắc xin ở đâu và có phải bế con ra xếp hàng lấy vân tay không?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Nộp hồ sơ trực tuyến qua ứng dụng VNeID hoặc Cổng DVC Bộ Công an (không cần đưa bé đi)',
      escalationPath: [
        'Cha/mẹ đăng nhập VNeID mức 2 chọn mục Thủ tục hành chính → Cấp thẻ Căn cước cho người dưới 14 tuổi',
        'Chọn hồ sơ trẻ dưới 6 tuổi (hệ thống tự liên thông dữ liệu khai sinh, không thu nhận sinh trắc học)',
        'Nhận thẻ Căn cước của bé qua bưu điện về tận nhà',
      ],
      documents: [
        'Tài khoản VNeID mức 2 của cha/mẹ hoặc người đại diện hợp pháp',
        'Số định danh cá nhân của bé (đã có trên Giấy khai sinh)',
      ],
      explanation:
        'Việc cấp thẻ Căn cước cho công dân mọi độ tuổi (kể cả trẻ dưới 6 tuổi) do Bộ Công an quản lý. Riêng trẻ dưới 6 tuổi làm online 100% trên VNeID, không phải thu nhận ảnh khuôn mặt, vân tay hay mống mắt.',
    },
    tags: ['Căn cước trẻ em', 'VNeID', 'online'],
  },
  {
    id: 3,
    code: 'HS-003',
    chapter: 1,
    title: 'Kích hoạt VNeID mức 2 để đi máy bay quên mang ví',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Bà Lê Thị Năm',
      age: 58,
      job: 'Bán nước giải khát trước cổng chợ',
      avatar: '👵',
      hometown: 'Xã Phù Cát, Tỉnh Gia Lai',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Bà Năm vào Đà Nẵng phụ con gái trông cháu ngoại, nghe hàng xóm bảo cài VNeID mức 2 rồi tích hợp thẻ BHYT, đi khám bệnh với đi máy bay khỏe re không sợ quên giấy tờ. Bà có cần về Gia Lai mới làm định danh mức 2 được không?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Bất kỳ Công an xã/phường nào trên toàn quốc (như Công an phường Hải Châu)',
      escalationPath: [
        'Mang thẻ CCCD gắn chip/Thẻ Căn cước và điện thoại có SIM chính chủ tới Công an xã/phường gần nhất',
        'Cán bộ Công an chụp ảnh chân dung, lấy vân tay xác thực vào hệ thống định danh quốc gia',
        'Nhận tin nhắn phê duyệt từ VNeID và kích hoạt tài khoản mức 2 trên điện thoại',
      ],
      documents: [
        'Thẻ CCCD gắn chip hoặc Thẻ Căn cước còn hiệu lực',
        'Điện thoại thông minh và số thuê bao di động chính chủ',
        'Thẻ BHYT, GPLX (nếu muốn cán bộ hỗ trợ tích hợp luôn)',
      ],
      explanation:
        'Định danh điện tử VNeID mức 2 thuộc Bộ Công an và đăng ký được tại BẤT KỲ Công an xã/phường nào trên toàn quốc, hoàn toàn không phụ thuộc nơi thường trú.',
    },
    tags: ['VNeID', 'định danh điện tử', 'toàn quốc'],
  },
  {
    id: 4,
    code: 'HS-004',
    chapter: 1,
    title: 'Sinh viên mới lên thành phố ở trọ, đi đăng ký tạm trú',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Phạm Nhật Minh',
      age: 19,
      job: 'Sinh viên năm nhất đại học',
      avatar: '🧑‍🎓',
      hometown: 'Xã Nga Sơn, Tỉnh Thanh Hóa',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Mới thuê được phòng trọ gần trường đại học để ở nguyên 4 năm học, bạn Minh được bác chủ nhà nhắc làm đăng ký tạm trú trong 30 ngày kẻo bị phạt hành chính. Minh phải báo cho cơ quan nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường Cầu Giấy (nơi thuê trọ) hoặc nộp trực tuyến qua ứng dụng VNeID',
      escalationPath: [
        'Nộp hồ sơ đăng ký tạm trú online trên VNeID/Cổng DVC BCA hoặc trực tiếp tại Công an phường nơi ở trọ',
        'Chủ nhà trọ xác nhận đồng ý cho đăng ký tạm trú trực tiếp trên VNeID hoặc ký tờ khai CT01',
        'Công an phường cập nhật thông tin tạm trú lên Cơ sở dữ liệu cư trú (không còn cấp sổ tạm trú giấy)',
      ],
      documents: [
        'Tờ khai thay đổi thông tin cư trú (mẫu CT01) hoặc thao tác trực tiếp trên VNeID',
        'Hợp đồng thuê nhà trọ (giấy tờ chứng minh chỗ ở hợp pháp)',
      ],
      explanation:
        'Đăng ký tạm trú là thủ tục cư trú thuộc Bộ Công an, bắt buộc nộp tại Công an xã/phường nơi bạn đến sinh sống/thuê trọ (tối đa 30 ngày kể từ ngày dọn đến nếu ở từ 30 ngày trở lên).',
    },
    tags: ['tạm trú', 'sinh viên', 'nhà trọ', 'cư trú'],
  },
  {
    id: 5,
    code: 'HS-005',
    chapter: 1,
    title: 'Mua được căn hộ chung cư, muốn nhập hộ khẩu thường trú',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đỗ Mạnh Hùng',
      age: 35,
      job: 'Tài xế xe công nghệ & kinh doanh nhỏ',
      avatar: '🚗',
      hometown: 'Xã Xuân Trường, Tỉnh Ninh Bình',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
    },
    situation:
      'Tích góp 10 năm cuối cùng vợ chồng anh Hùng cũng mua được căn hộ chung cư đã có Sổ hồng đứng tên hai vợ chồng. Anh muốn chuyển đăng ký thường trú của cả nhà vào căn hộ mới để tiện cho con đi học đúng tuyến thì nộp hồ sơ ở đâu?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường Thủ Đức (nơi có căn hộ mới) hoặc nộp online qua VNeID/Cổng DVC BCA',
      escalationPath: [
        'Chuẩn bị bản chụp Sổ hồng căn hộ và tờ khai CT01',
        'Nộp hồ sơ trực tuyến qua VNeID/Cổng DVC Bộ Công an hoặc trực tiếp tại Công an phường nơi có nhà mới',
        'Công an phường kiểm tra, cập nhật nơi thường trú mới lên hệ thống dữ liệu cư trú (tự động xóa thường trú cũ, không cần về quê xin giấy chuyển khẩu)',
      ],
      documents: [
        'Tờ khai thay đổi thông tin cư trú (CT01)',
        'Giấy chứng nhận quyền sở hữu nhà ở (Sổ hồng) đứng tên vợ/chồng',
        'Giấy đăng ký kết hôn và giấy khai sinh của con (nếu nhập cùng lúc)',
      ],
      explanation:
        'Thủ tục đăng ký thường trú do Bộ Công an (Công an xã/phường nơi có chỗ ở hợp pháp) giải quyết. Bạn không cần về quê xin "giấy cắt khẩu" nữa vì hệ thống dữ liệu cư trú đã liên thông điện tử toàn quốc.',
    },
    tags: ['thường trú', 'nhập khẩu', 'chung cư'],
  },
  {
    id: 6,
    code: 'HS-006',
    chapter: 1,
    title: 'Đi làm công trình tỉnh khác hơn 1 năm, khai báo tạm vắng ở đâu?',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Vũ Văn Thắng',
      age: 24,
      job: 'Thợ lắp đặt điện lạnh công trình',
      avatar: '🔧',
      hometown: 'Xã Tứ Kỳ, TP. Hải Phòng',
      currentResidence: 'Xã Tứ Kỳ, TP. Hải Phòng',
      incidentLocation: 'Phường Quy Nhơn, Tỉnh Gia Lai',
    },
    situation:
      'Anh Thắng chuẩn bị theo đội thợ đi thi công công trình tận Gia Lai kéo dài hơn 13 tháng, lại đang trong độ tuổi thực hiện nghĩa vụ quân sự. Anh cần khai báo tạm vắng trước khi rời khỏi xã nhà thì báo cho cơ quan nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'Công an xã Tứ Kỳ (nơi đang đăng ký thường trú) hoặc khai báo trực tuyến qua VNeID',
      escalationPath: [
        'Đăng nhập VNeID → Thủ tục hành chính → Khai báo tạm vắng (hoặc ra trực tiếp Công an xã nơi thường trú)',
        'Điền thời gian dự kiến đi vắng, lý do và địa chỉ nơi đến',
        'Công an xã tiếp nhận, cập nhật trạng thái tạm vắng vào Cơ sở dữ liệu về cư trú',
      ],
      documents: [
        'Tài khoản VNeID hoặc Thẻ Căn cước',
        'Đề nghị khai báo tạm vắng (trường hợp đi trực tiếp)',
      ],
      explanation:
        'Công dân trong độ tuổi nghĩa vụ quân sự rời khỏi phạm vi xã/phường nơi cư trú từ 3 tháng liên tục trở lên (hoặc người bình thường rời đi từ 12 tháng trở lên mà không đăng ký tạm trú nơi mới) phải khai báo tạm vắng tại Công an xã/phường nơi đang cư trú.',
    },
    tags: ['tạm vắng', 'cư trú', 'VNeID'],
  },
  {
    id: 7,
    code: 'HS-007',
    chapter: 1,
    title: 'Anh em ở quê lên chơi ngủ lại 3 đêm, chủ nhà phải báo lưu trú',
    difficulty: 'basic',
    persona: {
      name: 'Chú Hoàng Văn Tiến',
      age: 52,
      job: 'Chủ dãy phòng trọ bình dân',
      avatar: '🏡',
      hometown: 'Phường Thanh Xuân, TP. Hà Nội',
      currentResidence: 'Phường Thanh Xuân, TP. Hà Nội',
    },
    situation:
      'Cuối tuần này có 3 người em họ ở Phú Thọ xuống nhà chú Tiến ăn cưới rồi ngủ lại 3 đêm. Nghe tổ dân phố nhắc tối nay dễ có kiểm tra cư trú đột xuất, chú Tiến phải thông báo lưu trú cho ai để không bị phạt oan?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Thông báo lưu trú trên ứng dụng VNeID / phần mềm ASM hoặc trực tiếp Công an phường Thanh Xuân trước 23h',
      escalationPath: [
        'Mở app VNeID → chọn Thủ tục hành chính → Thông báo lưu trú',
        'Nhập họ tên, số định danh/CCCD của khách và số đêm lưu trú',
        'Gửi trực tuyến trước 23h cùng ngày (nếu khách đến sau 23h thì báo trước 8h sáng hôm sau)',
      ],
      documents: [
        'Số định danh cá nhân / ảnh chụp CCCD của người đến ngủ qua đêm',
        'Tài khoản VNeID của chủ hộ hoặc người đại diện cơ sở lưu trú',
      ],
      explanation:
        'Khách đến ở lại dưới 30 ngày không cần đăng ký tạm trú, nhưng chủ nhà bắt buộc phải thực hiện Thông báo lưu trú cho Công an xã/phường nơi lưu trú (cực nhanh trong 2 phút trên VNeID, hoàn toàn miễn phí).',
    },
    tags: ['lưu trú', 'VNeID', 'khách ở qua đêm'],
  },
  {
    id: 8,
    code: 'HS-008',
    chapter: 1,
    title: 'Làm hộ chiếu phổ thông lần đầu khi đang ở trọ xa quê',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Trần Thảo Vy',
      age: 23,
      job: 'Nhân viên marketing mới ra trường',
      avatar: '👩‍💻',
      hometown: 'Xã Đô Lương, Tỉnh Nghệ An',
      currentResidence: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
    },
    situation:
      'Công ty thưởng chuyến đi Thái Lan tháng sau mà Vy chưa từng làm hộ chiếu bao giờ. Bạn cùng phòng bảo "làm hộ chiếu lần đầu bắt buộc phải có tạm trú hoặc bay về Nghệ An làm". Vy đang có thẻ CCCD gắn chip + VNeID mức 2 nhưng chưa kịp làm tạm trú ở TP.HCM — Vy nộp hồ sơ ở cơ quan nào và có phải bay về quê không?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Nộp trực tuyến qua Cổng DVC Bộ Công an (đăng nhập bằng VNeID) hoặc Phòng Quản lý Xuất nhập cảnh Công an tỉnh/TP nơi thuận lợi',
      escalationPath: [
        'Đăng nhập Cổng DVC Bộ Công an bằng tài khoản VNeID mức 2',
        'Tải ảnh chân dung nền trắng 4x6, điền tờ khai mẫu TK01 và thanh toán lệ phí trực tuyến (160.000đ online)',
        'Chọn nhận hộ chiếu gắn chip qua bưu điện ngay tại phòng trọ ở TP. Hồ Chí Minh (không cần về Nghệ An)',
      ],
      documents: [
        'Thẻ CCCD gắn chip / Thẻ Căn cước và tài khoản VNeID mức 2',
        'File ảnh chân dung 4x6 nền trắng, không đeo kính',
      ],
      explanation:
        'Hộ chiếu phổ thông do Bộ Công an (Cục / Phòng Quản lý Xuất nhập cảnh) cấp. Theo quy định hiện hành, công dân đã có CCCD gắn chip/Thẻ Căn cước được làm hộ chiếu lần đầu trực tuyến toàn trình hoặc trực tiếp tại Phòng QLXNC nơi thuận lợi trên toàn quốc, KHÔNG còn bắt buộc phải về nơi thường trú hay phải có tạm trú như trước!',
    },
    customWrongReactions: {
      BNG: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Cục Lãnh sự phẩy tay cười: "Ấy chết, bên Ngoại giao chỉ cấp hộ chiếu Ngoại giao cho Đại sứ với cán bộ đi công vụ thôi em ơi! Hộ chiếu phổ thông đi du lịch Thái Lan là của Bộ Công an nhé!"',
        badgeTitle: 'Đi Du Lịch Đòi Hộ Chiếu Đại Sứ',
        punchlineTip: 'Hộ chiếu phổ thông (bìa tím than) do Bộ Công an cấp; Bộ Ngoại giao chỉ cấp hộ chiếu ngoại giao/công vụ hoặc hỗ trợ khi mất ở nước ngoài.',
        effectType: 'paper-fly',
      },
      BTP: {
        npcMood: 'confused',
        dialogue:
          'Công chức Tư pháp đẩy kính: "Bên cô làm giấy khai sinh chứ không đóng dấu cho đi Thái Lan được đâu cháu ơi! Mở VNeID nộp cho Bộ Công an đi nhé!"',
        badgeTitle: 'Xin Hộ Chiếu Ở Bàn Khai Sinh',
        punchlineTip: 'Hộ chiếu thuộc quản lý xuất nhập cảnh của Bộ Công an.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['hộ chiếu', 'bẫy địa điểm', 'xuất nhập cảnh', 'online'],
  },
  {
    id: 9,
    code: 'HS-009',
    chapter: 1,
    title: 'Hộ chiếu sắp hết hạn dưới 6 tháng, cần cấp đổi gấp để đi tour',
    difficulty: 'basic',
    persona: {
      name: 'Chị Bùi Thị Hồng',
      age: 41,
      job: 'Chủ tiệm vải chợ truyền thống',
      avatar: '🛍️',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Ninh Kiều, TP. Cần Thơ',
    },
    situation:
      'Chị Hồng đặt xong tour đi Singapore tháng tới mới tá hỏa nhìn lại hộ chiếu chỉ còn hạn đúng 4 tháng (không đủ điều kiện nhập cảnh 6 tháng). Chị cần gõ cửa đâu để cấp đổi sang hộ chiếu mới nhanh nhất?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Nộp trực tuyến Cổng DVC Bộ Công an (đăng nhập VNeID) hoặc Phòng QLXNC Công an TP. Cần Thơ',
      escalationPath: [
        'Kê khai trực tuyến thủ tục cấp đổi hộ chiếu phổ thông ở trong nước qua VNeID/Cổng DVC BCA',
        'Gửi hộ chiếu cũ còn hạn (nếu quy định yêu cầu hủy giá trị sử dụng) hoặc nộp trực tiếp tại Phòng QLXNC',
        'Nhận hộ chiếu mới trong vòng 5–8 ngày làm việc',
      ],
      documents: [
        'Tài khoản VNeID mức 2 và ảnh chân dung 4x6 nền trắng',
        'Hộ chiếu phổ thông cũ sắp hết hạn',
      ],
      explanation:
        'Cấp đổi hộ chiếu phổ thông do hết trang, sắp hết hạn hoặc hư hỏng thuộc thẩm quyền Bộ Công an (Phòng Quản lý Xuất nhập cảnh Công an tỉnh/TP hoặc online toàn quốc).',
    },
    tags: ['đổi hộ chiếu', 'xuất nhập cảnh'],
  },
  {
    id: 10,
    code: 'HS-010',
    chapter: 1,
    title: 'Làm hộ chiếu cho con 5 tuổi khi bố mẹ đang tạm trú ở thành phố',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Phan Mỹ Linh',
      age: 31,
      job: 'Kế toán doanh nghiệp tư nhân',
      avatar: '👩‍🍼',
      hometown: 'Phường Tam Kỳ, TP. Đà Nẵng',
      currentResidence: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Vợ chồng chị Linh thuê nhà ở TP. Hồ Chí Minh có đăng ký tạm trú đàng hoàng, sắp cho bé trai 5 tuổi (chưa có thẻ Căn cước) đi thăm ông bà ngoại ở Úc. Chị muốn làm hộ chiếu cho bé ngay tại TP.HCM thì đi đâu?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Nộp online qua tài khoản VNeID của bố/mẹ (có xác nhận Công an phường tạm trú) hoặc Phòng QLXNC Công an TP. Hồ Chí Minh',
      escalationPath: [
        'Điền tờ khai đề nghị cấp hộ chiếu (mẫu TK01a) cho trẻ dưới 14 tuổi và xin Công an phường Xuân Hòa (nơi tạm trú) xác nhận, đóng dấu giáp lai ảnh',
        'Nộp hồ sơ trực tuyến qua Cổng DVC Bộ Công an hoặc trực tiếp tại Phòng QLXNC Công an TP. Hồ Chí Minh',
        'Nhận hộ chiếu của bé tại nhà qua đường bưu điện',
      ],
      documents: [
        'Tờ khai TK01a có xác nhận của Công an xã/phường nơi thường trú hoặc tạm trú',
        'Bản sao Giấy khai sinh của bé và 2 ảnh 4x6 nền trắng',
        'CCCD/Thẻ Căn cước của cha hoặc mẹ đi nộp thay',
      ],
      explanation:
        'Trẻ em dưới 14 tuổi chưa có thẻ Căn cước vẫn làm hộ chiếu được ngay tại nơi tạm trú (có xác nhận ảnh của Công an xã/phường nơi tạm trú hoặc thường trú), do Phòng QLXNC thuộc Bộ Công an giải quyết.',
    },
    tags: ['hộ chiếu trẻ em', 'tạm trú', 'xuất nhập cảnh'],
  },
  {
    id: 11,
    code: 'HS-011',
    chapter: 1,
    title: 'Bạn trai người Hàn Quốc sắp hết hạn visa du lịch, muốn gia hạn lưu trú',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lê Ngọc Anh',
      age: 27,
      job: 'Thông dịch viên tiếng Hàn',
      avatar: '👩‍💼',
      hometown: 'Phường Hồng Bàng, TP. Hải Phòng',
      currentResidence: 'Phường Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      'Bạn trai người Hàn Quốc sang Đà Nẵng thăm gia đình chị Ngọc Anh nhưng bị sốt xuất huyết phải nằm viện, sắp quá hạn tạm trú theo thị thực/miễn thị thực. Cần xin gia hạn tạm trú cho người nước ngoài ở cơ quan nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Quản lý Xuất nhập cảnh — Công an TP. Đà Nẵng (nơi người nước ngoài đang tạm trú)',
      escalationPath: [
        'Đảm bảo cơ sở lưu trú/chủ nhà đã khai báo tạm trú online cho người nước ngoài đầy đủ',
        'Chuẩn bị hộ chiếu gốc, giấy xác nhận điều trị của bệnh viện và đơn NA5 đề nghị gia hạn tạm trú',
        'Nộp tại Phòng QLXNC Công an TP. Đà Nẵng hoặc qua Cổng DVC Bộ Công an',
      ],
      documents: [
        'Hộ chiếu gốc còn hạn của người nước ngoài',
        'Tờ khai đề nghị cấp, bổ sung, sửa đổi thị thực, gia hạn tạm trú (mẫu NA5)',
        'Giấy xác nhận khai báo tạm trú và giấy tờ chứng minh lý do bất khả kháng (giấy ra viện/nhập viện)',
      ],
      explanation:
        'Quản lý xuất nhập cảnh, gia hạn thị thực (visa) và gia hạn tạm trú cho người nước ngoài tại Việt Nam thuộc thẩm quyền của Bộ Công an (Phòng QLXNC Công an tỉnh/TP nơi tạm trú hoặc Cục QLXNC).',
    },
    tags: ['gia hạn visa', 'người nước ngoài', 'xuất nhập cảnh'],
  },
  {
    id: 12,
    code: 'HS-012',
    chapter: 1,
    title: 'Xin Phiếu Lý lịch tư pháp số 1 để nộp hồ sơ xin việc công ty mới',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Bạn Ngô Quang Huy',
      age: 26,
      job: 'Lập trình viên ứng dụng di động',
      avatar: '💻',
      hometown: 'Phường Thuận Hóa, TP. Huế',
      currentResidence: 'Phường Tân Bình, TP. Hồ Chí Minh',
    },
    situation:
      'Trúng tuyển vào một tập đoàn công nghệ, bộ phận nhân sự yêu cầu Huy nộp Phiếu Lý lịch tư pháp số 1 trong tuần tới. Nghe anh khóa trên kể năm 2024 anh ấy phải lên Sở Tư pháp xếp hàng, Huy định phi thẳng sang Sở Tư pháp — nhưng khoan đã, luật mới 2025 thì cơ quan nào cấp Phiếu Lý lịch tư pháp?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Ứng dụng VNeID mức 2 (mục Cấp Phiếu Lý lịch tư pháp) hoặc Phòng Hồ sơ nghiệp vụ — Công an tỉnh/TP',
      escalationPath: [
        'Mở VNeID mức 2 → Thủ tục hành chính → Cấp Phiếu Lý lịch tư pháp (nộp 100% online không phụ thuộc địa giới)',
        'Thanh toán lệ phí trực tuyến (200.000đ; sinh viên/người có công được giảm hoặc miễn)',
        'Nhận Phiếu Lý lịch tư pháp bản điện tử ngay trên VNeID (có giá trị pháp lý như bản giấy) hoặc chọn gửi bản giấy về nhà',
      ],
      documents: [
        'Tài khoản VNeID mức 2 (nộp online không cần bản sao giấy tờ)',
        'Nếu nộp trực tiếp: Thẻ Căn cước và tờ khai yêu cầu cấp Phiếu LLTP',
      ],
      explanation:
        'Bẫy thói quen cũ kinh điển! Từ ngày 01/03/2025, nhiệm vụ quản lý nhà nước và cấp Phiếu Lý lịch tư pháp đã CHÍNH THỨC CHUYỂN từ Bộ Tư pháp (Sở Tư pháp) sang Bộ Công an (Phòng Hồ sơ nghiệp vụ Công an tỉnh/TP và trực tuyến qua VNeID).',
      lawNote2025:
        'Theo Nghị định 02/2025/NĐ-CP có hiệu lực từ 01/03/2025, Bộ Công an tiếp nhận toàn bộ chức năng cấp Phiếu Lý lịch tư pháp từ Bộ Tư pháp.',
    },
    customWrongReactions: {
      BTP: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Tư pháp vẫy tay cười trừ: "Ôi bạn cập nhật bản tin mới đi! Từ 01/03/2025 bên Sở Tư pháp đã bàn giao toàn bộ Phiếu Lý lịch tư pháp sang Bộ Công an rồi! Giờ bạn mở VNeID bấm 3 phút là xong!"',
        badgeTitle: 'Dính Bẫy Luật Cũ 2024',
        punchlineTip: 'Từ 01/03/2025 (NĐ 02/2025/NĐ-CP), cấp Phiếu Lý lịch tư pháp chuyển sang Bộ Công an!',
        effectType: 'confetti-oops',
      },
      BNV: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu: "Đúng là bạn xin để đi làm, nhưng bên Nội vụ quản chuyện lương thưởng tuyển dụng công chức thôi, còn xác nhận bạn không có tiền án tiền sự là việc của Bộ Công an nhé!"',
        badgeTitle: 'Xin Lý Lịch Ở Phòng Nhân Sự',
        punchlineTip: 'Phiếu Lý lịch tư pháp từ 01/03/2025 do Bộ Công an cấp qua VNeID / Công an tỉnh.',
        effectType: 'stamp-reject',
      },
      VPCP: {
        npcMood: 'facepalm',
        dialogue:
          'Tổng đài viên DVCQG nhắc nhẹ: "Cổng DVCQG giúp bạn bấm chuyển tiếp thủ tục thôi, còn cơ quan thẩm định và ký cấp Phiếu Lý lịch tư pháp từ tháng 3/2025 là Bộ Công an nha bạn!"',
        badgeTitle: 'Nhầm Cổng Nộp Với Cơ Quan Cấp',
        punchlineTip: 'Cơ quan thẩm quyền cấp Phiếu Lý lịch tư pháp là Bộ Công an.',
        effectType: 'paper-fly',
      },
    },
    tags: ['Lý lịch tư pháp', 'cập nhật 2025', 'VNeID', 'bẫy luật cũ'],
  },
  {
    id: 13,
    code: 'HS-013',
    chapter: 1,
    title: 'Xin giấy Xác nhận thông tin cư trú (CT07) ở nơi tạm trú được không?',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Tạ Thị Hương',
      age: 34,
      job: 'Nhân viên bán hàng siêu thị',
      avatar: '🛒',
      hometown: 'Xã Thạch Hà, Tỉnh Hà Tĩnh',
      currentResidence: 'Phường Ngũ Hành Sơn, TP. Đà Nẵng',
    },
    situation:
      'Làm hồ sơ vay mua nhà trả góp, ngân hàng yêu cầu bổ sung Giấy xác nhận thông tin về cư trú (mẫu CT07) để chứng minh lịch sử cư trú. Chị Hương lo phải xin nghỉ làm về tận Hà Tĩnh xin giấy, nhưng thực tế cơ quan nào cấp mẫu CT07 và xin ở đâu được?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Bất kỳ Công an xã/phường nào trên toàn quốc (như Công an phường Ngũ Hành Sơn) hoặc nộp online qua VNeID/Cổng DVC BCA',
      escalationPath: [
        'Nộp đề nghị cấp mẫu CT07 online qua VNeID / Cổng DVC Bộ Công an hoặc ra trực tiếp Công an phường gần nhất',
        'Công an xã/phường tra cứu trực tiếp trên Cơ sở dữ liệu quốc gia về cư trú',
        'Cấp Giấy xác nhận thông tin về cư trú CT07 trong 1–3 ngày làm việc (có giá trị sử dụng 1 năm)',
      ],
      documents: [
        'Tờ khai thay đổi thông tin cư trú CT01 (hoặc khai trực tuyến trên VNeID)',
        'Thẻ Căn cước / CCCD để xuất trình đối chiếu',
      ],
      explanation:
        'Giấy xác nhận thông tin về cư trú (mẫu CT07) thuộc thẩm quyền Bộ Công an và theo Thông tư 66/2023/TT-BCA, công dân có thể xin tại BẤT KỲ Công an xã/phường nào trên toàn quốc, không phụ thuộc nơi thường trú hay tạm trú!',
    },
    customWrongReactions: {
      BTP: {
        npcMood: 'awkward',
        dialogue:
          'Công chức Tư pháp cười hiền: "Giấy độc thân hay giấy khai sinh thì đúng cửa UBND xã bên mình, còn Giấy xác nhận thông tin cư trú CT07 là dữ liệu dân cư của Công an xã/phường quản lý bạn nhé!"',
        badgeTitle: 'Nhầm CT07 Với Giấy Hộ Tịch',
        punchlineTip: 'Xác nhận cư trú (CT07) do Công an xã/phường (Bộ Công an) cấp toàn quốc.',
        effectType: 'stamp-reject',
      },
      VPCP: {
        npcMood: 'sweat',
        dialogue:
          'Tổng đài viên DVCQG đáp: "Nếu ngân hàng hay cán bộ đòi giấy ngoài quy định thì bạn báo tụi mình, còn muốn xin cấp tờ CT07 thì cơ quan ký cấp là Công an xã/phường thuộc Bộ Công an nhé!"',
        badgeTitle: 'Hỏi Cổng DVC Cấp Giấy Cư Trú',
        punchlineTip: 'Mẫu CT07 do Công an xã/phường (Bộ Công an) cấp.',
        effectType: 'paper-fly',
      },
    },
    tags: ['CT07', 'xác nhận cư trú', 'toàn quốc', 'bẫy địa điểm'],
  },
  {
    id: 14,
    code: 'HS-014',
    chapter: 1,
    title: 'Đang ăn phở vỉa hè bị kẻ gian bẻ khóa cuỗm mất xe máy',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Văn Khải',
      age: 38,
      job: 'Thợ sửa chữa điện nước',
      avatar: '🛠️',
      hometown: 'Phường Lê Chân, TP. Hải Phòng',
      currentResidence: 'Phường Lê Chân, TP. Hải Phòng',
      incidentLocation: 'Phường Ngô Quyền, TP. Hải Phòng',
    },
    situation:
      'Sáng sớm ghé quán phở bên phường Ngô Quyền ăn vội tô phở đi làm công trình, quay ra đã thấy mất tiêu chiếc Honda Wave cùng hộp đồ nghề. Camera nhà đối diện quay được 2 thanh niên bẻ khóa phóng đi. Anh Khải phải trình báo ngay ở đâu?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường Ngô Quyền (nơi xảy ra vụ trộm cắp) ngay lập tức',
      escalationPath: [
        'Trình báo trực tiếp tại trực ban Công an phường nơi xảy ra vụ mất trộm (kèm trích xuất clip camera nếu có)',
        'Cung cấp biển số xe, số khung, số máy, đặc điểm nhận dạng tài sản và nhận biên nhận tin báo',
        'Công an phường xác minh ban đầu và chuyển Cơ quan Cảnh sát điều tra Công an TP. Hải Phòng thụ lý truy xét',
      ],
      documents: [
        'Đơn trình báo mất tài sản (viết tại trụ sở Công an)',
        'Ảnh chụp Giấy đăng ký xe (cà-vẹt), CCCD và đoạn video camera hiện trường',
      ],
      explanation:
        'Tin báo tội phạm trộm cắp tài sản thuộc thẩm quyền tiếp nhận của Bộ Công an — cụ thể là Công an xã/phường nơi xảy ra vụ việc để kịp thời phong tỏa, trích xuất camera và truy bắt đối tượng.',
    },
    tags: ['trộm cắp', 'mất xe', 'trình báo tội phạm'],
  },
  {
    id: 15,
    code: 'HS-015',
    chapter: 1,
    title: 'Bị kẻ giả danh shipper lừa quét mã QR bay sạch 38 triệu trong tài khoản',
    difficulty: 'basic',
    persona: {
      name: 'Chị Đào Thu Trang',
      age: 36,
      job: 'Chủ shop quần áo online',
      avatar: '👗',
      hometown: 'Phường Đống Đa, TP. Hà Nội',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
    },
    situation:
      'Có người gọi báo giao kiện hàng 85.000đ nhưng đọc sai số tài khoản rồi gửi link "hủy gói hội viên shipper tự động trừ 3,5 triệu/tháng". Chị Trang hoảng hốt làm theo, cài app lạ rồi quét khuôn mặt — 2 phút sau tài khoản báo trừ sạch 38 triệu đồng. Chị phải trình báo cơ quan nào ngay lập tức?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường Đống Đa (nơi cư trú/nơi xảy ra) hoặc Phòng An ninh mạng (PA05) Công an TP. Hà Nội (đồng thời gọi ngay tổng đài ngân hàng khóa tài khoản)',
      escalationPath: [
        'Gọi ngay hotline ngân hàng yêu cầu khóa tài khoản/thẻ để chặn giao dịch tiếp theo và xin sao kê chứng từ chuyển tiền',
        'Mang sao kê, lịch sử cuộc gọi, tin nhắn và link lừa đảo đến trực tiếp Công an phường Đống Đa nộp đơn tố giác tội phạm',
        'Trường hợp có dấu hiệu đường dây công nghệ cao, hồ sơ được chuyển Phòng An ninh mạng & PCTP công nghệ cao (PA05) Công an TP. Hà Nội',
      ],
      documents: [
        'Đơn tố giác tội phạm lừa đảo chiếm đoạt tài sản',
        'Sao kê giao dịch ngân hàng có dấu xác nhận, số tài khoản đối tượng nhận tiền',
        'Ảnh chụp màn hình tin nhắn, số điện thoại gọi tới, đường link và tên app giả mạo',
      ],
      explanation:
        'Hành vi lừa đảo chiếm đoạt tài sản qua mạng, giả danh shipper/cơ quan nhà nước là tội phạm hình sự thuộc thẩm quyền điều tra, xử lý của Bộ Công an (Công an xã/phường nơi tiếp nhận tin báo và lực lượng Cảnh sát hình sự / An ninh mạng PA05).',
    },
    customWrongReactions: {
      NHNN: {
        npcMood: 'sweat',
        dialogue:
          'Thanh tra Ngân hàng vội nhắc: "Chị gọi hotline ngân hàng thương mại khóa thẻ ngay, rồi chạy ra Công an phường trình báo truy bắt kẻ lừa đảo nhé! NHNN chỉ giám sát khi ngân hàng làm sai quy định chứ không đi bắt tội phạm công nghệ cao được!"',
        badgeTitle: 'Báo NHNN Đi Bắt Shipper Giả',
        punchlineTip: 'Lừa đảo chuyển khoản là tội phạm hình sự → trình báo Công an (BCA) ngay!',
        effectType: 'siren-flash',
      },
      BKHCN: {
        npcMood: 'awkward',
        dialogue:
          'Kỹ sư Viễn thông gãi đầu: "Bên em xử lý nhà mạng với SIM rác thôi, còn điều tra truy vết dòng tiền 38 triệu bị chiếm đoạt là thẩm quyền của Bộ Công an chị ơi!"',
        badgeTitle: 'Báo Kỹ Sư Mạng Truy Tiền Lừa Đảo',
        punchlineTip: 'Tố giác lừa đảo chuyển khoản phải nộp cho cơ quan Công an.',
        effectType: 'whistle-shake',
      },
    },
    tags: ['lừa đảo chuyển khoản', 'lừa đảo mạng', 'tội phạm công nghệ cao'],
  },
  {
    id: 16,
    code: 'HS-016',
    chapter: 1,
    title: 'Tài khoản Zalo bị chiếm đoạt nhắn tin vay tiền khắp danh bạ',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Chú Trần Đình Quang',
      age: 55,
      job: 'Quản lý kho hàng vật tư',
      avatar: '📦',
      hometown: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
      currentResidence: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    },
    situation:
      'Chú Quang bấm nhầm vào link "bình chọn ảnh cháu gái thi vẽ tranh", ngay lập tức bị văng khỏi Zalo. Kẻ gian dùng tài khoản Zalo của chú nhắn tin vay tiền khắp đồng nghiệp, đã có 2 người bạn cả tin chuyển mất 12 triệu. Chú và các nạn nhân trình báo cơ quan nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường Thủ Dầu Một hoặc Phòng An ninh mạng & PCTP công nghệ cao (PA05) Công an TP. Hồ Chí Minh',
      escalationPath: [
        'Chú Quang cảnh báo gấp người thân, thu hồi quyền đăng nhập và lưu toàn bộ bằng chứng đường link lừa đảo',
        'Nạn nhân đã chuyển tiền cùng chú Quang đến Công an phường hoặc Phòng PA05 Công an TP. Hồ Chí Minh nộp đơn trình báo',
        'Cơ quan Công an xác minh chủ tài khoản nhận tiền và truy vết nhóm chiếm đoạt tài khoản',
      ],
      documents: [
        'Đơn trình báo của chủ tài khoản bị chiếm đoạt và người bị hại chuyển tiền',
        'Ảnh chụp đoạn chat mạo danh, biên lai chuyển khoản và đường link giả mạo',
      ],
      explanation:
        'Hành vi xâm nhập trái phép mạng viễn thông/tài khoản cá nhân để lừa đảo chiếm đoạt tài sản thuộc thẩm quyền xử lý của Bộ Công an (An ninh mạng và Phòng chống tội phạm công nghệ cao).',
      lawNote2025:
        'Từ 01/03/2025, Bộ Công an là đầu mối thống nhất cả điều tra tội phạm mạng lẫn bảo đảm an toàn thông tin mạng (tiếp nhận từ Bộ TT&TT cũ).',
    },
    tags: ['lừa đảo mạng', 'hack Zalo', 'an ninh mạng'],
  },
  {
    id: 17,
    code: 'HS-017',
    chapter: 1,
    title: 'Hệ thống máy chủ cửa hàng bị hacker mã hóa dữ liệu tống tiền',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Anh Lý Hoàng Nam',
      age: 34,
      job: 'Giám đốc chuỗi 6 cửa hàng điện máy nhỏ',
      avatar: '🖥️',
      hometown: 'Phường Sài Gòn, TP. Hồ Chí Minh',
      currentResidence: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Sáng thứ Hai mở máy chủ quản lý bán hàng, toàn bộ hóa đơn và thông tin khách hàng bị mã hóa bằng ransomware kèm yêu cầu chuộc bằng tiền ảo, đe dọa tung dữ liệu cá nhân của 20.000 khách hàng lên diễn đàn. Anh Nam muốn báo cáo sự cố an toàn thông tin mạng và trình báo tấn công mạng — theo cơ cấu mới từ 01/03/2025, nộp cho Bộ nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05 — Bộ Công an) / Phòng PA05 Công an TP. Hồ Chí Minh',
      escalationPath: [
        'Cô lập ngay máy chủ bị nhiễm mã độc (rút dây mạng, không tắt nguồn đột ngột để giữ log chứng cứ)',
        'Báo cáo sự cố an toàn thông tin mạng & lộ lọt dữ liệu cá nhân cho Cục A05 / Phòng PA05 Công an TP. Hồ Chí Minh',
        'Phối hợp điều tra truy vết nguồn tấn công và thông báo cho khách hàng theo quy định bảo vệ dữ liệu cá nhân',
      ],
      documents: [
        'Báo cáo sự cố tấn công mạng / vi phạm quy định bảo vệ dữ liệu cá nhân',
        'Log hệ thống, file thông điệp đòi tiền chuộc và thông tin hạ tầng máy chủ bị ảnh hưởng',
      ],
      explanation:
        'Rất dễ dính bẫy chọn Bộ KH&CN! Sau đợt tinh gọn 01/03/2025, Bộ KH&CN chỉ tiếp nhận mảng viễn thông/bưu chính/hạ tầng số từ Bộ TT&TT cũ, còn toàn bộ nhiệm vụ quản lý nhà nước về AN TOÀN THÔNG TIN MẠNG và bảo vệ dữ liệu cá nhân đã chuyển sang Bộ Công an!',
      lawNote2025:
        'Theo Nghị định 02/2025/NĐ-CP (hiệu lực 01/03/2025), Bộ Công an chính thức tiếp nhận nhiệm vụ bảo đảm an toàn thông tin mạng từ Bộ TT&TT cũ.',
    },
    customWrongReactions: {
      BKHCN: {
        npcMood: 'sweat',
        dialogue:
          'Kỹ sư Bộ KH&CN xua tay: "Khoan đã anh Nam! Đúng là tụi em mới nhận mảng Viễn thông và Internet từ Bộ TT&TT cũ, nhưng mảng AN TOÀN THÔNG TIN MẠNG và ứng cứu tấn công mạng thì chuyển sang Bộ Công an từ 01/03/2025 rồi nhé!"',
        badgeTitle: 'Nhầm An Toàn Mạng Với Viễn Thông',
        punchlineTip: 'Từ 01/03/2025: Viễn thông/SIM rác/Tên miền → Bộ KH&CN; An toàn thông tin mạng & dữ liệu cá nhân → Bộ Công an!',
        effectType: 'confetti-oops',
      },
      BCT: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Công Thương nhìn màn hình mã độc: "Cửa hàng điện máy bán hàng thì tụi anh quản thị trường, chứ hacker tống tiền mã hóa máy chủ anh phải gọi gấp đội An ninh mạng Bộ Công an ạ!"',
        badgeTitle: 'Gọi Quản Lý Thị Trường Diệt Virus',
        punchlineTip: 'Tấn công mạng và sự cố an toàn thông tin mạng thuộc Bộ Công an.',
        effectType: 'siren-flash',
      },
    },
    tags: ['an toàn thông tin mạng', 'ransomware', 'cập nhật 2025', 'bẫy luật cũ'],
  },
  {
    id: 18,
    code: 'HS-018',
    chapter: 1,
    title: 'Chủ nhà trọ bịt kín chuồng cọp không có lối thoát nạn, tố cáo PCCC ở đâu?',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Trương Hồng Nhung',
      age: 27,
      job: 'Nhân viên thiết kế đồ họa',
      avatar: '🎨',
      hometown: 'Phường Vĩnh Yên, Tỉnh Phú Thọ',
      currentResidence: 'Phường Khương Đình, TP. Hà Nội',
    },
    situation:
      'Khu nhà trọ 6 tầng nơi chị Nhung thuê ở tầng 5 chỉ có đúng một cầu thang bộ nhỏ xíu, tầng 1 nhồi hơn 40 xe máy và sạc xe điện chằng chịt dây, ban công hàn kín khung sắt chuồng cọp không mở lối thoát nạn nào. Góp ý mãi chủ nhà phớt lờ, chị cần phản ánh vi phạm PCCC tới đâu?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Cảnh sát PCCC & CNCH Công an TP. Hà Nội hoặc Công an phường Khương Đình (hoặc ứng dụng Báo cháy 114)',
      escalationPath: [
        'Gửi phản ánh kèm hình ảnh thực tế qua Công an phường Khương Đình, đường dây nóng Cảnh sát PCCC Công an TP. Hà Nội hoặc Cổng phản ánh địa phương',
        'Lực lượng Cảnh sát PCCC & CNCH phối hợp UBND phường kiểm tra đột xuất điều kiện an toàn cháy nổ',
        'Lập biên bản xử phạt, yêu cầu chủ nhà mở lối thoát nạn thứ hai, ngăn cháy khu để xe hoặc tạm đình chỉ hoạt động',
      ],
      documents: [
        'Hình ảnh/video chụp thực trạng cầu thang, khu vực sạc xe và khung sắt bịt lối thoát nạn',
        'Địa chỉ cụ thể của khu nhà trọ và thông tin liên hệ người phản ánh (được giữ bí mật nếu yêu cầu)',
      ],
      explanation:
        'Kiểm tra an toàn phòng cháy chữa cháy, xử phạt vi phạm PCCC tại nhà trọ, chung cư mini và cưỡng chế khắc phục lối thoát nạn thuộc thẩm quyền của Bộ Công an (lực lượng Cảnh sát PCCC & CNCH).',
    },
    tags: ['PCCC', 'nhà trọ', 'an toàn cháy nổ'],
  },
  {
    id: 19,
    code: 'HS-019',
    chapter: 1,
    title: 'Mở quán lẩu nướng 3 tầng muốn xin thẩm duyệt, kiểm tra điều kiện PCCC',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đinh Công Minh',
      age: 39,
      job: 'Chủ quán ăn gia đình',
      avatar: '🍲',
      hometown: 'Phường Bắc Giang, Tỉnh Bắc Ninh',
      currentResidence: 'Phường Bắc Giang, Tỉnh Bắc Ninh',
    },
    situation:
      'Anh Minh thuê lại căn nhà phố 3 tầng có tổng diện tích sàn lớn để cải tạo thành quán lẩu nướng dùng hệ thống bếp gas công nghiệp. Anh muốn làm đúng luật ngay từ đầu, xin hướng dẫn và kiểm tra nghiệm thu điều kiện an toàn PCCC ở cơ quan nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Cảnh sát PCCC & CNCH — Công an tỉnh Bắc Ninh (nộp trực tuyến qua Cổng DVC Bộ Công an)',
      escalationPath: [
        'Nộp hồ sơ đề nghị thẩm định/kiểm tra điều kiện PCCC qua Cổng DVC Bộ Công an hoặc Trung tâm Phục vụ hành chính công tỉnh',
        'Bố trí bình chữa cháy, hệ thống báo cháy, lối thoát nạn, hệ thống van khóa gas an toàn và hồ sơ quản lý PCCC',
        'Phòng Cảnh sát PCCC & CNCH kiểm tra thực tế và cấp văn bản nghiệm thu/xác nhận đủ điều kiện an toàn PCCC',
      ],
      documents: [
        'Bản vẽ mặt bằng bố trí hệ thống PCCC, lối thoát nạn và khu vực bếp gas',
        'Giấy đăng ký kinh doanh và phương án chữa cháy cơ sở',
      ],
      explanation:
        'Công tác thẩm định thiết kế, nghiệm thu và quản lý an toàn PCCC đối với quán ăn, nhà hàng, cơ sở kinh doanh dịch vụ thuộc thẩm quyền của Bộ Công an (Cảnh sát PCCC & CNCH).',
    },
    tags: ['PCCC', 'quán ăn', 'kinh doanh'],
  },
  {
    id: 20,
    code: 'HS-020',
    chapter: 1,
    title: 'Gia đình muốn đưa con trai đi cai nghiện ma túy tự nguyện',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Bà Đặng Thị Huệ',
      age: 61,
      job: 'Hưu trí ngành dệt may',
      avatar: '👵',
      hometown: 'Phường Nam Định, Tỉnh Ninh Bình',
      currentResidence: 'Phường Nam Định, Tỉnh Ninh Bình',
    },
    situation:
      'Phát hiện cậu con trai 25 tuổi dính vào ma túy đá, bà Huệ đau lòng nhưng mừng vì con chịu hợp tác đồng ý đi cai nghiện tự nguyện. Hàng xóm bảo "mang đơn sang Sở Lao động hay Sở Y tế" — nhưng từ tháng 3/2025, cơ quan nào quản lý trực tiếp việc đăng ký và cơ sở cai nghiện ma túy?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Công an phường Nam Định (nơi cư trú) để được hướng dẫn đăng ký cai nghiện ma túy tự nguyện và chuyển cơ sở cai nghiện thuộc Công an tỉnh',
      escalationPath: [
        'Gia đình và người nghiện đến Công an xã/phường nơi cư trú khai báo tình trạng sử dụng ma túy và đăng ký cai nghiện tự nguyện',
        'Công an xã/phường tiếp nhận hồ sơ, phối hợp xác định tình trạng nghiện và lập quyết định/hướng dẫn vào cơ sở cai nghiện',
        'Thực hiện quy trình cắt cơn, phục hồi tại Cơ sở cai nghiện ma túy công lập trực thuộc Công an tỉnh Ninh Bình',
      ],
      documents: [
        'Đơn đăng ký cai nghiện ma túy tự nguyện',
        'Thẻ Căn cước của người đăng ký cai nghiện và người thân đi cùng',
      ],
      explanation:
        'Cập nhật cực quan trọng năm 2025! Trước đây cai nghiện ma túy do Bộ LĐ-TB&XH quản lý, nhưng từ ngày 01/03/2025 toàn bộ nhiệm vụ quản lý nhà nước về cai nghiện ma túy, các cơ sở cai nghiện công lập và quản lý sau cai nghiện đã chuyển về Bộ Công an (không chuyển sang Bộ Nội vụ hay Bộ Y tế).',
      lawNote2025:
        'Theo Nghị định 02/2025/NĐ-CP (từ 01/03/2025), Bộ Công an tiếp nhận chức năng quản lý nhà nước về cai nghiện ma túy và quản lý sau cai nghiện từ Bộ LĐ-TB&XH cũ.',
    },
    customWrongReactions: {
      BYT: {
        npcMood: 'awkward',
        dialogue:
          'Bác sĩ Sở Y tế nhẹ nhàng giải thích: "Bên Y tế nhận mảng Bảo trợ xã hội và hỗ trợ y tế cắt cơn/điều trị thay thế Methadone thôi bác ơi! Còn đầu mối quản lý nhà nước về cai nghiện ma túy và các cơ sở cai nghiện từ 01/03/2025 đã giao hẳn cho Bộ Công an rồi ạ!"',
        badgeTitle: 'Nhầm Đầu Mối Cai Nghiện 2025',
        punchlineTip: 'Từ 01/03/2025, quản lý cai nghiện ma túy chuyển về Bộ Công an (không phải Bộ Y tế hay Bộ Nội vụ).',
        effectType: 'sweat-drop',
      },
      BNV: {
        npcMood: 'facepalm',
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu: "Đúng là tụi cháu tiếp nhận mảng Lao động — Việc làm từ Bộ LĐ-TB&XH cũ, nhưng mảng cai nghiện ma túy được tách chuyển thẳng sang Bộ Công an từ tháng 3/2025 rồi bác Huệ ơi!"',
        badgeTitle: 'Tưởng Nội Vụ Ôm Trọn LĐ-TB&XH',
        punchlineTip: 'LĐ-TB&XH cũ chia tách: Việc làm → BNV; Bảo trợ/Trẻ em → BYT; Trường nghề → BGDDT; Cai nghiện ma túy → BCA!',
        effectType: 'confetti-oops',
      },
    },
    tags: ['cai nghiện ma túy', 'cập nhật 2025', 'bẫy luật cũ'],
  },
  {
    id: 21,
    code: 'HS-021',
    chapter: 1,
    title: 'Hành khách gây rối, đe dọa "có bom" ngay tại khu vực soi chiếu sân bay',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Chị Võ Thùy Dương',
      age: 30,
      job: 'Nhân viên mặt đất cảng hàng không',
      avatar: '✈️',
      hometown: 'Phường Tân Sơn Nhất, TP. Hồ Chí Minh',
      currentResidence: 'Phường Tân Sơn Nhất, TP. Hồ Chí Minh',
      incidentLocation: 'Cảng hàng không quốc tế Tân Sơn Nhất, TP. Hồ Chí Minh',
    },
    situation:
      'Tại khu vực kiểm tra soi chiếu hành lý xách tay, một hành khách nam lớn tiếng cãi vã rồi buông lời đùa ác ý "trong vali có bom đấy, coi chừng nổ". Theo cơ cấu mới áp dụng từ 01/03/2025, lực lượng bảo đảm an ninh hàng không trực tiếp khống chế, lập biên bản xử lý vụ việc này thuộc Bộ nào?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Lực lượng An ninh hàng không (Trung tâm An ninh hàng không quốc gia / Công an cửa khẩu hàng không — Bộ Công an)',
      escalationPath: [
        'Lực lượng An ninh hàng không tại chỗ lập tức kích hoạt phương án khẩn nguy, tách hành khách và kiểm tra an ninh toàn bộ hành lý/chuyến bay',
        'Đưa đối tượng về phòng trực ban Công an cửa khẩu hàng không lấy lời khai, lập biên bản',
        'Xử phạt vi phạm hành chính mức rất nặng, áp dụng lệnh cấm bay hoặc truy cứu trách nhiệm hình sự nếu gây hậu quả nghiêm trọng',
      ],
      documents: [
        'Biên bản sự việc của lực lượng An ninh hàng không và tổ bay/nhân viên mặt đất',
        'Trích xuất camera khu vực soi chiếu và thẻ lên tàu bay của hành khách',
      ],
      explanation:
        'Cập nhật lớn từ 01/03/2025! Nhiệm vụ bảo đảm AN NINH HÀNG KHÔNG đã chuyển giao từ Bộ Giao thông vận tải cũ sang Bộ Công an (không chuyển sang Bộ Xây dựng sau khi hợp nhất GTVT + Xây dựng).',
      lawNote2025:
        'Theo Nghị định 02/2025/NĐ-CP (hiệu lực 01/03/2025), Bộ Công an chính thức tiếp nhận nhiệm vụ quản lý nhà nước và cung cấp dịch vụ bảo đảm an ninh hàng không.',
    },
    customWrongReactions: {
      BXD: {
        npcMood: 'sweat',
        dialogue:
          'Kỹ sư Bộ Xây dựng vẫy tay: "Hợp nhất Bộ GTVT sang tụi mình đúng là có mảng hạ tầng sân bay với vận tải hàng không, nhưng riêng lực lượng AN NINH HÀNG KHÔNG soi chiếu, bắt kẻ tung tin có bom đã chuyển sang Bộ Công an từ 01/03/2025 rồi nhé!"',
        badgeTitle: 'Nhầm An Ninh Bay Với Xây Dựng',
        punchlineTip: 'Từ 01/03/2025, An ninh hàng không và GPLX tách khỏi GTVT sang thẳng Bộ Công an!',
        effectType: 'whistle-shake',
      },
      BQP: {
        npcMood: 'salute',
        dialogue:
          'Chiến sĩ trực ban nghiêm trang: "Bầu trời quân sự với cấp phép bay flycam thì bên Quốc phòng tụi tôi lo, còn kiểm soát an ninh hành khách ở nhà ga sân bay dân dụng là nhiệm vụ mới của Bộ Công an đồng chí nhé!"',
        badgeTitle: 'Điều Quân Đội Ra Cổng Soi Chiếu',
        punchlineTip: 'An ninh hàng không tại sân bay dân dụng thuộc Bộ Công an từ 01/03/2025.',
        effectType: 'megaphone',
      },
    },
    tags: ['an ninh hàng không', 'sân bay', 'cập nhật 2025', 'bẫy luật cũ'],
  },
  {
    id: 22,
    code: 'HS-022',
    chapter: 1,
    title: 'Tỉnh quê cũ sáp nhập vào tỉnh mới, CCCD và hộ chiếu còn hạn có phải đổi?',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chú Phạm Ngọc Sơn',
      age: 49,
      job: 'Tài xế xe tải đường dài',
      avatar: '🚛',
      hometown: 'Xã Kiến Xương, Tỉnh Hưng Yên (trước sáp nhập thuộc Thái Bình)',
      currentResidence: 'Xã Kiến Xương, Tỉnh Hưng Yên',
    },
    situation:
      'Sau khi quê cũ sáp nhập địa giới hành chính theo phương án 34 tỉnh/TP và bỏ cấp huyện năm 2025, chú Sơn thấy thẻ CCCD và hộ chiếu vẫn ghi tên tỉnh, huyện cũ nên lo cuống quýt sợ ra sân bay hay giao dịch ngân hàng bị từ chối. Chú muốn hỏi cơ quan quản lý giấy tờ tùy thân nào chịu trách nhiệm giải đáp và cấp đổi (nếu chú tự nguyện muốn đổi)?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Không bắt buộc phải đổi! Hệ thống VNeID của Bộ Công an tự cập nhật địa chỉ mới; nếu tự nguyện muốn đổi thẻ vật lý thì làm tại Công an xã/phường hoặc Công an tỉnh',
      escalationPath: [
        'Mở ứng dụng VNeID kiểm tra — thông tin quê quán/nơi cư trú được hệ thống Bộ Công an tự động đồng bộ theo đơn vị hành chính mới',
        'Tiếp tục dùng bình thường thẻ CCCD và hộ chiếu cũ cho đến hết thời hạn ghi trên thẻ',
        'Chỉ khi có nhu cầu đổi mới tự nguyện mới đăng ký đổi thẻ Căn cước/hộ chiếu qua VNeID hoặc cơ quan Công an (miễn lệ phí khi đổi do thay đổi địa giới hành chính)',
      ],
      documents: [
        'Không cần giấy tờ gì nếu vẫn dùng tiếp thẻ còn hạn',
        'Nếu tự nguyện đổi mới: Thẻ CCCD/Hộ chiếu cũ và tài khoản VNeID',
      ],
      explanation:
        'Theo Nghị quyết 190/2025/QH15 và hướng dẫn của Bộ Công an: Mọi CCCD, Thẻ Căn cước, Hộ chiếu đã cấp trước khi sáp nhập tỉnh/xã VẪN CÓ GIÁ TRỊ SỬ DỤNG BÌNH THƯỜNG đến hết hạn, người dân KHÔNG bắt buộc phải đi đổi. Cơ quan quản lý dữ liệu và cấp đổi tự nguyện là Bộ Công an.',
      lawNote2025:
        'Sắp xếp còn 34 tỉnh/TP và chính quyền 2 cấp từ 01/07/2025: giấy tờ cũ còn hạn vẫn nguyên giá trị; việc điều chỉnh địa chỉ hành chính trên VNeID được Bộ Công an cập nhật tự động.',
    },
    customWrongReactions: {
      BNV: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Sở Nội vụ bật cười: "Đúng là Bộ Nội vụ tham mưu đề án sáp nhập tỉnh xã, nhưng thẻ Căn cước với hộ chiếu của chú do Bộ Công an quản lý và tự cập nhật trên VNeID! Mà thẻ còn hạn chú cứ xài bình thường, đừng tốn công xếp hàng nhé!"',
        badgeTitle: 'Tới Sở Nội Vụ Đòi Đổi Thẻ Căn Cước',
        punchlineTip: 'Sáp nhập tỉnh do BNV tham mưu địa giới, nhưng CCCD/Hộ chiếu vẫn do Bộ Công an quản lý — và KHÔNG bắt buộc đổi khi còn hạn!',
        effectType: 'confetti-oops',
      },
      BTP: {
        npcMood: 'awkward',
        dialogue:
          'Công chức Tư pháp lắc đầu: "Giấy tờ cũ còn hạn vẫn dùng ngon ơ chú ơi, không cần đi đính chính hộ tịch gì đâu! Còn nếu chú thích đổi thẻ Căn cước in tên tỉnh mới thì sang cơ quan Công an làm miễn phí nhé!"',
        badgeTitle: 'Đi Cải Chính Hộ Tịch Vì Sáp Nhập Tỉnh',
        punchlineTip: 'Giấy tờ tùy thân (CCCD, Hộ chiếu) thuộc Bộ Công an và không bắt buộc đổi khi sáp nhập tỉnh.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['sáp nhập tỉnh', 'CCCD', 'hộ chiếu', 'cập nhật 2025'],
  },
  {
    id: 23,
    code: 'HS-023',
    chapter: 1,
    title: 'Mua nhà cũ nhưng chủ cũ không chịu cắt khẩu, muốn xóa thường trú của họ',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lê Tấn Phát',
      age: 37,
      job: 'Kỹ sư xây dựng dân dụng',
      avatar: '🏠',
      hometown: 'Phường Biên Hòa, Tỉnh Đồng Nai',
      currentResidence: 'Phường Biên Hòa, Tỉnh Đồng Nai',
    },
    situation:
      'Anh Phát đã mua đứt căn nhà phố và sang tên Sổ đỏ đầy đủ hơn 1 năm nay, nhưng gia đình chủ nhà cũ chuyển đi nơi khác vẫn cố tình không chuyển hộ khẩu, khiến giấy báo nợ tín dụng cứ gửi về địa chỉ nhà anh liên tục. Anh phải nộp đơn yêu cầu xóa đăng ký thường trú của chủ cũ ở đâu?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường Biên Hòa (nơi có căn nhà anh Phát đã mua)',
      escalationPath: [
        'Chủ sở hữu nhà mới nộp hồ sơ đề nghị xóa đăng ký thường trú của chủ cũ tại Công an phường hoặc qua Cổng DVC BCA',
        'Cung cấp Sổ đỏ đã sang tên và chứng minh chủ cũ đã chuyển quyền sở hữu hợp pháp hơn 12 tháng không còn ở tại nhà',
        'Công an phường xác minh thực tế và thực hiện thủ tục xóa đăng ký thường trú của chủ nhà cũ khỏi địa chỉ căn nhà',
      ],
      documents: [
        'Tờ khai thay đổi thông tin cư trú CT01 (nêu rõ đề nghị xóa đăng ký thường trú)',
        'Bản sao Sổ đỏ / Giấy chứng nhận quyền sở hữu nhà ở đứng tên chủ mới',
        'Hợp đồng mua bán nhà có công chứng',
      ],
      explanation:
        'Theo Luật Cư trú, người đã bán nhà và không được chủ mới đồng ý cho giữ thường trú sau 12 tháng kể từ ngày chuyển quyền sở hữu sẽ thuộc diện bị xóa đăng ký thường trú. Chủ nhà mới nộp đề nghị tại Công an xã/phường nơi có nhà (Bộ Công an).',
    },
    tags: ['xóa thường trú', 'mua nhà cũ', 'cư trú'],
  },
  {
    id: 24,
    code: 'HS-024',
    chapter: 1,
    title: 'Mất hộ chiếu và ví tiền khi đang du lịch tự túc ở Osaka (Nhật Bản)',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Nguyễn Khánh Linh',
      age: 25,
      job: 'Biên tập viên nội dung số',
      avatar: '🧳',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Ba Đình, TP. Hà Nội',
      incidentLocation: 'Thành phố Osaka, Nhật Bản',
    },
    situation:
      'Ngày thứ 4 đi du lịch tự túc ở Nhật Bản, Linh để quên túi đeo chéo trên tàu điện ở Osaka, mất sạch hộ chiếu gốc mà 3 ngày nữa đến giờ bay về Hà Nội. Sau khi ra đồn cảnh sát Nhật xin giấy xác nhận mất đồ, Linh phải liên hệ cơ quan nào của Việt Nam để xin cấp giấy thông hành hồi hương?',
    primaryAgencies: ['BNG'],
    routing: {
      level: 'NUOC_NGOAI',
      locationRule: 'NUOC_NGOAI',
      firstStop: 'Tổng Lãnh sự quán Việt Nam tại Osaka (hoặc Đại sứ quán Việt Nam tại Tokyo — Bộ Ngoại giao) / Tổng đài Bảo hộ công dân +84 981 84 84 84',
      escalationPath: [
        'Trình báo ngay đồn cảnh sát địa phương ở Osaka để lấy Giấy xác nhận mất hộ chiếu (Lost Property Report)',
        'Mang giấy xác nhận mất, ảnh chụp hộ chiếu/CCCD (trong điện thoại) và ảnh thẻ đến Tổng Lãnh sự quán Việt Nam tại Osaka',
        'Tổng Lãnh sự quán xác minh nhân thân và cấp Hộ chiếu phổ thông rút gọn (hoặc Giấy thông hành) để bay thẳng về Việt Nam',
      ],
      documents: [
        'Giấy xác nhận trình báo mất hộ chiếu của cảnh sát Nhật Bản',
        'Ảnh chụp trang thông tin hộ chiếu cũ, CCCD hoặc thông tin trên VNeID',
        '2 ảnh chân dung 4x6 nền trắng và vé máy bay khứ hồi',
      ],
      explanation:
        'Công dân Việt Nam gặp sự cố mất hộ chiếu, tai nạn hoặc cần bảo hộ khi đang ở nước ngoài phải liên hệ Cơ quan đại diện ngoại giao Việt Nam ở nước sở tại (Đại sứ quán / Tổng Lãnh sự quán) trực thuộc Bộ Ngoại giao.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Xuất nhập cảnh gọi video từ Hà Nội: "Em đang tận bên Osaka thì làm sao anh phát hộ chiếu qua bưu điện sang Nhật kịp trong 3 ngày! Ra ngay Tổng Lãnh sự quán Việt Nam thuộc Bộ Ngoại giao ở Osaka xin hộ chiếu rút gọn về nước nhé!"',
        badgeTitle: 'Ship Hộ Chiếu Qua Nhật Trong Đêm',
        punchlineTip: 'Mất hộ chiếu ở nước ngoài → gặp Đại sứ quán / Tổng Lãnh sự quán VN (Bộ Ngoại giao)!',
        effectType: 'paper-fly',
      },
    },
    tags: ['mất hộ chiếu ở nước ngoài', 'bảo hộ công dân', 'lãnh sự'],
  },
  {
    id: 25,
    code: 'HS-025',
    chapter: 1,
    title: 'Ra phường làm giấy tờ bị cán bộ Một cửa đòi nộp thêm "sổ hộ khẩu giấy"',
    difficulty: 'basic',
    persona: {
      name: 'Chị Hồ Thị Mai',
      age: 32,
      job: 'Nhân viên hành chính nhân sự',
      avatar: '📋',
      hometown: 'Phường Vinh Phú, Tỉnh Nghệ An',
      currentResidence: 'Phường Vinh Phú, Tỉnh Nghệ An',
    },
    situation:
      'Chị Mai mang thẻ Căn cước và mở sẵn VNeID mức 2 ra Trung tâm Phục vụ hành chính công cấp phường làm thủ tục, nhưng cán bộ tiếp nhận nhất quyết từ chối hồ sơ, bắt chị phải đi phô-tô "sổ hộ khẩu giấy cũ" và tự nộp thêm giấy xác nhận ngoài danh mục pháp luật quy định. Chị muốn gửi Phản ánh — Kiến nghị chính thức về hành vi đòi giấy tờ sai quy định này ở đâu?',
    primaryAgencies: ['VPCP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn — mục Phản ánh kiến nghị) hoặc Tổng đài 1800 1096 do Văn phòng Chính phủ vận hành',
      escalationPath: [
        'Đăng nhập dichvucong.gov.vn bằng VNeID → chọn mục Phản ánh kiến nghị → Gửi phản ánh về thủ tục hành chính',
        'Nêu rõ tên cơ quan, thời điểm, loại thủ tục và yêu cầu sai quy định của cán bộ Một cửa (đính kèm phiếu hẹn/bằng chứng nếu có)',
        'Văn phòng Chính phủ phân luồng tự động về UBND tỉnh/cơ quan chủ quản buộc trả lời công khai đúng hạn trên hệ thống',
      ],
      documents: [
        'Tài khoản VNeID đăng nhập Cổng Dịch vụ công Quốc gia',
        'Thông tin cụ thể về thủ tục, tên bộ phận Một cửa và ảnh chụp phiếu yêu cầu bổ sung hồ sơ (nếu có)',
      ],
      explanation:
        'Phản ánh, kiến nghị về quy định hành chính rườm rà, cán bộ Một cửa đòi thêm giấy tờ ngoài quy định (như đòi sổ hộ khẩu giấy đã bỏ) hoặc chậm trả kết quả không xin lỗi được tiếp nhận tập trung trên Cổng Dịch vụ công Quốc gia do Văn phòng Chính phủ quản lý.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Chiến sĩ trực ban gãi đầu: "Ôi đúng là sổ hộ khẩu giấy bên Công an tụi em đã bỏ từ lâu rồi, nhưng phản ánh cán bộ Một cửa làm sai quy trình hành chính chị gửi lên mục Phản ánh — Kiến nghị trên Cổng DVCQG của Văn phòng Chính phủ mới bị chấm điểm KPI trực tiếp chị ạ!"',
        badgeTitle: 'Báo 113 Vì Cán Bộ Hỏi Hộ Khẩu',
        punchlineTip: 'Phản ánh cán bộ Một cửa đòi giấy tờ ngoài quy định → Cổng DVCQG (Văn phòng Chính phủ).',
        effectType: 'megaphone',
      },
      TTCP: {
        npcMood: 'sweat',
        dialogue:
          'Thanh tra viên ghi chú: "Nếu cán bộ vòi tiền phong bì bôi trơn hay có dấu hiệu tham nhũng thì nộp đơn tố cáo sang Thanh tra tụi tôi, còn phản ánh đòi thêm giấy tờ sai quy trình Một cửa thì chị bấm thẳng lên Cổng DVCQG của Văn phòng Chính phủ xử lý cực nhanh!"',
        badgeTitle: 'Dùng Đại Bác Thanh Tra Bắn Lỗi Một Cửa',
        punchlineTip: 'Phản ánh quy trình, đòi giấy tờ ngoài quy định → Cổng DVCQG (VPCP); tố cáo tham nhũng, vòi tiền → Thanh tra (TTCP).',
        effectType: 'stamp-reject',
      },
    },
    tags: ['Một cửa', 'phản ánh kiến nghị', 'DVCQG', 'sổ hộ khẩu giấy'],
  },
  {
    id: 26,
    code: 'HS-026',
    chapter: 1,
    title: 'Xin Phiếu Lý lịch tư pháp số 2 và chứng nhận lãnh sự để đi làm ở Đức',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Bạn Lương Thế Anh',
      age: 27,
      job: 'Điều dưỡng viên chuẩn bị xuất khẩu lao động Đức',
      avatar: '🩺',
      hometown: 'Phường Phan Thiết, Tỉnh Lâm Đồng',
      currentResidence: 'Phường Bến Thành, TP. Hồ Chí Minh',
    },
    situation:
      'Thế Anh trúng tuyển chương trình điều dưỡng viên tại Đức. Đại sứ quán Đức yêu cầu nộp Phiếu Lý lịch tư pháp số 2 bản mới nhất của Việt Nam, ĐỒNG THỜI tờ phiếu đó phải có tem Chứng nhận lãnh sự của Việt Nam thì mới hợp lệ để mang sang Berlin sử dụng. Thế Anh phải đi qua 2 cơ quan nào theo đúng luật 2025?',
    primaryAgencies: ['BCA', 'BNG'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Bước 1: Xin Phiếu Lý lịch tư pháp số 2 tại Bộ Công an (qua VNeID / Phòng Hồ sơ nghiệp vụ Công an tỉnh) → Bước 2: Chứng nhận lãnh sự tại Sở Ngoại vụ TP.HCM / Cục Lãnh sự (Bộ Ngoại giao)',
      escalationPath: [
        'Nộp hồ sơ xin cấp Phiếu Lý lịch tư pháp số 2 bản giấy tại Phòng Hồ sơ nghiệp vụ Công an tỉnh/TP (hoặc đăng ký qua VNeID chọn nhận bản giấy có dấu đỏ)',
        'Mang bản gốc Phiếu LLTP số 2 tới Cục Lãnh sự (Hà Nội) hoặc Sở Ngoại vụ TP. Hồ Chí Minh (Bộ Ngoại giao) để dán tem Chứng nhận lãnh sự',
        'Sau khi có tem Chứng nhận lãnh sự của Bộ Ngoại giao VN, mang đi hợp pháp hóa tiếp tại Đại sứ quán/Tổng Lãnh sự quán Đức',
      ],
      documents: [
        'Tài khoản VNeID mức 2 / Thẻ Căn cước (cho bước xin Phiếu LLTP số 2)',
        'Bản gốc Phiếu LLTP số 2 có dấu đỏ và tờ khai chứng nhận lãnh sự LS/HPH-2012/TK (cho bước Bộ Ngoại giao)',
      ],
      explanation:
        'Hồ sơ liên ngành kinh điển sau 01/03/2025: Bước 1 xin Phiếu Lý lịch tư pháp số 2 thuộc thẩm quyền mới của Bộ Công an (không còn là Sở Tư pháp); Bước 2 dán tem Chứng nhận lãnh sự để giấy tờ Việt Nam có giá trị mang ra nước ngoài thuộc thẩm quyền Bộ Ngoại giao.',
      lawNote2025:
        'Từ 01/03/2025 (NĐ 02/2025/NĐ-CP), Phiếu Lý lịch tư pháp do Bộ Công an cấp; kết hợp Chứng nhận lãnh sự của Bộ Ngoại giao để sử dụng ở nước ngoài.',
    },
    tags: ['liên ngành', 'Lý lịch tư pháp', 'chứng nhận lãnh sự', 'cập nhật 2025'],
  },
  {
    id: 27,
    code: 'HS-027',
    chapter: 1,
    title: 'Kỹ sư người Nhật sang làm việc 2 năm: xin Giấy phép lao động & Thẻ tạm trú',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Vũ Minh Châu',
      age: 31,
      job: 'Trưởng nhóm nhân sự công ty sản xuất linh kiện',
      avatar: '👩‍💼',
      hometown: 'Phường Kinh Bắc, Tỉnh Bắc Ninh',
      currentResidence: 'Phường Kinh Bắc, Tỉnh Bắc Ninh',
    },
    situation:
      'Nhà máy tại Bắc Ninh mới tuyển một kỹ sư tự động hóa người Nhật Bản sang làm việc dài hạn 2 năm. Để chuyên gia này vừa được làm việc hợp pháp vừa được cấp Thẻ tạm trú (TRC) ở lại Việt Nam 2 năm, chị Châu phải làm thủ tục ở 2 cơ quan nào theo bộ máy mới 2025?',
    primaryAgencies: ['BNV', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Bước 1: Xin Giấy phép lao động (Work Permit) tại Sở Nội vụ tỉnh Bắc Ninh (Bộ Nội vụ) → Bước 2: Xin Thẻ tạm trú (TRC) tại Phòng QLXNC Công an tỉnh Bắc Ninh (Bộ Công an)',
      escalationPath: [
        'Doanh nghiệp nộp báo cáo nhu cầu sử dụng lao động nước ngoài và hồ sơ xin cấp Giấy phép lao động tại Sở Nội vụ (hoặc Ban quản lý KCN theo ủy quyền)',
        'Sau khi có Giấy phép lao động, công ty bảo lãnh nộp hồ sơ xin cấp Thẻ tạm trú ký hiệu LĐ2 tại Phòng QLXNC Công an tỉnh Bắc Ninh',
        'Kỹ sư nhận Thẻ tạm trú thời hạn tối đa 2 năm theo thời hạn Giấy phép lao động',
      ],
      documents: [
        'Bằng đại học, xác nhận kinh nghiệm làm việc (đã hợp pháp hóa lãnh sự), giấy khám sức khỏe và Lý lịch tư pháp',
        'Giấy phép lao động bản gốc, hộ chiếu gốc, mẫu NA6/NA8 và xác nhận khai báo tạm trú',
      ],
      explanation:
        'Chuyên gia nước ngoài làm việc dài hạn cần đủ 2 "chìa khóa": (1) Giấy phép lao động (Work Permit) — từ 2025 chuyển từ Sở LĐ-TB&XH cũ sang Sở Nội vụ thuộc Bộ Nội vụ; và (2) Thẻ tạm trú do Phòng QLXNC thuộc Bộ Công an cấp.',
      lawNote2025:
        'Từ 2025, mảng quản lý lao động nước ngoài và cấp Work Permit chuyển từ Bộ LĐ-TB&XH cũ sang Bộ Nội vụ (Sở Nội vụ).',
    },
    tags: ['liên ngành', 'Work Permit', 'Thẻ tạm trú', 'người nước ngoài', 'cập nhật 2025'],
  },
  {
    id: 28,
    code: 'HS-028',
    chapter: 1,
    title: 'Mở homestay 5 tầng: đăng ký kinh doanh và xin chứng nhận ANTT, PCCC',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Hải Đăng',
      age: 34,
      job: 'Chủ đầu tư mô hình homestay',
      avatar: '🏨',
      hometown: 'Phường Hội An, TP. Đà Nẵng',
      currentResidence: 'Phường Hội An, TP. Đà Nẵng',
    },
    situation:
      'Anh Đăng cải tạo căn nhà 5 tầng 12 phòng tại Hội An thành homestay đón khách du lịch dưới hình thức Hộ kinh doanh cá thể. Trước khi mở cửa đón khách ngủ qua đêm hợp pháp, anh bắt buộc phải hoàn thiện hồ sơ ở 2 ngành cơ quan nào?',
    primaryAgencies: ['BTC', 'BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Bước 1: Đăng ký Hộ kinh doanh tại UBND phường Hội An (chuyên môn Bộ Tài chính) → Bước 2: Xin Giấy chứng nhận đủ điều kiện ANTT & thẩm định PCCC tại cơ quan Công an (Bộ Công an)',
      escalationPath: [
        'Nộp hồ sơ đăng ký thành lập Hộ kinh doanh dịch vụ lưu trú tại UBND phường Hội An (thẩm quyền mới cấp xã từ 01/07/2025, chuyên môn thuộc Bộ Tài chính sau khi hợp nhất Bộ KH&ĐT)',
        'Hoàn thiện trang bị PCCC và nộp hồ sơ xin Giấy chứng nhận đủ điều kiện về an ninh, trật tự (ANTT) và xác nhận PCCC tại Công an TP. Đà Nẵng / Công an phường theo phân cấp',
        'Đăng ký tài khoản phần mềm ASM để thực hiện thông báo lưu trú cho khách mỗi đêm',
      ],
      documents: [
        'Giấy đề nghị đăng ký hộ kinh doanh, CCCD và hợp đồng thuê/quyền sử dụng nhà',
        'Bản sao Giấy chứng nhận ĐKHKD, bản khai lý lịch người đứng đầu cơ sở và hồ sơ phương án PCCC',
      ],
      explanation:
        'Kinh doanh dịch vụ lưu trú (homestay, nhà nghỉ, khách sạn) là ngành nghề kinh doanh có điều kiện: phải vừa đăng ký kinh doanh/mã số thuế (ngành Bộ Tài chính sau khi sáp nhập Bộ KH&ĐT), vừa có Giấy chứng nhận đủ điều kiện về An ninh trật tự & PCCC do Bộ Công an cấp.',
      lawNote2025:
        'Từ 2025, đăng ký doanh nghiệp & hộ kinh doanh thuộc ngành Bộ Tài chính (hợp nhất Bộ KH&ĐT); từ 01/07/2025 bỏ cấp huyện nên đăng ký Hộ kinh doanh nộp tại UBND cấp xã.',
    },
    tags: ['liên ngành', 'homestay', 'ANTT', 'PCCC', 'hộ kinh doanh', 'cập nhật 2025'],
  },
  {
    id: 29,
    code: 'HS-029',
    chapter: 1,
    title: 'Bị cuộc gọi SIM rác giả danh công an đe dọa lừa chuyển 15 triệu',
    difficulty: 'multi',
    is2025Update: true,
    persona: {
      name: 'Bà Nguyễn Thị Hạnh',
      age: 63,
      job: 'Giáo viên tiểu học về hưu',
      avatar: '👵',
      hometown: 'Phường Hải Dương, TP. Hải Phòng',
      currentResidence: 'Phường Hải Dương, TP. Hải Phòng',
    },
    situation:
      'Một loạt số di động rác gọi dồn dập suốt 2 tiếng giả danh "cán bộ điều tra" dọa bà Hạnh liên quan đường dây rửa tiền, ép chuyển 15 triệu đồng vào "tài khoản tạm giữ". Khi tỉnh ngộ ra mình bị lừa, gia đình bà vừa muốn trình báo tội phạm lừa đảo, vừa muốn phản ánh chặn khóa loạt đầu số SIM rác quấy rối lên tổng đài 156 — 2 việc này thuộc 2 Bộ nào theo cơ cấu 2025?',
    primaryAgencies: ['BCA', 'BKHCN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trình báo tội phạm lừa đảo tại Công an phường Hải Dương / PA05 Công an TP. Hải Phòng (Bộ Công an) VÀ phản ánh SIM rác/cuộc gọi lừa đảo tới Tổng đài 156 / Cục Viễn thông (Bộ Khoa học và Công nghệ)',
      escalationPath: [
        'Bà Hạnh đến Công an phường trình báo vụ việc lừa đảo chiếm đoạt 15 triệu đồng kèm sao kê chuyển khoản',
        'Đồng thời gửi tin nhắn miễn phí theo cú pháp LD [Số điện thoại] [Nội dung] tới đầu số 156 (hoặc gọi 156) để chặn khóa thuê bao SIM rác',
        'Cơ quan Công an điều tra dòng tiền chiếm đoạt; Cục Viễn thông (Bộ KH&CN) phối hợp nhà mạng thu hồi thuê bao vi phạm',
      ],
      documents: [
        'Đơn tố giác tội phạm kèm sao kê ngân hàng có xác nhận',
        'Danh sách các số điện thoại rác đã gọi, thời gian gọi và ảnh chụp lịch sử cuộc gọi',
      ],
      explanation:
        'Điều tra hành vi lừa đảo chiếm đoạt tài sản thuộc Bộ Công an; còn quản lý thuê bao di động, xử lý SIM rác và tiếp nhận phản ánh cuộc gọi rác qua đầu số 156 thuộc mảng Viễn thông — từ 2025 đã chuyển từ Bộ TT&TT cũ sang Bộ Khoa học và Công nghệ!',
      lawNote2025:
        'Từ 2025, Bộ Khoa học và Công nghệ tiếp nhận mảng Viễn thông, đầu số 156 và quản lý SIM từ Bộ TT&TT cũ; còn điều tra lừa đảo qua mạng và ATTN mạng thuộc Bộ Công an.',
    },
    tags: ['liên ngành', 'lừa đảo mạng', 'SIM rác', 'đầu số 156', 'cập nhật 2025'],
  },
  {
    id: 30,
    code: 'HS-030',
    chapter: 1,
    title: 'Chung cư mini xây vượt tầng trái phép lại khóa kín cửa thoát hiểm PCCC',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đặng Quốc Trung',
      age: 31,
      job: 'Kỹ sư cơ khí tự động hóa',
      avatar: '🧑‍🔧',
      hometown: 'Phường Hòa Bình, Tỉnh Phú Thọ',
      currentResidence: 'Phường Thanh Xuân, TP. Hà Nội',
    },
    situation:
      'Tòa nhà chung cư mini cạnh nhà anh Trung chỉ được cấp phép xây 5 tầng nhưng chủ đầu tư cơi nới xây chui lên tận 8 tầng chia 45 phòng cho thuê, lại còn không có cầu thang thoát hiểm ngoài trời và nhồi nhét hàng chục xe máy kín tầng hầm. Anh Trung cùng tổ dân phố muốn tố cáo cả sai phạm xây dựng vượt tầng lẫn vi phạm PCCC nguy hiểm thì gửi tới 2 ngành cơ quan nào?',
    primaryAgencies: ['BXD', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND phường Thanh Xuân / Sở Xây dựng TP. Hà Nội (xử lý xây dựng vượt tầng trái phép — Bộ Xây dựng) VÀ Phòng Cảnh sát PCCC & CNCH Công an TP. Hà Nội (xử lý vi phạm PCCC — Bộ Công an)',
      escalationPath: [
        'Gửi đơn phản ánh kèm hình ảnh công trình xây vượt tầng tới UBND phường Thanh Xuân và Thanh tra/Sở Xây dựng TP. Hà Nội',
        'Đồng thời gửi phản ánh mất an toàn cháy nổ tới Phòng Cảnh sát PCCC & CNCH Công an TP. Hà Nội hoặc Công an phường',
        'Cơ quan quản lý xây dựng lập biên bản cưỡng chế phần xây sai phép; Cảnh sát PCCC đình chỉ hoạt động nếu không bảo đảm điều kiện thoát nạn',
      ],
      documents: [
        'Đơn phản ánh tập thể của cư dân trong ngõ',
        'Ảnh chụp thực tế quy mô số tầng cơi nới và tình trạng bít lối thoát nạn/để xe dưới hầm',
      ],
      explanation:
        'Vi phạm trật tự xây dựng (xây không phép, vượt số tầng so với GPXD) thuộc lĩnh vực quản lý của Bộ Xây dựng (Sở Xây dựng và UBND xã/phường kiểm tra); còn kiểm tra, xử phạt và đình chỉ cơ sở mất an toàn cháy nổ thuộc thẩm quyền Bộ Công an (Cảnh sát PCCC & CNCH).',
    },
    tags: ['liên ngành', 'PCCC', 'xây dựng trái phép', 'chung cư mini'],
  },
];
