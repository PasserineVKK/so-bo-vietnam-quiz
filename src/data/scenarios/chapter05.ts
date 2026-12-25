import type { Scenario } from '../../types/game';

export const CHAPTER_05_SCENARIOS: Scenario[] = [
  {
    id: 121,
    code: 'HS-121',
    chapter: 5,
    title: 'Mở quán bún bò Huế — đăng ký Hộ kinh doanh ở đâu?',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Cô Nguyễn Thị Loan',
      age: 48,
      job: 'Chủ quán bún bò sắp khai trương',
      avatar: '🍜',
      hometown: 'Phường Hương Trà, TP. Huế',
      currentResidence: 'Phường Tân Định, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Tân Định, TP. Hồ Chí Minh',
    },
    situation:
      'Cô Loan vừa thuê được mặt bằng nhỏ ở Phường Tân Định (TP.HCM) để mở quán bún bò Huế gia truyền. Hàng xóm bảo trước kia phải lên UBND quận xin giấy phép Hộ kinh doanh, nay bỏ cấp quận rồi thì cô phải nộp hồ sơ đăng ký Hộ kinh doanh cá thể ở đâu và thuộc ngành Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trung tâm Phục vụ hành chính công UBND Phường Tân Định, TP.HCM (hoặc nộp trực tuyến qua Cổng DVCQG)',
      escalationPath: [
        'Nộp hồ sơ đăng ký Hộ kinh doanh tại Cơ quan ĐKKD cấp xã (thuộc UBND xã/phường nơi đặt địa điểm kinh doanh)',
        'Nhận Giấy chứng nhận đăng ký hộ kinh doanh tích hợp Mã số thuế trong 03 ngày làm việc',
        'Liên hệ Cơ quan Thuế quản lý địa bàn để kê khai thuế ban đầu',
      ],
      documents: [
        'Giấy đề nghị đăng ký hộ kinh doanh (theo mẫu)',
        'Căn cước công dân / VNeID định danh mức 2 của chủ hộ',
        'Hợp đồng thuê mặt bằng hoặc giấy tờ chứng minh quyền sử dụng địa điểm kinh doanh',
      ],
      explanation:
        'Đăng ký Hộ kinh doanh cá thể thuộc lĩnh vực quản lý nhà nước của Bộ Tài chính (sau khi hợp nhất Bộ KH&ĐT vào Bộ Tài chính). Kể từ 01/07/2025 khi vận hành chính quyền địa phương 2 cấp, thẩm quyền cấp Giấy chứng nhận đăng ký Hộ kinh doanh được giao thẳng về UBND cấp xã/phường nơi đặt quán.',
      lawNote2025:
        'Từ 01/07/2025 (NĐ 168/2025/NĐ-CP & mô hình 2 cấp), bỏ cấp huyện nên không còn Phòng Tài chính - Kế hoạch quận/huyện; hồ sơ Hộ kinh doanh chuyển về Cơ quan ĐKKD cấp xã và liên thông thẳng sang mã số thuế.',
    },
    customWrongReactions: {
      BCT: {
        npcMood: 'laughing',
        dialogue:
          'Kiểm soát viên QLTT cười xòa: "Cô Loan ơi, bên Công Thương em kiểm tra niêm yết giá với hàng giả thôi, chứ giấy khai sinh cho cái quán bún bò thì cô cứ ra UBND phường (ngành Tài chính) bấm số đăng ký Hộ kinh doanh nhé!"',
        effectType: 'megaphone',
        badgeTitle: 'Quản Lý Thị Trường Bán Bún',
        punchlineTip: 'Đăng ký kinh doanh thuộc ngành Bộ Tài chính (cấp xã cho Hộ KD, Sở Tài chính cho Doanh nghiệp).',
      },
      BTP: {
        npcMood: 'awkward',
        dialogue:
          'Công chức Tư pháp đẩy kính: "Dạ bên em đăng ký khai sinh cho em bé chứ không khai sinh cho quán bún bò cô ơi! Cô sang quầy Đăng ký kinh doanh cấp xã (hệ thống Bộ Tài chính) ngay bên cạnh nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Khai Sinh Cho Tô Bún Bò',
        punchlineTip: 'Hộ tịch thuộc Tư pháp, còn Hộ kinh doanh cá thể thuộc ngành Bộ Tài chính.',
      },
      BXD: {
        npcMood: 'confused',
        dialogue:
          'Kỹ sư Xây dựng ngơ ngác: "Cô chỉ thuê mặt bằng bán bún chứ có đập tường xây nhà 5 tầng đâu mà sang xin phép bên em? Muốn mở quán hợp pháp thì làm Hộ kinh doanh bên ngành Tài chính nha cô!"',
        effectType: 'paper-fly',
        badgeTitle: 'Xin Phép Xây Nồi Nước Lèo',
        punchlineTip: 'Không sửa kết cấu nhà thì không cần Sở Xây dựng; chỉ cần ĐKKD Hộ kinh doanh.',
      },
    },
    tags: ['ho-kinh-doanh', 'dkkd', 'ubnd-xa', 'luat-2025', 'btc'],
  },
  {
    id: 122,
    code: 'HS-122',
    chapter: 5,
    title: 'Thành lập Công ty TNHH nhưng không thấy Sở KH&ĐT đâu nữa',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trần Minh Khôi',
      age: 31,
      job: 'Kiến trúc sư khởi nghiệp',
      avatar: '📐',
      hometown: 'Phường Nam Định, tỉnh Ninh Bình',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Anh Khôi cùng 2 người bạn góp vốn lập Công ty TNHH Thiết kế Nội thất đặt trụ sở tại TP. Hà Nội. Đọc hướng dẫn cũ trên mạng thấy bảo nộp hồ sơ lên "Sở Kế hoạch và Đầu tư", nhưng tìm trên Cổng dịch vụ công năm 2025 không còn tên Sở này nữa. Anh phải làm thủ tục qua hệ thống của Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Đăng ký kinh doanh — Sở Tài chính TP. Hà Nội (nộp online qua dangkykinhdoanh.gov.vn)',
      escalationPath: [
        'Soạn hồ sơ thành lập doanh nghiệp và nộp trực tuyến trên Cổng thông tin quốc gia về ĐKDN',
        'Phòng Đăng ký kinh doanh (thuộc Sở Tài chính nơi đặt trụ sở) thẩm định và cấp Giấy chứng nhận ĐKDN trong 03 ngày làm việc',
        'Khắc dấu, mở tài khoản ngân hàng, mua chữ ký số và kê khai thuế ban đầu',
      ],
      documents: [
        'Giấy đề nghị đăng ký doanh nghiệp (Công ty TNHH 2 thành viên trở lên)',
        'Điều lệ công ty có chữ ký các thành viên góp vốn',
        'Danh sách thành viên và bản sao CCCD/định danh điện tử của các thành viên',
      ],
      explanation:
        'Từ năm 2025, Bộ Kế hoạch và Đầu tư đã hợp nhất vào Bộ Tài chính; ở địa phương, Sở KH&ĐT cũng hợp nhất vào Sở Tài chính. Vì vậy toàn bộ thủ tục thành lập doanh nghiệp do Phòng Đăng ký kinh doanh thuộc Sở Tài chính giải quyết.',
      lawNote2025:
        'Theo Nghị định 29/2025/NĐ-CP và NĐ 168/2025/NĐ-CP, chức năng đăng ký doanh nghiệp chính thức thuộc Bộ Tài chính và Sở Tài chính các tỉnh/TP.',
    },
    customWrongReactions: {
      BCT: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Sở Công Thương xua tay: "Nghe chữ Công ty thương mại nên nhiều bạn hay chạy nhầm sang đây lắm! Thành lập doanh nghiệp giờ về chung một nhà với Thuế ở Sở Tài chính rồi anh Khôi nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Nhầm Thương Mại Với ĐKKD',
        punchlineTip: 'Thành lập doanh nghiệp nộp Phòng ĐKKD thuộc Sở Tài chính (Bộ Tài chính).',
      },
      BXD: {
        npcMood: 'awkward',
        dialogue:
          'Kỹ sư Sở Xây dựng gãi đầu: "Công ty anh làm nội thất thật, nhưng giấy khai sinh doanh nghiệp phải do Sở Tài chính cấp trước, khi nào xin chứng chỉ năng lực hoạt động xây dựng hãy quay lại gặp em!"',
        effectType: 'paper-fly',
        badgeTitle: 'Chưa Lập Công Ty Đã Xin Chứng Chỉ',
        punchlineTip: 'Mọi loại hình công ty đều đăng ký thành lập tại Sở Tài chính trước.',
      },
    },
    tags: ['thanh-lap-cong-ty', 'dkkd', 'so-tai-chinh', 'hop-nhat-2025', 'btc'],
  },
  {
    id: 123,
    code: 'HS-123',
    chapter: 5,
    title: 'Đổi địa chỉ trụ sở & tăng vốn điều lệ trên Giấy phép kinh doanh',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lê Thu Trang',
      age: 34,
      job: 'Kế toán trưởng công ty vận tải',
      avatar: '📊',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Sơn Trà, TP. Đà Nẵng',
      incidentLocation: 'Phường Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      'Công ty chị Trang vừa chuyển văn phòng sang phường mới và các cổ đông thống nhất tăng vốn điều lệ từ 2 tỷ lên 8 tỷ đồng, đồng thời cập nhật lại địa chỉ hành chính mới trên Giấy chứng nhận đăng ký doanh nghiệp. Chị phải nộp hồ sơ thay đổi ở cơ quan nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cổng thông tin quốc gia về ĐKDN (dangkykinhdoanh.gov.vn) -> Phòng ĐKKD, Sở Tài chính TP. Đà Nẵng',
      escalationPath: [
        'Chốt nghĩa vụ thuế (nếu chuyển địa chỉ khác cơ quan thuế quản lý)',
        'Nộp hồ sơ thay đổi nội dung ĐKDN trực tuyến gửi Phòng ĐKKD — Sở Tài chính nơi đặt trụ sở',
        'Nhận Giấy chứng nhận ĐKDN bản mới và cập nhật thông tin trên hóa đơn điện tử',
      ],
      documents: [
        'Thông báo thay đổi nội dung đăng ký doanh nghiệp',
        'Nghị quyết/Quyết định và biên bản họp Đại hội đồng cổ đông về việc tăng vốn, đổi trụ sở',
        'Văn bản ủy quyền cho người nộp hồ sơ (nếu không phải đại diện pháp luật)',
      ],
      explanation:
        'Mọi thủ tục thay đổi nội dung trên Giấy chứng nhận ĐKDN (tăng giảm vốn, đổi tên, đổi trụ sở, đổi người đại diện, tạm ngừng hay giải thể) đều thuộc thẩm quyền Phòng ĐKKD thuộc Sở Tài chính (ngành Bộ Tài chính).',
      lawNote2025:
        'Việc cập nhật địa chỉ doanh nghiệp do sắp xếp đơn vị hành chính 2 cấp năm 2025 được miễn lệ phí và có thể kết hợp khi doanh nghiệp làm thủ tục thay đổi ĐKDN tại Sở Tài chính.',
    },
    tags: ['doi-giay-phep-kinh-doanh', 'tang-von', 'so-tai-chinh', 'btc'],
  },
  {
    id: 124,
    code: 'HS-124',
    chapter: 5,
    title: 'Xin cấp Giấy chứng nhận đăng ký dự án đầu tư nước ngoài',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Phạm Quốc Bảo',
      age: 38,
      job: 'Trưởng phòng pháp chế dự án FDI',
      avatar: '🏢',
      hometown: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      currentResidence: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      incidentLocation: 'Xã Tiên Du, tỉnh Bắc Ninh',
    },
    situation:
      'Một đối tác Hàn Quốc liên doanh với công ty anh Bảo lập dự án đầu tư xưởng lắp ráp linh kiện điện tử nằm ngoài khu công nghiệp tại tỉnh Bắc Ninh. Trước đây hồ sơ xin cấp Giấy chứng nhận đăng ký đầu tư (IRC) nộp Sở KH&ĐT, vậy nay nộp về cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Tài chính tỉnh Bắc Ninh (Bộ phận Tiếp nhận hồ sơ đầu tư ngoài KCN)',
      escalationPath: [
        'Nộp hồ sơ đề nghị thực hiện dự án đầu tư tại Sở Tài chính nơi triển khai dự án (nếu trong KCN thì nộp Ban Quản lý các KCN tỉnh)',
        'Sở Tài chính lấy ý kiến các sở liên quan về quy hoạch, môi trường, công nghệ',
        'Cấp Giấy chứng nhận đăng ký đầu tư (IRC), sau đó làm tiếp ĐKDN thành lập tổ chức kinh tế',
      ],
      documents: [
        'Văn bản đề nghị thực hiện dự án đầu tư và đề xuất dự án đầu tư',
        'Tài liệu chứng minh năng lực tài chính của nhà đầu tư (báo cáo tài chính / xác nhận số dư)',
        'Hộ chiếu/Giấy phép kinh doanh của nhà đầu tư nước ngoài đã hợp pháp hóa lãnh sự',
      ],
      explanation:
        'Toàn bộ mảng quản lý nhà nước về đầu tư trong nước và đầu tư nước ngoài (FDI) đã chuyển từ Bộ KH&ĐT cũ về Bộ Tài chính. Với dự án nằm ngoài khu công nghiệp, cơ quan tiếp nhận và cấp IRC là Sở Tài chính tỉnh nơi thực hiện dự án.',
      lawNote2025:
        'Hợp nhất Bộ KH&ĐT vào Bộ Tài chính theo NĐ 29/2025/NĐ-CP giúp gom đầu mối dự án đầu tư, đấu thầu, đăng ký doanh nghiệp và ngân sách về chung một Bộ.',
    },
    tags: ['du-an-dau-tu', 'fdi', 'irc', 'so-tai-chinh', 'luat-2025', 'btc'],
  },
  {
    id: 125,
    code: 'HS-125',
    chapter: 5,
    title: 'Quán cà phê hộ kinh doanh phải xuất hóa đơn điện tử từ máy tính tiền',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đỗ Mạnh Hùng',
      age: 35,
      job: 'Chủ quán cà phê sân vườn',
      avatar: '☕',
      hometown: 'Phường Thanh Khê, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Quán cà phê của anh Hùng là Hộ kinh doanh có doanh thu hơn 1,4 tỷ đồng/năm. Gần đây cán bộ quản lý địa bàn thông báo từ giữa năm 2025 quán thuộc diện bắt buộc áp dụng hóa đơn điện tử khởi tạo từ máy tính tiền kết nối dữ liệu và chuẩn bị chuyển đổi cách kê khai thuế hộ kinh doanh. Anh cần đăng ký tờ khai sử dụng hóa đơn điện tử với cơ quan nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cổng Hóa đơn điện tử / eTax Mobile gửi Cơ quan Thuế quản lý trực tiếp địa bàn (thuộc Bộ Tài chính)',
      escalationPath: [
        'Ký hợp đồng với đơn vị cung cấp phần mềm hóa đơn điện tử / POS kết nối máy tính tiền',
        'Gửi Tờ khai đăng ký sử dụng hóa đơn điện tử (mẫu 01/ĐKTĐ-HĐĐT) tới Cơ quan Thuế trực tiếp quản lý',
        'Cơ quan Thuế gửi thông báo chấp nhận trong 01 ngày làm việc để quán xuất hóa đơn cho khách',
      ],
      documents: [
        'Giấy chứng nhận đăng ký Hộ kinh doanh & Mã số thuế',
        'Tờ khai đăng ký sử dụng hóa đơn điện tử từ máy tính tiền',
        'Chữ ký số và thiết bị/phần mềm bán hàng có kết nối internet',
      ],
      explanation:
        'Hóa đơn điện tử, thuế khoán/thuế kê khai của Hộ kinh doanh do hệ thống Cơ quan Thuế trực thuộc Bộ Tài chính quản lý. Nộp tờ khai trực tuyến xong là quán xuất hóa đơn hợp lệ ngay, tránh bị phạt nặng vì không lập hóa đơn.',
      lawNote2025:
        'Nghị định 70/2025/NĐ-CP (hiệu lực từ 01/06/2025) bắt buộc hộ kinh doanh có doanh thu từ 1 tỷ đồng/năm trở lên hoạt động bán lẻ, ăn uống, quán cà phê... sử dụng hóa đơn điện tử khởi tạo từ máy tính tiền kết nối với cơ quan thuế.',
    },
    tags: ['hoa-don-dien-tu', 'ho-kinh-doanh', 'thue', 'nd70-2025', 'btc'],
  },
  {
    id: 126,
    code: 'HS-126',
    chapter: 5,
    title: 'Tá hỏa bị công ty lạ mượn CCCD khai khống thu nhập 180 triệu!',
    difficulty: 'tricky',
    isLocationSensitive: false,
    persona: {
      name: 'Chị Vũ Khánh Linh',
      age: 27,
      job: 'Nhân viên marketing',
      avatar: '😱',
      hometown: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Mở app eTax Mobile lên xem quyết toán thuế cuối năm, chị Linh đứng hình khi thấy một công ty xây dựng lạ hoắc ở tận tỉnh khác kê khai đã trả cho chị 180 triệu đồng tiền công năm ngoái — trong khi chị chưa từng đặt chân tới đó! Vì khoản thu nhập "ma" này mà hệ thống báo chị nợ thuế TNCN gần 15 triệu đồng. Chị phải gửi phản ánh và yêu cầu xác minh tới cơ quan nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Chức năng "Phản ánh thông tin thu nhập" ngay trên ứng dụng eTax Mobile / Cơ quan Thuế (Bộ Tài chính)',
      escalationPath: [
        'Bấm nút Phản ánh ngay trên dòng thu nhập bị khai khống trong app eTax Mobile hoặc nộp đơn trực tiếp tại Cơ quan Thuế gần nhất',
        'Cơ quan Thuế gửi thông báo yêu cầu công ty kia giải trình, xuất trình hợp đồng/chứng từ trả lương',
        'Nếu công ty khai khống để tăng chi phí trốn thuế, Cơ quan Thuế buộc điều chỉnh xóa nguồn thu nhập ảo và xử phạt doanh nghiệp',
      ],
      documents: [
        'Ảnh chụp màn hình thông tin nguồn thu nhập lạ trên ứng dụng eTax Mobile',
        'Bản cam kết không làm việc, không nhận thu nhập từ công ty khai khống',
        'Hợp đồng lao động và sao kê lương tại công ty thật chị Linh đang làm (để đối chiếu)',
      ],
      explanation:
        'Tình trạng doanh nghiệp "mượn" CCCD/Mã số thuế của người lao động khai khống lương để giảm thuế thu nhập doanh nghiệp thuộc thẩm quyền kiểm tra, xác minh và gỡ nợ thuế của Cơ quan Thuế (Bộ Tài chính). Hiện eTax Mobile đã có sẵn nút phản ánh trực tuyến rất nhanh.',
      lawNote2025:
        'Từ 01/07/2025, số định danh cá nhân (CCCD 12 số) chính thức thay thế mã số thuế cá nhân; hệ thống thuế điện tử liên thông VNeID giúp người dân phát hiện và khóa khai khống thu nhập trực tuyến.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an lật đơn: "Chị bị lộ số CCCD thật, nhưng chuyện xóa khoản thu nhập ảo và phạt công ty khai khống thuế thì phải báo Cơ quan Thuế (Bộ Tài chính) xử lý trước! Nếu công ty có dấu hiệu giả mạo chữ ký chiếm đoạt tiền quy mô lớn, bên Thuế sẽ chuyển hồ sơ sang tụi em phối hợp!"',
        effectType: 'whistle-shake',
        badgeTitle: 'Báo Công An Xóa Thuế Ảo',
        punchlineTip: 'Khai khống thu nhập trên eTax Mobile → Phản ánh trực tiếp Cơ quan Thuế (Bộ Tài chính).',
      },
      BNV: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Nội vụ cười trừ: "Em chỉ quản lý tranh chấp lao động với công ty chị thực sự đi làm thôi, chứ công ty ma vẽ lương trên tờ khai thuế thì mời chị gửi thẳng Cơ quan Thuế xử đẹp họ!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Nhầm Công Ty Ma Thành Sếp Cũ',
        punchlineTip: 'Khai khống mã số thuế cá nhân là nghiệp vụ của Cơ quan Thuế (Bộ Tài chính).',
      },
      NHNN: {
        npcMood: 'confused',
        dialogue:
          'Thanh tra Ngân hàng nhìn sao kê: "Tiền có vào tài khoản ngân hàng chị đâu mà khiếu nại bên em! Công ty kia chỉ kê khống trên giấy tờ thuế thôi, chị bấm phản ánh trên eTax Mobile của Bộ Tài chính nhé!"',
        effectType: 'paper-fly',
        badgeTitle: 'Đi Tìm 180 Triệu Trong Ngân Hàng',
        punchlineTip: 'Thu nhập khai khống trên tờ khai thuế do Cơ quan Thuế (Bộ Tài chính) xác minh xóa bỏ.',
      },
    },
    tags: ['etax-mobile', 'khai-khong-thu-nhap', 'thue-tncn', 'mst', 'btc'],
  },
  {
    id: 127,
    code: 'HS-127',
    chapter: 5,
    title: 'Nhảy việc 2 công ty trong năm, muốn làm hoàn thuế TNCN tự động',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Hữu Đức',
      age: 29,
      job: 'Lập trình viên backend',
      avatar: '💻',
      hometown: 'Phường Vinh Phú, tỉnh Nghệ An',
      currentResidence: 'Phường Bến Thành, TP. Hồ Chí Minh',
    },
    situation:
      'Năm ngoái anh Đức nghỉ công ty cũ tháng 6 rồi sang công ty mới, lại có vài dự án freelance bị khấu trừ 10% tại nguồn. Cộng lại anh nộp thừa 9,4 triệu tiền thuế TNCN. Anh muốn tự quyết toán để được chuyển khoản hoàn thuế về tài khoản ngân hàng thì nộp hồ sơ vào hệ thống của Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Ứng dụng eTax Mobile / Cổng Thuế điện tử (thuedientu.gdt.gov.vn) — Hệ thống Cơ quan Thuế (Bộ Tài chính)',
      escalationPath: [
        'Đăng nhập eTax Mobile bằng tài khoản VNeID mức 2, kiểm tra "Tờ khai quyết toán thuế TNCN gợi ý"',
        'Đối chiếu chứng từ khấu trừ thuế điện tử của 2 công ty và người phụ thuộc, nhập số tài khoản ngân hàng chính chủ',
        'Gửi hồ sơ hoàn thuế tự động tới Cơ quan Thuế nơi cư trú (tạm trú hoặc thường trú) để nhận tiền hoàn thuế',
      ],
      documents: [
        'Chứng từ khấu trừ thuế TNCN điện tử của các nơi chi trả thu nhập',
        'Tài khoản VNeID mức 2 và tài khoản ngân hàng chính chủ',
        'Giấy tờ chứng minh người phụ thuộc (nếu có đăng ký giảm trừ gia cảnh)',
      ],
      explanation:
        'Quyết toán và hoàn thuế thu nhập cá nhân là thủ tục thuần túy thuộc Cơ quan Thuế (Bộ Tài chính). Cá nhân có thu nhập từ 2 nơi trở lên nộp hồ sơ trực tuyến tới Cơ quan Thuế nơi mình đang cư trú (tạm trú hoặc thường trú đều được).',
      lawNote2025:
        'Từ kỳ quyết toán 2025 (QĐ 108/QĐ-TCT), ngành Thuế triển khai "Hoàn thuế TNCN tự động" với tờ khai gợi ý sẵn trên eTax Mobile, rút ngắn mạnh thời gian chờ tiền hoàn về tài khoản.',
    },
    tags: ['hoan-thue-tncn', 'quyet-toan-thue', 'etax-mobile', 'btc'],
  },
  {
    id: 128,
    code: 'HS-128',
    chapter: 5,
    title: 'Vali xách tay 6 chiếc đồng hồ mới bị giữ lại tại sân bay quốc tế',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Bùi Ngọc Mai',
      age: 33,
      job: 'Tiếp viên dẫn tour kiêm bán hàng order',
      avatar: '🧳',
      hometown: 'Phường Ngô Quyền, TP. Hải Phòng',
      currentResidence: 'Phường Tây Hồ, TP. Hà Nội',
      incidentLocation: 'Sân bay quốc tế Nội Bài, TP. Hà Nội',
    },
    situation:
      'Chị Mai vừa đáp chuyến bay từ Tokyo về sân bay Nội Bài, trong vali ký gửi có 6 chiếc đồng hồ Nhật mới nguyên hộp và 15 set mỹ phẩm vượt định mức hành lý miễn thuế. Qua máy soi chiếu, cán bộ tại luồng đỏ yêu cầu giữ lại lô hàng để làm thủ tục khai báo, nộp thuế nhập khẩu và xử lý hành chính. Cơ quan nào đang trực tiếp giải quyết lô hàng của chị?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Hải quan cửa khẩu Sân bay quốc tế Nội Bài (thuộc Chi cục Hải quan khu vực I — Bộ Tài chính)',
      escalationPath: [
        'Làm việc trực tiếp với cán bộ Hải quan cửa khẩu tại khu vực kho hàng/luồng đỏ sân bay',
        'Xuất trình hóa đơn mua hàng tại Nhật để xác định trị giá tính thuế nhập khẩu & thuế GTGT',
        'Nộp đầy đủ thuế (và tiền phạt nếu không khai báo) để nhận lại vali hàng hóa theo biên bản',
      ],
      documents: [
        'Hộ chiếu, thẻ lên máy bay (boarding pass) và thẻ hành lý ký gửi',
        'Hóa đơn mua hàng (invoice/receipt) tại nước ngoài',
        'Biên bản tạm giữ hàng hóa / Tờ khai hải quan đối với người xuất nhập cảnh',
      ],
      explanation:
        'Kiểm tra hành lý vượt định mức miễn thuế, thu thuế xuất nhập khẩu và tạm giữ hàng hóa tại cửa khẩu sân bay/cảng biển là chức năng của cơ quan Hải quan — đơn vị trực thuộc Bộ Tài chính.',
      lawNote2025:
        'Từ 01/03/2025 (NĐ 29/2025/NĐ-CP), Tổng cục Hải quan tổ chức lại thành Cục Hải quan thuộc Bộ Tài chính với 20 Chi cục Hải quan khu vực trên toàn quốc.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an cửa khẩu xua tay: "Tụi em chỉ đóng dấu hộ chiếu xuất nhập cảnh với đảm bảo an ninh hàng không thôi chị ơi! Còn chuyện soi vali 6 cái đồng hồ vượt định mức thuế là mấy anh Hải quan bên Bộ Tài chính giữ đấy ạ!"',
        effectType: 'whistle-shake',
        badgeTitle: 'Nhầm Công An Cửa Khẩu Với Hải Quan',
        punchlineTip: 'Hộ chiếu & An ninh hàng không → Bộ Công an; Hành lý & thuế XNK → Hải quan (Bộ Tài chính).',
      },
      BNG: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Ngoại giao bật cười: "Chị về tới sân bay Nội Bài rồi chứ có mắc kẹt ở Nhật đâu mà cần bảo hộ lãnh sự! Lô đồng hồ vượt chuẩn miễn thuế thì chị qua gặp Hải quan (Bộ Tài chính) nộp thuế lấy ra nhé!"',
        effectType: 'paper-fly',
        badgeTitle: 'Xin Bảo Hộ Cho 6 Chiếc Đồng Hồ',
        punchlineTip: 'Hàng hóa, hành lý bị giữ tại sân bay thuộc thẩm quyền Hải quan (Bộ Tài chính).',
      },
      BCT: {
        npcMood: 'sweat',
        dialogue:
          'Kiểm soát viên QLTT lắc đầu: "Hàng chị còn chưa qua khỏi cửa sân bay mà! Trong khu vực cửa khẩu là địa bàn của Hải quan (Bộ Tài chính), khi nào ra ngoài chợ bán hàng lậu mới tới lượt tụi em!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Gọi Quản Lý Thị Trường Vào Sân Bay',
        punchlineTip: 'Kiểm soát hàng hóa qua biên giới/cửa khẩu thuộc Hải quan (Bộ Tài chính).',
      },
    },
    tags: ['hai-quan', 'san-bay', 'hanh-ly-xach-tay', 'xuat-nhap-khau', 'btc'],
  },
  {
    id: 129,
    code: 'HS-129',
    chapter: 5,
    title: 'Container máy móc nhập khẩu bị phân luồng đỏ kẹt ở cảng biển',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Hoàng Văn Toàn',
      age: 41,
      job: 'Giám đốc công ty cơ khí',
      avatar: '🚢',
      hometown: 'Phường Hồng Bàng, TP. Hải Phòng',
      currentResidence: 'Phường Ngô Quyền, TP. Hải Phòng',
      incidentLocation: 'Cảng biển Hải Phòng, TP. Hải Phòng',
    },
    situation:
      'Công ty anh Toàn nhập khẩu 1 container máy tiện CNC từ Đức về cảng Hải Phòng. Tờ khai điện tử bị phân luồng đỏ yêu cầu kiểm tra thực tế hàng hóa và nghi vấn khai thấp trị giá tính thuế, container nằm lưu bãi mỗi ngày mất cả chục triệu tiền phí. Anh cần trực tiếp giải trình tham vấn giá và thông quan tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Hải quan cửa khẩu Cảng Hải Phòng (thuộc Chi cục Hải quan khu vực III — Bộ Tài chính)',
      escalationPath: [
        'Xuất trình bộ chứng từ gốc và phối hợp kiểm hóa thực tế tại bãi container cảng Hải Phòng',
        'Thực hiện phiên tham vấn trị giá hải quan với cơ quan Hải quan để chứng minh giá mua thực tế',
        'Nộp thuế nhập khẩu/GTGT theo thông báo (hoặc bảo lãnh thuế) để được thông quan kéo hàng về xưởng',
      ],
      documents: [
        'Tờ khai hải quan điện tử (VNACCS/VCIS) và Vận đơn đường biển (Bill of Lading)',
        'Hợp đồng ngoại thương (Sales Contract), Hóa đơn thương mại (Commercial Invoice), Packing List',
        'Chứng từ thanh toán qua ngân hàng (L/C hoặc điện chuyển tiền T/T) chứng minh giá thật',
      ],
      explanation:
        'Kiểm hóa luồng đỏ, tham vấn trị giá tính thuế và ra quyết định thông quan hàng hóa xuất nhập khẩu tại cảng biển là thẩm quyền chuyên ngành của cơ quan Hải quan thuộc Bộ Tài chính.',
    },
    tags: ['hai-quan', 'cang-bien', 'thong-quan', 'nhap-khau', 'btc'],
  },
  {
    id: 130,
    code: 'HS-130',
    chapter: 5,
    title: 'Công ty bảo hiểm nhân thọ từ chối chi trả dù đại lý từng hứa miệng',
    difficulty: 'tricky',
    isLocationSensitive: false,
    persona: {
      name: 'Chú Đặng Văn Sơn',
      age: 56,
      job: 'Tài xế xe công nghệ',
      avatar: '📑',
      hometown: 'Phường Hạc Thành, tỉnh Thanh Hóa',
      currentResidence: 'Phường Thanh Xuân, TP. Hà Nội',
    },
    situation:
      'Chú Sơn mua hợp đồng bảo hiểm nhân thọ đóng phí đều đặn 5 năm (mỗi năm 24 triệu). Vừa rồi chú nhập viện đặt stent mạch vành tốn 120 triệu nhưng công ty bảo hiểm gửi thư từ chối chi trả với lý do "không kê khai bệnh cao huyết áp có sẵn", trong khi lúc ký hợp đồng chính đại lý tự điền tờ khai giúp và cam kết miệng "bệnh gì cũng được thanh toán hết". Ngoài khởi kiện dân sự, chú muốn gửi đơn khiếu nại hành vi tư vấn sai lệch của công ty bảo hiểm tới cơ quan quản lý nhà nước nào?',
    primaryAgencies: ['BTC'],
    acceptableAlternate: ['TAND'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Quản lý, giám sát bảo hiểm — Bộ Tài chính (qua đường dây nóng hoặc đơn khiếu nại gửi Bộ Tài chính)',
      escalationPath: [
        'Gửi khiếu nại chính thức lần 1 tới Tổng công ty bảo hiểm nhân thọ yêu cầu đối chất bản ghi âm/hồ sơ thẩm định',
        'Gửi đơn phản ánh dấu hiệu vi phạm quy tắc tư vấn, kinh doanh bảo hiểm tới Cục Quản lý, giám sát bảo hiểm (Bộ Tài chính)',
        'Nếu tranh chấp quyền lợi hợp đồng không hòa giải được, khởi kiện ra Tòa án nhân dân khu vực để đòi bồi thường',
      ],
      documents: [
        'Bộ hợp đồng bảo hiểm nhân thọ gốc và các biên lai đóng phí 5 năm',
        'Văn bản từ chối chi trả của công ty bảo hiểm và hồ sơ bệnh án đặt stent',
        'Tin nhắn, ghi âm cuộc gọi với tư vấn viên bảo hiểm (nếu có)',
      ],
      explanation:
        'Bảo hiểm thương mại (bảo hiểm nhân thọ, bảo hiểm xe cơ giới, bảo hiểm sức khỏe tư nhân) chịu sự quản lý và thanh tra trực tiếp của Cục Quản lý, giám sát bảo hiểm thuộc Bộ Tài chính — đừng nhầm sang Bộ Y tế hay Ngân hàng Nhà nước!',
    },
    customWrongReactions: {
      NHNN: {
        npcMood: 'sweat',
        dialogue:
          'Thanh tra Ngân hàng giơ tay giải thích: "Chú Sơn ơi, nếu nhân viên ngân hàng ép chú mua bảo hiểm kèm khoản vay thì tụi em xử ngân hàng liền! Còn chú mua trực tiếp từ đại lý công ty bảo hiểm nhân thọ và bị từ chối chi trả thì cơ quan quản lý là Cục Quản lý, giám sát bảo hiểm — Bộ Tài chính ạ!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Nhầm Công Ty Bảo Hiểm Với Ngân Hàng',
        punchlineTip: 'Ngân hàng ép mua BH → NHNN; Quản lý công ty bảo hiểm nhân thọ → Bộ Tài chính.',
      },
      BYT: {
        npcMood: 'awkward',
        dialogue:
          'Thanh tra Sở Y tế nhìn bệnh án: "Bác sĩ đặt stent cho chú thành công tốt đẹp chứ đâu có sai sót chuyên môn đâu! Chuyện công ty bảo hiểm nhân thọ lật kèo tiền bồi thường thuộc Bộ Tài chính quản lý chú ạ!"',
        effectType: 'paper-fly',
        badgeTitle: 'Đòi Tiền Bảo Hiểm Ở Sở Y Tế',
        punchlineTip: 'Bộ Y tế quản lý khám chữa bệnh; bảo hiểm nhân thọ thuộc Cục QLBH (Bộ Tài chính).',
      },
      BCT: {
        npcMood: 'confused',
        dialogue:
          'Chuyên viên Công Thương gãi đầu: "Bảo hiểm nhân thọ là dịch vụ tài chính đặc thù có Luật Kinh doanh bảo hiểm riêng, đầu mối thanh tra các hãng bảo hiểm nằm ở Bộ Tài chính chú nhé!"',
        effectType: 'sweat-drop',
        badgeTitle: 'Gọi Quản Lý Thị Trường Xử Hợp Đồng Nhân Thọ',
        punchlineTip: 'Thị trường bảo hiểm thương mại do Bộ Tài chính trực tiếp quản lý, giám sát.',
      },
    },
    tags: ['bao-hiem-nhan-tho', 'tu-van-sai', 'cuc-qlbh', 'btc'],
  },
  {
    id: 131,
    code: 'HS-131',
    chapter: 5,
    title: 'Công ty chứng khoán lỗi hệ thống bán giải chấp cổ phiếu oan',
    difficulty: 'tricky',
    isLocationSensitive: false,
    persona: {
      name: 'Anh Trương Tấn Phát',
      age: 36,
      job: 'Nhà đầu tư cá nhân',
      avatar: '📉',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Phát mở tài khoản giao dịch chứng khoán ký quỹ (margin). Hôm thị trường rung lắc, tài khoản anh vẫn trên ngưỡng an toàn và anh đã nạp thêm tiền bổ sung từ 9 giờ sáng, nhưng hệ thống công ty chứng khoán bị lỗi chậm ghi nhận rồi tự động bán giải chấp (force-sell) sạch cổ phiếu lúc giá sàn khiến anh lỗ hơn 200 triệu. Anh gửi đơn khiếu nại giám sát tới cơ quan nào?',
    primaryAgencies: ['BTC'],
    acceptableAlternate: ['TAND'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Ủy ban Chứng khoán Nhà nước (trực thuộc Bộ Tài chính)',
      escalationPath: [
        'Gửi khiếu nại bằng văn bản yêu cầu Công ty chứng khoán trích xuất log giao dịch và bồi thường thiệt hại',
        'Gửi đơn phản ánh vi phạm quy trình giao dịch ký quỹ/công bố thông tin tới Ủy ban Chứng khoán Nhà nước (Bộ Tài chính)',
        'Trường hợp không thống nhất mức bồi thường, khởi kiện tranh chấp hợp đồng tại Tòa án nhân dân hoặc Trọng tài thương mại',
      ],
      documents: [
        'Hợp đồng mở tài khoản chứng khoán và hợp đồng giao dịch ký quỹ (margin)',
        'Sao kê chuyển tiền nộp bổ sung ký quỹ có dấu thời gian ngân hàng',
        'Ảnh chụp màn hình lịch sử lệnh bán giải chấp và phản hồi của công ty chứng khoán',
      ],
      explanation:
        'Thị trường chứng khoán, các công ty chứng khoán, quỹ đầu tư và hành vi thao túng cổ phiếu chịu sự quản lý, thanh tra trực tiếp của Ủy ban Chứng khoán Nhà nước — cơ quan trực thuộc Bộ Tài chính.',
    },
    customWrongReactions: {
      NHNN: {
        npcMood: 'facepalm',
        dialogue:
          'Thanh tra Ngân hàng vỗ trán: "Trời ơi, bảng điện chứng khoán xanh tím đỏ sàn là của Ủy ban Chứng khoán Nhà nước bên Bộ Tài chính quản lý anh ơi! Ngân hàng Nhà nước tụi em chỉ quản ngân hàng thương mại với tỷ giá vàng bạc thôi!"',
        effectType: 'paper-fly',
        badgeTitle: 'Nhầm Sàn Chứng Khoán Thành Ngân Hàng',
        punchlineTip: 'Công ty chứng khoán & thao túng cổ phiếu → Ủy ban Chứng khoán Nhà nước (Bộ Tài chính).',
      },
      BCT: {
        npcMood: 'laughing',
        dialogue:
          'Cán bộ Quản lý thị trường cười to: "Cổ phiếu đâu phải mớ rau hay cái áo ngoài chợ mà bên Công Thương em quản được! Anh gửi đơn sang Ủy ban Chứng khoán Nhà nước thuộc Bộ Tài chính ngay kẻo nguội!"',
        effectType: 'megaphone',
        badgeTitle: 'Kêu QLTT Đi Bắt Cổ Phiếu Giá Sàn',
        punchlineTip: 'Ủy ban Chứng khoán Nhà nước trực thuộc Bộ Tài chính.',
      },
    },
    tags: ['chung-khoan', 'force-sell', 'ubcknn', 'btc'],
  },
  {
    id: 132,
    code: 'HS-132',
    chapter: 5,
    title: 'Cho thuê 2 căn hộ chung cư, muốn tự kê khai nộp thuế đúng luật',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Cô Phan Mỹ Hạnh',
      age: 52,
      job: 'Chủ căn hộ cho thuê',
      avatar: '🔑',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Ba Đình, TP. Hà Nội',
      incidentLocation: 'Phường An Khánh, TP. Hồ Chí Minh',
    },
    situation:
      'Cô Hạnh thường trú ở Hà Nội nhưng có mua 2 căn hộ chung cư tại Phường An Khánh, TP.HCM cho chuyên gia nước ngoài thuê với tổng doanh thu 26 triệu đồng/tháng (hơn 300 triệu/năm). Cô muốn kê khai và nộp thuế GTGT, thuế TNCN cho thuê tài sản đúng quy định để khách có chứng từ khấu trừ thì nộp hồ sơ theo địa bàn nào và thuộc Bộ nào?',
    primaryAgencies: ['BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cổng Thuế điện tử (canhan.gdt.gov.vn) gửi Cơ quan Thuế quản lý nơi có bất động sản cho thuê tại TP.HCM (Bộ Tài chính)',
      escalationPath: [
        'Đăng nhập Cổng Thuế điện tử cá nhân bằng tài khoản VNeID mức 2',
        'Chọn tờ khai 01/TTS (thuế đối với hoạt động cho thuê tài sản) gửi Cơ quan Thuế nơi có 2 căn hộ tại TP.HCM',
        'Nộp tiền thuế điện tử qua eTax Mobile / ngân hàng liên kết theo kỳ thanh toán hoặc theo năm',
      ],
      documents: [
        'Hợp đồng cho thuê căn hộ (bản scan/điện tử)',
        'Tờ khai thuế đối với hoạt động cho thuê tài sản (mẫu 01/TTS)',
        'Phụ lục bảng kê chi tiết hợp đồng cho thuê tài sản',
      ],
      explanation:
        'Thuế cho thuê nhà thuộc Cơ quan Thuế (Bộ Tài chính). Điểm dễ nhầm về địa bàn là cá nhân phải nộp tờ khai về Cơ quan Thuế NƠI CÓ BẤT ĐỘNG SẢN cho thuê (TP.HCM), không phải nơi cô Hạnh thường trú (Hà Nội)!',
    },
    tags: ['thue-cho-thue-nha', 'thue-dien-tu', 'noi-co-bds', 'btc'],
  },
  {
    id: 133,
    code: 'HS-133',
    chapter: 5,
    title: 'Mua phải nồi chiên không dầu hàng nhái trên sàn Shopee bị shop chặn tin nhắn',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Phương Thảo',
      age: 30,
      job: 'Nhân viên hành chính',
      avatar: '🛒',
      hometown: 'Phường Phố Hiến, tỉnh Hưng Yên',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
      incidentLocation: 'Phường Đống Đa, TP. Hà Nội',
    },
    situation:
      'Chị Thảo đặt mua chiếc nồi chiên không dầu ghi "hàng chính hãng Đức" trên sàn Shopee giá 2,5 triệu đồng. Dùng đúng 2 lần nồi bốc khói khét lẹt, đem ra trung tâm bảo hành mới tá hỏa là đồ nhái tinh vi, quay lại nhắn tin thì gian hàng đã chặn luôn. Chị muốn tố cáo gian hàng bán đồ gia dụng giả và bảo vệ quyền lợi người tiêu dùng tới cơ quan nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tổng đài Bảo vệ Người tiêu dùng 1800.6838 (Ủy ban Cạnh tranh QG) & Chi cục Quản lý thị trường — Sở Công Thương TP. Hà Nội',
      escalationPath: [
        'Gửi khiếu nại kèm video mở hộp/sản phẩm lỗi lên sàn TMĐT yêu cầu hoàn tiền & khóa shop',
        'Phản ánh tới Ủy ban Cạnh tranh Quốc gia (tổng đài 1800.6838) hoặc Chi cục QLTT thuộc Sở Công Thương nơi shop đặt kho',
        'Chi cục QLTT kiểm tra kho hàng, tịch thu đồ gia dụng giả và xử phạt vi phạm hành chính',
      ],
      documents: [
        'Ảnh chụp đơn hàng, mã vận đơn, gian hàng trên sàn TMĐT và tin nhắn bị chặn',
        'Video quay quá trình sử dụng bị cháy khét & xác nhận hàng giả của hãng chính hãng (nếu có)',
        'Sản phẩm nồi chiên giả, hộp bao bì và hóa đơn thanh toán',
      ],
      explanation:
        'Đấu tranh chống hàng giả, hàng nhái đồ gia dụng, gian lận thương mại trên sàn thương mại điện tử và bảo vệ quyền lợi người tiêu dùng là nhiệm vụ cốt lõi của Bộ Công Thương (gồm Ủy ban Cạnh tranh Quốc gia và Chi cục QLTT thuộc Sở Công Thương).',
      lawNote2025:
        'Theo Nghị định 40/2025/NĐ-CP (hiệu lực từ 01/03/2025), kết thúc mô hình Tổng cục QLTT; lực lượng Quản lý thị trường địa phương chuyển về thành Chi cục QLTT trực thuộc Sở Công Thương tỉnh/TP.',
    },
    customWrongReactions: {
      BKHCN: {
        npcMood: 'awkward',
        dialogue:
          'Kỹ sư Sở KH&CN cầm chiếc nồi xem: "Bên em xử lý đăng ký bảo hộ nhãn hiệu gốc hoặc đo lường chất lượng, còn vụ shop trên Shopee bán đồ gia dụng giả lừa người tiêu dùng thì chị báo ngay Chi cục QLTT (Sở Công Thương) và Tổng đài 1800.6838 nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Đem Nồi Chiên Dỏm Đi Kiểm Định Khoa Học',
        punchlineTip: 'Hàng giả, hàng nhái trên sàn TMĐT & bảo vệ NTD → Bộ Công Thương (QLTT / Tổng đài 1800.6838).',
      },
      BTC: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Thuế cười xòa: "Shop bán đồ dỏm có xuất hóa đơn đỏ đâu mà chị nộp lên Bộ Tài chính! Chuyện bắt hàng giả hàng nhái đòi quyền lợi người tiêu dùng là của Sở Công Thương nha chị!"',
        effectType: 'paper-fly',
        badgeTitle: 'Đòi Hoàn Tiền Shopee Tại Cục Thuế',
        punchlineTip: 'Bảo vệ người tiêu dùng & chống hàng giả thuộc Bộ Công Thương.',
      },
    },
    tags: ['hang-gia', 'tmdt', 'qltt', 'bao-ve-ntd', 'nd40-2025', 'bct'],
  },
  {
    id: 134,
    code: 'HS-134',
    chapter: 5,
    title: 'Quán hải sản du lịch không niêm yết giá, "chặt chém" 4 triệu/kg ghẹ',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Ngô Nhật Minh',
      age: 32,
      job: 'Nhân viên kinh doanh đi du lịch',
      avatar: '🦀',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Hoàn Kiếm, TP. Hà Nội',
      incidentLocation: 'Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      'Gia đình anh Minh vào Nha Trang du lịch, ghé ăn một quán hải sản ven đường thấy thực đơn ghi toàn chữ "thời giá" không niêm yết số tiền cụ thể. Ăn xong chủ quán đưa tờ giấy viết tay tính 4 triệu đồng/kg ghẹ và 800 nghìn đĩa rau muống xào, tổng cộng gần 9 triệu. Anh muốn tố cáo hành vi không niêm yết giá, chặt chém khách ngay tại chỗ tới cơ quan chủ quản nào?',
    primaryAgencies: ['BCT'],
    acceptableAlternate: ['BVHTTDL'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đội Quản lý thị trường khu vực — Chi cục QLTT thuộc Sở Công Thương tỉnh Khánh Hòa (và đường dây nóng du lịch địa phương)',
      escalationPath: [
        'Chụp ảnh thực đơn không ghi giá, hóa đơn tính tiền, biển hiệu quán và giữ bình tĩnh',
        'Gọi ngay đường dây nóng Chi cục QLTT (Sở Công Thương tỉnh Khánh Hòa) hoặc phản ánh qua UBND phường sở tại',
        'Đội QLTT xuống kiểm tra hành vi không niêm yết giá, bán cao hơn giá niêm yết và buộc hoàn trả tiền chênh lệch, xử phạt quán',
      ],
      documents: [
        'Ảnh chụp thực đơn (menu) không ghi giá rõ ràng',
        'Hóa đơn viết tay / biên lai chuyển khoản 9 triệu đồng',
        'Ảnh chụp mặt tiền, địa chỉ chính xác của quán hải sản',
      ],
      explanation:
        'Kiểm tra niêm yết giá hàng hóa, dịch vụ ăn uống và xử lý hành vi bán không đúng giá niêm yết, "chặt chém" khách hàng là nhiệm vụ trực tiếp của Chi cục Quản lý thị trường (thuộc Sở Công Thương từ năm 2025). Bạn cũng có thể báo thêm đường dây nóng du lịch (Sở VHTTDL/Sở Du lịch) để phối hợp chấn chỉnh.',
      lawNote2025:
        'Theo NĐ 40/2025/NĐ-CP, các Đội QLTT nằm dưới Chi cục QLTT trực thuộc Sở Công Thương tỉnh/TP, phản ứng trực tiếp tại địa phương nơi xảy ra sự việc.',
    },
    tags: ['chat-chem', 'niem-yet-gia', 'qltt', 'nd40-2025', 'bct'],
  },
  {
    id: 135,
    code: 'HS-135',
    chapter: 5,
    title: 'Đóng cửa đi vắng nửa tháng mà hóa đơn tiền điện tăng gấp 4 lần!',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lương Thị Hoa',
      age: 39,
      job: 'Giáo viên mầm non',
      avatar: '⚡',
      hometown: 'Phường Quy Nhơn, tỉnh Gia Lai',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Thủ Đức, TP. Hồ Chí Minh',
    },
    situation:
      'Tháng vừa rồi cả nhà chị Hoa về quê thăm ông bà suốt 15 ngày, tắt sạch máy lạnh và bình nóng lạnh, nhưng hóa đơn tiền điện vẫn nhảy vọt từ 850 nghìn lên 3,6 triệu đồng! Ngoài ra khu phố còn bị cắt điện đột ngột không báo trước làm hỏng đồ ăn tủ lạnh. Chị đã gọi tổng đài điện lực nhưng chưa được giải quyết thỏa đáng — cơ quan quản lý nhà nước nào quản lý giá bán điện, hợp đồng điện và chất lượng cung cấp điện?',
    primaryAgencies: ['BCT'],
    acceptableAlternate: ['BKHCN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tổng đài CSKH Điện lực khu vực -> Sở Công Thương TP.HCM / Cục Điện lực (Bộ Công Thương)',
      escalationPath: [
        'Gửi yêu cầu kiểm tra chỉ số công tơ, đường dây sau công tơ và biểu giá bậc thang tới Công ty Điện lực khu vực',
        'Nếu nghi công tơ chạy nhanh, yêu cầu mang công tơ đi kiểm định độc lập (tổ chức kiểm định do Sở KH&CN quản lý)',
        'Nếu Điện lực tính sai biểu giá, tự ý cắt điện trái quy định hoặc chậm giải quyết, gửi khiếu nại lên Sở Công Thương hoặc Cục Điện lực (Bộ Công Thương)',
      ],
      documents: [
        'Hóa đơn tiền điện 3–6 tháng gần nhất để so sánh sản lượng kWh',
        'Ảnh chụp chỉ số công tơ điện thực tế và mã khách hàng (PE/PD...)',
        'Biên bản làm việc hoặc mã yêu cầu đã phản ánh qua tổng đài CSKH Điện lực',
      ],
      explanation:
        'Ngành điện lực, biểu giá điện sinh hoạt bậc thang, quy định thông báo ngừng giảm cung cấp điện và giải quyết khiếu nại hợp đồng mua bán điện thuộc chức năng quản lý nhà nước của Bộ Công Thương (Sở Công Thương và Cục Điện lực). Riêng việc kiểm định độ chính xác kỹ thuật của chiếc đồng hồ đo đếm có thể thực hiện qua đơn vị kiểm định đo lường (ngành KH&CN).',
    },
    customWrongReactions: {
      BXD: {
        npcMood: 'awkward',
        dialogue:
          'Kỹ sư Sở Xây dựng gãi đầu: "Điện âm tường trong nhà chị xây thế nào thì thợ điện nước lo, chứ hóa đơn tiền điện tăng gấp 4 lần với chuyện lưới điện cắt đột ngột là ngành điện lực của Bộ Công Thương chị ơi!"',
        effectType: 'sweat-drop',
        badgeTitle: 'Hỏi Tiền Điện Ở Sở Xây Dựng',
        punchlineTip: 'Điện lực, giá điện, sự cố lưới điện thuộc quản lý của Bộ Công Thương.',
      },
      BTC: {
        npcMood: 'confused',
        dialogue:
          'Chuyên viên Tài chính đẩy kính: "Nghe chữ hóa đơn tiền điện có chữ tiền nên chị chạy sang đây hả? Tiền điện là giá dịch vụ chuyên ngành điện lực, chị khiếu nại Điện lực và Sở Công Thương nha!"',
        effectType: 'paper-fly',
        badgeTitle: 'Kê Khai Tiền Điện Lên Cục Thuế',
        punchlineTip: 'Biểu giá điện & khiếu nại dịch vụ điện lực thuộc Bộ Công Thương.',
      },
    },
    tags: ['tien-dien', 'dien-luc', 'luoi-dien', 'bct'],
  },
  {
    id: 136,
    code: 'HS-136',
    chapter: 5,
    title: 'Xin lắp công tơ điện 3 pha sản xuất cho xưởng mộc gia đình',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Nguyễn Văn Bảy',
      age: 54,
      job: 'Chủ xưởng mộc nội thất',
      avatar: '🪚',
      hometown: 'Xã Đông Anh, TP. Hà Nội',
      currentResidence: 'Xã Đông Anh, TP. Hà Nội',
      incidentLocation: 'Xã Đông Anh, TP. Hà Nội',
    },
    situation:
      'Xưởng mộc nhà chú Bảy mới sắm thêm máy bào, máy cắt gỗ công suất lớn, dùng điện sinh hoạt 1 pha cứ bật lên là nhảy aptomat và làm sụt áp cả xóm. Chú muốn làm thủ tục cấp mới công tơ điện 3 pha mục đích sản xuất kinh doanh để vừa khỏe máy vừa áp đúng giá điện sản xuất. Lĩnh vực cấp điện và quản lý điện lực này thuộc Bộ nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đội/Công ty Điện lực quản lý địa bàn (qua Cổng DVCQG hoặc App CSKH EVN) — ngành Bộ Công Thương',
      escalationPath: [
        'Nộp hồ sơ đề nghị mua điện 3 pha ngoài mục đích sinh hoạt qua Cổng DVCQG hoặc App CSKH Điện lực',
        'Điện lực khảo sát lưới điện hạ thế gần xưởng và lập phương án đấu nối công tơ 3 pha',
        'Ký hợp đồng mua bán điện sản xuất; nếu có tranh chấp về điều kiện đấu nối hoặc áp giá, kiến nghị Sở Công Thương Hà Nội',
      ],
      documents: [
        'Giấy đề nghị mua điện 3 pha',
        'Giấy chứng nhận đăng ký Hộ kinh doanh (hoặc giấy tờ xác nhận mục đích sản xuất)',
        'Giấy tờ chứng minh địa điểm sử dụng điện (Sổ đỏ hoặc hợp đồng thuê xưởng) & CCCD',
      ],
      explanation:
        'Cấp điện 3 pha, đấu nối lưới điện hạ áp/trung áp và quản lý giá bán điện sản xuất kinh doanh nằm trong hệ thống quản lý ngành điện lực thuộc Bộ Công Thương.',
    },
    tags: ['dien-3-pha', 'dien-luc', 'san-xuat', 'bct'],
  },
  {
    id: 137,
    code: 'HS-137',
    chapter: 5,
    title: 'Lắp điện mặt trời mái nhà tự sản tự tiêu 15 kWp có đấu nối lưới',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trịnh Minh Quang',
      age: 43,
      job: 'Chủ xưởng may gia công nhỏ',
      avatar: '☀️',
      hometown: 'Phường Biên Hòa, tỉnh Đồng Nai',
      currentResidence: 'Phường Trấn Biên, tỉnh Đồng Nai',
      incidentLocation: 'Phường Trấn Biên, tỉnh Đồng Nai',
    },
    situation:
      'Thấy tiền điện mùa nắng nóng cao ngất ngưởng, anh Quang lắp dàn pin điện mặt trời mái nhà công suất 15 kWp theo diện tự sản tự tiêu, có đấu nối với lưới điện quốc gia và muốn bán phần điện dư theo quy định mới năm 2025. Anh cần gửi thông báo phát triển điện mặt trời mái nhà tới cơ quan quản lý nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Công Thương tỉnh Đồng Nai & Công ty Điện lực Đồng Nai (ngành Bộ Công Thương)',
      escalationPath: [
        'Gửi thông báo lắp đặt điện mặt trời mái nhà tự sản tự tiêu tới Sở Công Thương tỉnh và đơn vị Điện lực địa phương',
        'Phối hợp Điện lực kiểm tra thiết bị chống phát ngược hoặc lắp công tơ 2 chiều nếu đăng ký bán phần điện dư (tối đa 20% công suất lắp đặt)',
        'Nghiệm thu đấu nối an toàn điện và đưa vào vận hành',
      ],
      documents: [
        'Mẫu Thông báo phát triển điện mặt trời mái nhà tự sản tự tiêu (theo NĐ 58/2025/NĐ-CP)',
        'Sơ đồ đấu nối kỹ thuật, hồ sơ thiết bị tấm pin và inverter đạt chuẩn',
        'Giấy tờ quyền sở hữu/sử dụng công trình mái nhà',
      ],
      explanation:
        'Phát triển năng lượng tái tạo và thủ tục thông báo/đăng ký điện mặt trời mái nhà tự sản tự tiêu thuộc thẩm quyền quản lý trực tiếp của Sở Công Thương và Bộ Công Thương.',
      lawNote2025:
        'Nghị định 58/2025/NĐ-CP (hiệu lực từ 03/03/2025, thay thế NĐ 135/2024) quy định rõ trình tự thông báo/đăng ký với Sở Công Thương và Điện lực khi lắp đặt điện mặt trời mái nhà tự sản tự tiêu có đấu nối lưới.',
    },
    tags: ['dien-mat-troi', 'nang-luong', 'nd58-2025', 'bct'],
  },
  {
    id: 138,
    code: 'HS-138',
    chapter: 5,
    title: 'Mở siêu thị mini muốn xin Giấy phép bán lẻ rượu và thuốc lá',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đinh Thị Nga',
      age: 37,
      job: 'Chủ cửa hàng tiện lợi',
      avatar: '🍷',
      hometown: 'Phường Lê Chân, TP. Hải Phòng',
      currentResidence: 'Phường Hồng Bàng, TP. Hải Phòng',
      incidentLocation: 'Phường Hồng Bàng, TP. Hải Phòng',
    },
    situation:
      'Chị Nga đã có Giấy chứng nhận đăng ký hộ kinh doanh mở siêu thị mini, nay muốn nhập thêm rượu vang đóng chai và thuốc lá điếu bán hợp pháp cho khách (đúng quy định không bán cho người dưới 18 tuổi). Chị cần xin Giấy phép bán lẻ rượu và Giấy phép bán lẻ sản phẩm thuốc lá — thủ tục chuyên ngành này thuộc Bộ nào và nộp ở cấp nào từ 01/07/2025?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND Phường Hồng Bàng, TP. Hải Phòng (Bộ phận chuyên môn kinh tế — theo ngành dọc Bộ Công Thương)',
      escalationPath: [
        'Chuẩn bị hợp đồng nguyên tắc/văn bản giới thiệu của thương nhân phân phối hoặc bán buôn rượu, thuốc lá hợp pháp',
        'Nộp hồ sơ đề nghị cấp Giấy phép bán lẻ rượu và thuốc lá tại Trung tâm Phục vụ hành chính công cấp xã nơi mở cửa hàng',
        'Cơ quan cấp phép kiểm tra điều kiện kinh doanh và cấp giấy phép (thời hạn 05 năm)',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy phép bán lẻ rượu / Giấy phép bán lẻ sản phẩm thuốc lá',
        'Bản sao Giấy chứng nhận đăng ký Hộ kinh doanh hoặc Doanh nghiệp',
        'Hợp đồng thuê mặt bằng cửa hàng và văn bản giới thiệu của nhà cung cấp/phân phối có phép',
      ],
      explanation:
        'Rượu và thuốc lá là mặt hàng kinh doanh có điều kiện thuộc quản lý ngành của Bộ Công Thương. Dù từ 01/07/2025 thẩm quyền giải quyết hồ sơ bán lẻ đã chuyển từ UBND cấp huyện cũ về UBND cấp xã/phường, toàn bộ nghiệp vụ quản lý ngành vẫn thuộc Bộ Công Thương.',
      lawNote2025:
        'Theo phân định thẩm quyền chính quyền 2 cấp năm 2025 trong lĩnh vực Công Thương (NĐ 139/2025/NĐ-CP), thẩm quyền cấp Giấy phép bán lẻ rượu và bán lẻ thuốc lá của Phòng Kinh tế cấp huyện cũ được chuyển về UBND cấp xã thực hiện.',
    },
    tags: ['ban-le-ruou', 'ban-le-thuoc-la', 'giay-phep-con', 'ubnd-xa', 'luat-2025', 'bct'],
  },
  {
    id: 139,
    code: 'HS-139',
    chapter: 5,
    title: 'Xây xong cây xăng mặt quốc lộ, xin Giấy chứng nhận đủ điều kiện bán lẻ xăng dầu',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Ông Lê Văn Bình',
      age: 58,
      job: 'Giám đốc doanh nghiệp xăng dầu',
      avatar: '⛽',
      hometown: 'Xã Diễn Châu, tỉnh Nghệ An',
      currentResidence: 'Phường Trường Vinh, tỉnh Nghệ An',
      incidentLocation: 'Xã Diễn Châu, tỉnh Nghệ An',
    },
    situation:
      'Doanh nghiệp của ông Bình vừa xây dựng hoàn chỉnh trạm xăng 6 trụ bơm dọc quốc lộ, đã có nghiệm thu xây dựng, PCCC và kiểm định cột đo nhiên liệu. Trước khi mở van bơm bán cho xe cộ, ông cần xin cấp Giấy chứng nhận cửa hàng đủ điều kiện bán lẻ xăng dầu tại cơ quan nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Công Thương tỉnh Nghệ An (qua Trung tâm Phục vụ hành chính công tỉnh hoặc Cổng DVCQG)',
      escalationPath: [
        'Hoàn thiện đầy đủ điều kiện đầu vào: PCCC, bảo vệ môi trường, chứng chỉ đào tạo nhân viên bán xăng',
        'Nộp hồ sơ đề nghị cấp Giấy chứng nhận cửa hàng đủ điều kiện bán lẻ xăng dầu tại Sở Công Thương nơi có cửa hàng',
        'Sở Công Thương thẩm định thực tế và cấp giấy chứng nhận trong thời hạn quy định',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy chứng nhận cửa hàng đủ điều kiện bán lẻ xăng dầu',
        'Giấy chứng nhận ĐKDN có ngành nghề kinh doanh xăng dầu',
        'Tài liệu chứng minh tính hợp pháp về địa điểm xây dựng, nghiệm thu PCCC, môi trường và chứng chỉ nhân viên',
      ],
      explanation:
        'Xăng dầu là mặt hàng kinh doanh đặc biệt quan trọng thuộc quản lý chuyên ngành của Bộ Công Thương. Sở Công Thương cấp tỉnh là cơ quan trực tiếp thẩm định và cấp Giấy chứng nhận cửa hàng đủ điều kiện bán lẻ xăng dầu.',
    },
    tags: ['xang-dau', 'giay-phep-con', 'so-cong-thuong', 'bct'],
  },
  {
    id: 140,
    code: 'HS-140',
    chapter: 5,
    title: 'Mở đại lý đổi bình gas dân dụng (LPG chai) cần xin giấy phép ở đâu?',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Võ Minh Tú',
      age: 34,
      job: 'Chủ đại lý gas sắp mở',
      avatar: '🔥',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Cái Răng, TP. Cần Thơ',
      incidentLocation: 'Phường Cái Răng, TP. Cần Thơ',
    },
    situation:
      'Anh Tú thuê mặt bằng thoáng gió ở Phường Cái Răng để mở cửa hàng đổi bình gas dân dụng (LPG chai) giao tận nhà. Sau khi có đăng ký kinh doanh và đảm bảo điều kiện an toàn cháy nổ, anh cần xin Giấy chứng nhận đủ điều kiện cửa hàng bán lẻ LPG chai thuộc hệ thống ngành Bộ nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND Phường Cái Răng / Sở Công Thương TP. Cần Thơ (chuyên ngành khí đốt thuộc Bộ Công Thương)',
      escalationPath: [
        'Ký hợp đồng đại lý/mua bán LPG chai với thương nhân kinh doanh khí có đủ điều kiện hợp pháp',
        'Đảm bảo khoảng cách an toàn PCCC và thiết bị cảnh báo rò rỉ gas tại cửa hàng',
        'Nộp hồ sơ cấp Giấy chứng nhận đủ điều kiện cửa hàng bán lẻ LPG chai theo phân cấp ngành Công Thương',
      ],
      documents: [
        'Giấy đề nghị cấp Giấy chứng nhận đủ điều kiện cửa hàng bán lẻ LPG chai',
        'Bản sao Giấy chứng nhận ĐKKD / ĐKDN và hợp đồng mua bán LPG chai với đầu mối hợp pháp',
        'Tài liệu chứng minh đáp ứng điều kiện về phòng cháy chữa cháy',
      ],
      explanation:
        'Kinh doanh khí hóa lỏng (gas dân dụng/LPG chai) là ngành nghề kinh doanh có điều kiện về thương mại và năng lượng thuộc Bộ Công Thương quản lý (phân cấp cho Sở Công Thương và UBND cấp xã theo quy định 2025).',
    },
    tags: ['cua-hang-gas', 'lpg', 'giay-phep-con', 'bct'],
  },
  {
    id: 141,
    code: 'HS-141',
    chapter: 5,
    title: 'Chạy khuyến mãi bốc thăm trúng xe máy ở cả Hà Nội, Đà Nẵng và TP.HCM',
    difficulty: 'tricky',
    isLocationSensitive: false,
    persona: {
      name: 'Chị Trần Thảo Vy',
      age: 28,
      job: 'Trưởng nhóm Marketing chuỗi trà sữa',
      avatar: '🎁',
      hometown: 'Phường Sài Gòn, TP. Hồ Chí Minh',
      currentResidence: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Nhân sinh nhật thương hiệu, chuỗi trà sữa của chị Vy tổ chức chương trình khuyến mãi mang tính may rủi: "Mua 2 ly tặng 1 phiếu bốc thăm trúng 3 xe máy tay ga" áp dụng đồng thời tại các chi nhánh ở Hà Nội, Đà Nẵng và TP.HCM. Trước khi chạy quảng cáo, công ty chị bắt buộc phải đăng ký chương trình khuyến mãi này tại cơ quan nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cục Xúc tiến thương mại — Bộ Công Thương (nộp trực tuyến qua Cổng DVCQG)',
      escalationPath: [
        'Soạn thể lệ chương trình bốc thăm trúng thưởng và nộp hồ sơ đăng ký tới Cục Xúc tiến thương mại (Bộ Công Thương) — vì triển khai từ 02 tỉnh/TP trở lên',
        'Nhận văn bản xác nhận đăng ký thực hiện khuyến mãi (nếu chỉ chạy trong 1 tỉnh thì nộp Sở Công Thương tỉnh đó)',
        'Tổ chức quay số công khai và báo cáo kết quả thực hiện khuyến mãi sau khi kết thúc',
      ],
      documents: [
        'Văn bản đăng ký thực hiện khuyến mãi (theo mẫu Nghị định 81/2018 & NĐ 128/2024)',
        'Thể lệ chương trình khuyến mãi ghi rõ cơ cấu giải thưởng, cách thức bốc thăm, hạn trao giải',
        'Mẫu bằng chứng xác định trúng thưởng (phiếu bốc thăm/mã dự thưởng) và danh sách hàng hóa khuyến mãi',
      ],
      explanation:
        'Hoạt động xúc tiến thương mại và chương trình khuyến mãi may rủi (bốc thăm, cào trúng thưởng, vòng quay may mắn) thuộc quản lý của Bộ Công Thương. Triển khai trong 1 tỉnh đăng ký Sở Công Thương; triển khai từ 2 tỉnh/TP trở lên phải đăng ký tại Cục Xúc tiến thương mại (Bộ Công Thương)!',
    },
    customWrongReactions: {
      BVHTTDL: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Văn hóa lắc đầu: "Khi nào chị treo băng rôn ngoài đường hay mời ca sĩ hát mừng sinh nhật quán mới xin bên Văn hóa nhé! Còn đăng ký thể lệ khuyến mãi bốc thăm trúng thưởng là việc của Cục Xúc tiến thương mại — Bộ Công Thương!"',
        effectType: 'confetti-oops',
        badgeTitle: 'Xin Sở Văn Hóa Quay Số Trúng Xe',
        punchlineTip: 'Khuyến mãi, bốc thăm trúng thưởng → Sở Công Thương (1 tỉnh) hoặc Bộ Công Thương (>=2 tỉnh).',
      },
      BTC: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Thuế cười xòa: "Bác nào trúng xe SH thì nhớ khấu trừ 10% thuế TNCN phần vượt 10 triệu nộp cho bên em là được! Còn cấp phép chạy chương trình khuyến mãi thì sang Bộ Công Thương nha!"',
        effectType: 'paper-fly',
        badgeTitle: 'Hỏi Thuế Trước Khi Quay Số',
        punchlineTip: 'Đăng ký chương trình khuyến mãi do Bộ Công Thương quản lý.',
      },
    },
    tags: ['khuyen-mai', 'boc-tham-trung-thuong', 'xuc-tien-thuong-mai', 'bct'],
  },
  {
    id: 142,
    code: 'HS-142',
    chapter: 5,
    title: 'Hội thảo "tặng nồi cơm điện" dụ người già mua máy lọc nước đa cấp trái phép',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Cô Huỳnh Thị Năm',
      age: 63,
      job: 'Hưu trí ở nông thôn',
      avatar: '🫖',
      hometown: 'Xã Cai Lậy, tỉnh Đồng Tháp',
      currentResidence: 'Xã Cai Lậy, tỉnh Đồng Tháp',
      incidentLocation: 'Xã Cai Lậy, tỉnh Đồng Tháp',
    },
    situation:
      'Một nhóm tự xưng "công ty chăm sóc sức khỏe quốc tế" thuê nhà văn hóa mở hội thảo tặng dầu ăn, nồi cơm điện rồi dụ cô Năm và nhiều bác lớn tuổi đóng 32 triệu mua máy lọc nước giá trên trời, hứa giới thiệu thêm người vào nhánh dưới sẽ hưởng hoa hồng 40%. Con gái cô tra danh sách thấy công ty này không có giấy phép bán hàng đa cấp. Gia đình báo cơ quan quản lý chuyên ngành nào để xử lý hoạt động đa cấp trái phép?',
    primaryAgencies: ['BCT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Công Thương tỉnh Đồng Tháp & Ủy ban Cạnh tranh Quốc gia (Bộ Công Thương — 1800.6838)',
      escalationPath: [
        'Báo ngay cho UBND xã và Công an xã để giữ nguyên hiện trường buổi hội thảo không phép',
        'Tố cáo hành vi tổ chức bán hàng đa cấp không có Giấy chứng nhận đăng ký tới Sở Công Thương & Ủy ban Cạnh tranh Quốc gia (Bộ Công Thương)',
        'Trường hợp có dấu hiệu lừa đảo chiếm đoạt tài sản hoặc thu lợi bất chính quy mô lớn, chuyển hồ sơ sang Cơ quan CSĐT Công an xử lý hình sự',
      ],
      documents: [
        'Tờ rơi quảng cáo, sơ đồ trả thưởng hoa hồng đa cấp, ảnh/video quay buổi hội thảo',
        'Phiếu thu tiền, hợp đồng mua máy lọc nước và sản phẩm thực tế',
        'Danh sách các nạn nhân cùng bị lôi kéo đóng tiền',
      ],
      explanation:
        'Quản lý, cấp phép và kiểm tra hoạt động kinh doanh theo phương thức đa cấp thuộc thẩm quyền của Ủy ban Cạnh tranh Quốc gia (Bộ Công Thương) và Sở Công Thương địa phương. Nếu nhóm này có hành vi lừa đảo chiếm đoạt tài sản bỏ trốn, Công an sẽ vào cuộc điều tra hình sự.',
    },
    tags: ['da-cap-trai-phep', 'uy-ban-canh-tranh', 'bao-ve-ntd', 'bct'],
  },
  {
    id: 143,
    code: 'HS-143',
    chapter: 5,
    title: 'Xin cấp Giấy chứng nhận xuất xứ hàng hóa (C/O) xuất khẩu sang châu Âu',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Phạm Thúy Hằng',
      age: 35,
      job: 'Trưởng phòng xuất nhập khẩu dệt may',
      avatar: '🧥',
      hometown: 'Phường Phố Hiến, tỉnh Hưng Yên',
      currentResidence: 'Phường Phố Hiến, tỉnh Hưng Yên',
      incidentLocation: 'Phường Phố Hiến, tỉnh Hưng Yên',
    },
    situation:
      'Nhà máy may mặc của chị Hằng chuẩn bị xuất 2 container áo khoác mùa đông sang Đức. Đối tác yêu cầu phải có Giấy chứng nhận xuất xứ hàng hóa (C/O mẫu EUR.1) để lô hàng được hưởng thuế suất ưu đãi 0% theo Hiệp định EVFTA. Chị phải nộp hồ sơ xin cấp C/O ưu đãi trên hệ thống của Bộ nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Quản lý Xuất nhập khẩu khu vực — Cục Xuất nhập khẩu (Bộ Công Thương) qua hệ thống eCoSys',
      escalationPath: [
        'Đăng ký hồ sơ thương nhân trên hệ thống quản lý và cấp chứng nhận xuất xứ điện tử (ecosys.gov.vn)',
        'Khai báo định mức nguyên phụ liệu, quy tắc xuất xứ EVFTA và nộp hồ sơ đề nghị cấp C/O mẫu EUR.1',
        'Phòng Quản lý XNK khu vực (Bộ Công Thương) duyệt cấp C/O để doanh nghiệp gửi kèm bộ chứng từ cho đối tác châu Âu',
      ],
      documents: [
        'Đơn đề nghị cấp C/O mẫu EUR.1 khai trên hệ thống eCoSys',
        'Tờ khai hải quan xuất khẩu, Commercial Invoice, Packing List, Vận đơn',
        'Bảng kê khai nguyên phụ liệu và hóa đơn đầu vào chứng minh xuất xứ Việt Nam',
      ],
      explanation:
        'Quản lý xuất xứ hàng hóa và cấp Giấy chứng nhận xuất xứ ưu đãi (C/O theo các FTA như EVFTA, CPTPP, Form D, Form E...) thuộc thẩm quyền của Cục Xuất nhập khẩu — Bộ Công Thương.',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Hải quan (Bộ Tài chính) gật gù: "Hải quan tụi em nhận C/O để kiểm tra thuế ưu đãi chứ không phải nơi phát hành C/O ưu đãi chị Hằng ơi! Chị lên hệ thống eCoSys của Cục Xuất nhập khẩu — Bộ Công Thương xin cấp nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Xin Hải Quan Cấp C/O Xuất Khẩu',
        punchlineTip: 'Thông quan hàng → Hải quan (Bộ Tài chính); Cấp C/O xuất xứ ưu đãi → Bộ Công Thương.',
      },
      BNG: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Cục Lãnh sự cười xòa: "Đem áo khoác đi bán sang Đức thì cần giấy chứng nhận xuất xứ C/O của Bộ Công Thương chứ không phải công hàm ngoại giao của tụi em đâu chị!"',
        effectType: 'paper-fly',
        badgeTitle: 'Hợp Pháp Hóa Lãnh Sự Cho Áo Khoác',
        punchlineTip: 'Chứng nhận xuất xứ hàng hóa (C/O) thuộc Cục Xuất nhập khẩu — Bộ Công Thương.',
      },
    },
    tags: ['co-xuat-xu', 'xuat-khau', 'evfta', 'ecosys', 'bct'],
  },
  {
    id: 144,
    code: 'HS-144',
    chapter: 5,
    title: 'Đăng ký gắn logo "Đã thông báo" cho website bán hàng online',
    difficulty: 'tricky',
    isLocationSensitive: false,
    persona: {
      name: 'Anh Đặng Hoài Nam',
      age: 26,
      job: 'Founder thương hiệu thời trang local brand',
      avatar: '🛍️',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Thương hiệu thời trang của anh Nam mới xây dựng website riêng có chức năng giỏ hàng, đặt mua và thanh toán trực tuyến qua chuyển khoản/VNPay. Anh nghe nói nếu không thông báo website thương mại điện tử để gắn biểu tượng dấu tick xanh dưới chân trang có thể bị phạt hàng chục triệu đồng. Anh phải đăng ký website bán hàng này trên cổng thông tin của Bộ nào?',
    primaryAgencies: ['BCT'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Cổng thông tin Quản lý hoạt động Thương mại điện tử (online.gov.vn) — Cục TMĐT và Kinh tế số (Bộ Công Thương)',
      escalationPath: [
        'Tạo tài khoản thương nhân/tổ chức trên cổng online.gov.vn của Bộ Công Thương',
        'Chọn mục "Thông báo website thương mại điện tử bán hàng" (hoặc "Đăng ký" nếu là sàn TMĐT cho nhiều shop đăng bán)',
        'Hoàn thiện đầy đủ chính sách đổi trả, bảo mật, vận chuyển trên web và gắn đoạn mã logo xanh sau khi được duyệt',
      ],
      documents: [
        'Giấy chứng nhận ĐKDN hoặc Giấy chứng nhận đăng ký Hộ kinh doanh',
        'Thông tin tên miền website và công khai chính sách giao dịch chung, bảo mật, vận chuyển trên trang web',
        'Mã số thuế doanh nghiệp / hộ kinh doanh',
      ],
      explanation:
        'Toàn bộ hoạt động thương mại điện tử (website bán hàng có giỏ hàng, sàn TMĐT, ứng dụng mua sắm) chịu sự quản lý của Cục Thương mại điện tử và Kinh tế số — Bộ Công Thương. (Đừng nhầm với đăng ký tên miền .vn của VNNIC thuộc Bộ KH&CN!).',
    },
    customWrongReactions: {
      BKHCN: {
        npcMood: 'sweat',
        dialogue:
          'Kỹ sư Viễn thông xua tay: "Mua tên miền .vn thì sang VNNIC bên KH&CN tụi em, còn cái dấu tick xanh Đã thông báo dưới chân website bán hàng là của Bộ Công Thương (online.gov.vn) đấy anh Nam ơi!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Xin Bộ Khoa Học Cấp Tick Xanh Bán Hàng',
        punchlineTip: 'Tên miền .vn → Bộ KH&CN; Thông báo/đăng ký website TMĐT → Bộ Công Thương.',
      },
    },
    tags: ['website-tmdt', 'tick-xanh', 'online-gov-vn', 'bct'],
  },
  {
    id: 145,
    code: 'HS-145',
    chapter: 5,
    title: 'Mở quán pub/bar 3 tầng: vừa bán rượu vừa phải nghiệm thu PCCC',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lý Trung Kiên',
      age: 34,
      job: 'Chủ quán pub & bia thủ công',
      avatar: '🍻',
      hometown: 'Phường An Hải, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Anh Kiên cải tạo căn nhà 3 tầng rộng 400m² làm quán nhậu/pub phục vụ bia thủ công và rượu mạnh cho khách ngồi uống tại chỗ lẫn mua mang về. Trước khi đón khách, anh vừa phải làm thủ tục kinh doanh bán rượu hợp pháp, vừa bắt buộc hoàn tất hồ sơ thẩm định thiết kế và nghiệm thu phòng cháy chữa cháy (PCCC) cho cơ sở kinh doanh dịch vụ đông người. Anh cần làm việc với 2 ngành Bộ nào?',
    primaryAgencies: ['BCT', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND Phường Hải Châu (giấy phép bán lẻ/tiêu dùng rượu — ngành Công Thương) & Phòng Cảnh sát PCCC và CNCH — Công an TP. Đà Nẵng',
      escalationPath: [
        'Nộp hồ sơ thẩm định thiết kế và nghiệm thu hệ thống PCCC, lối thoát hiểm với lực lượng Cảnh sát PCCC (Bộ Công an)',
        'Nộp hồ sơ xin Giấy phép bán lẻ rượu / đăng ký bán rượu tiêu dùng tại chỗ theo ngành dọc Bộ Công Thương',
        'Đáp ứng thêm điều kiện về an toàn thực phẩm và không gây tiếng ồn vượt quy chuẩn khu dân cư',
      ],
      documents: [
        'Giấy chứng nhận ĐKDN / Hộ kinh doanh và hợp đồng thuê mặt bằng 3 tầng',
        'Hồ sơ thiết kế hệ thống báo cháy, chữa cháy, lối thoát nạn thứ hai (nộp Cảnh sát PCCC)',
        'Đơn đề nghị cấp phép bán rượu kèm hợp đồng mua rượu từ nguồn hợp pháp (ngành Công Thương)',
      ],
      explanation:
        'Đây là tình huống liên ngành cực phổ biến khi mở quán bar/nhậu quy mô lớn: Bộ Công Thương quản lý điều kiện kinh doanh mặt hàng rượu, còn Bộ Công an (Cảnh sát PCCC & CNCH) thẩm duyệt và nghiệm thu an toàn cháy nổ!',
    },
    customWrongReactions: {
      BVHTTDL: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Văn hóa nhắc nhỏ: "Quán pub có sân khấu ca nhạc hay karaoke mới cần thêm giấy phép biểu diễn bên em, còn hai cửa ải sống còn là Giấy phép bán rượu (Công Thương) và PCCC (Công an) anh nhé!"',
        effectType: 'megaphone',
        badgeTitle: 'Quên PCCC Mà Đi Xin Phép Văn Hóa',
        punchlineTip: 'Bán rượu → Bộ Công Thương; Thẩm duyệt & nghiệm thu PCCC → Bộ Công an.',
      },
    },
    tags: ['lien-nganh', 'ban-ruou', 'pccc', 'quan-bar', 'bct', 'bca'],
  },
  {
    id: 146,
    code: 'HS-146',
    chapter: 5,
    title: 'Xuất khẩu 5 container sầu riêng tươi: kiểm dịch thực vật & thông quan Hải quan',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Y Thanh Niê (Anh Tám)',
      age: 42,
      job: 'Giám đốc Hợp tác xã nông sản',
      avatar: '🥭',
      hometown: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      currentResidence: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      incidentLocation: 'Cửa khẩu Hữu Nghị, tỉnh Lạng Sơn',
    },
    situation:
      'Hợp tác xã của anh Tám đóng 5 container sầu riêng tươi đã có mã số vùng trồng để xuất khẩu chính ngạch sang Trung Quốc qua cửa khẩu Lạng Sơn. Để xe hàng thông suốt qua biên giới, anh bắt buộc phải hoàn thành 2 chốt thủ tục then chốt: lấy Giấy chứng nhận kiểm dịch thực vật (không có rệp sáp, tồn dư chất cấm) và mở tờ khai thông quan xuất khẩu tại cửa khẩu. Anh phải làm việc với 2 Bộ nào?',
    primaryAgencies: ['BNNMT', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục Kiểm dịch thực vật vùng (Bộ NN&MT) & Hải quan cửa khẩu Hữu Nghị (Bộ Tài chính)',
      escalationPath: [
        'Đăng ký kiểm dịch thực vật xuất khẩu trên Cổng thông tin Một cửa Quốc gia; cán bộ kiểm dịch lấy mẫu lô sầu riêng và cấp Chứng thư kiểm dịch thực vật',
        'Truyền tờ khai xuất khẩu điện tử tới Hải quan cửa khẩu (thuộc Bộ Tài chính), đính kèm chứng thư kiểm dịch và mã số vùng trồng/cơ sở đóng gói',
        'Hải quan kiểm tra hoàn tất và bấm thông quan cho 5 container sầu riêng sang cửa khẩu nước bạn',
      ],
      documents: [
        'Hợp đồng xuất khẩu, Invoice, Packing List và mã số vùng trồng/cơ sở đóng gói được nước nhập khẩu phê duyệt',
        'Giấy đăng ký kiểm dịch thực vật và kết quả kiểm nghiệm an toàn lô hàng',
        'Tờ khai hải quan xuất khẩu điện tử',
      ],
      explanation:
        'Xuất khẩu nông sản tươi luôn cần phối hợp chặt 2 Bộ: Bộ Nông nghiệp và Môi trường (hợp nhất Bộ NN&PTNT từ 2025) phụ trách kiểm dịch thực vật, mã số vùng trồng; còn Bộ Tài chính (Cục Hải quan) phụ trách mở tờ khai và thông quan hàng qua cửa khẩu.',
      lawNote2025:
        'Từ năm 2025, Cục Trồng trọt và Bảo vệ thực vật thuộc Bộ Nông nghiệp và Môi trường (sau hợp nhất), phối hợp liên thông điện tử với Cục Hải quan (Bộ Tài chính) qua Cơ chế Một cửa Quốc gia.',
    },
    tags: ['lien-nganh', 'xuat-khau-nong-san', 'kiem-dich-thuc-vat', 'hai-quan', 'bnnmt', 'btc'],
  },
  {
    id: 147,
    code: 'HS-147',
    chapter: 5,
    title: 'Mở công ty bán đồ điện tử kèm bốc thăm trúng TV ngày khai trương',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Hoàng Long',
      age: 37,
      job: 'Chủ chuỗi cửa hàng điện máy',
      avatar: '📺',
      hometown: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
      currentResidence: 'Phường Chợ Lớn, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Chợ Lớn, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Long sắp khai trương cửa hàng kinh doanh đồ điện tử gia dụng lớn tại TP.HCM. Anh cần làm song song 2 việc: (1) nộp hồ sơ thành lập Công ty TNHH thương mại điện tử mới để có pháp nhân xuất hóa đơn, và (2) đăng ký chương trình khuyến mãi khai trương "Mua hàng trên 2 triệu nhận phiếu bốc thăm trúng 5 chiếc Smart TV 65 inch" chạy trong phạm vi TP.HCM. Hai thủ tục này thuộc 2 Sở/Bộ nào?',
    primaryAgencies: ['BTC', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng ĐKKD — Sở Tài chính TP.HCM (thành lập công ty) & Sở Công Thương TP.HCM (đăng ký khuyến mãi may rủi)',
      escalationPath: [
        'Nộp hồ sơ thành lập Công ty TNHH tại Phòng ĐKKD thuộc Sở Tài chính TP.HCM qua mạng',
        'Sau khi có Giấy chứng nhận ĐKDN, nộp hồ sơ đăng ký chương trình khuyến mãi bốc thăm trúng thưởng tới Sở Công Thương TP.HCM',
        'Khi được Sở Công Thương xác nhận văn bản, công khai thể lệ và tiến hành khai trương',
      ],
      documents: [
        'Hồ sơ thành lập Công ty TNHH (Điều lệ, Giấy đề nghị ĐKDN, CCCD chủ sở hữu)',
        'Văn bản đăng ký thực hiện chương trình khuyến mãi may rủi kèm thể lệ chi tiết',
        'Mẫu phiếu bốc thăm trúng thưởng và danh mục giải thưởng Smart TV',
      ],
      explanation:
        'Cặp bài trùng rất hay gặp khi mở công ty bán lẻ: Bộ Tài chính (Phòng ĐKKD thuộc Sở Tài chính sau hợp nhất KH&ĐT) cấp giấy phép thành lập công ty, còn Bộ Công Thương (Sở Công Thương) xác nhận đăng ký chương trình khuyến mãi bốc thăm trúng thưởng.',
      lawNote2025:
        'Từ 2025, đăng ký doanh nghiệp chuyển sang Sở Tài chính (thay vì Sở KH&ĐT cũ), giúp phân định rõ Tài chính lo "giấy khai sinh doanh nghiệp & thuế", Công Thương lo "khuyến mãi & thị trường".',
    },
    tags: ['lien-nganh', 'dkkd', 'khuyen-mai', 'hop-nhat-2025', 'btc', 'bct'],
  },
  {
    id: 148,
    code: 'HS-148',
    chapter: 5,
    title: 'Mua phải thực phẩm chức năng & mỹ phẩm giả trên livestream TikTok',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đặng Hải Yến',
      age: 31,
      job: 'Nhân viên ngân hàng',
      avatar: '🧴',
      hometown: 'Phường Hải An, TP. Hải Phòng',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Xem livestream TikTok giảm giá sốc, chị Yến mua combo viên uống collagen (thực phẩm bảo vệ sức khỏe) và kem dưỡng da "nhập khẩu Hàn Quốc". Dùng được 4 ngày mặt chị nổi mẩn đỏ rát bỏng, đem hỏi nhà phân phối chính hãng mới hay cả 2 lọ đều là hàng nhái bao bì tinh vi, không có số tiếp nhận công bố sản phẩm. Chị muốn tố cáo cả chất lượng sản phẩm gây hại sức khỏe lẫn hành vi bán hàng giả trên sàn TMĐT tới 2 ngành Bộ nào?',
    primaryAgencies: ['BYT', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Hà Nội (kiểm tra mỹ phẩm/TPCN) & Chi cục Quản lý thị trường — Sở Công Thương / Tổng đài NTD 1800.6838',
      escalationPath: [
        'Đi khám da liễu lấy giấy chẩn đoán kích ứng do mỹ phẩm/TPCN và giữ nguyên bao bì, hóa đơn đơn hàng TikTok Shop',
        'Phản ánh tới Sở Y tế (hoặc Cục ATTP / Cục Quản lý Dược — Bộ Y tế) kiểm tra số công bố, lấy mẫu kiểm nghiệm chất lượng sản phẩm',
        'Đồng thời gửi đơn tới Chi cục QLTT (Sở Công Thương) & Ủy ban Cạnh tranh Quốc gia để xử lý gian hàng bán hàng giả trên TMĐT',
      ],
      documents: [
        'Sản phẩm collagen & kem dưỡng còn lại kèm vỏ hộp, tem nhãn',
        'Ảnh chụp phiên livestream, hóa đơn điện tử trên sàn TMĐT và thông tin kho gửi hàng trên vận đơn',
        'Hồ sơ khám da liễu xác nhận tổn thương da sau khi sử dụng',
      ],
      explanation:
        'Thực phẩm bảo vệ sức khỏe và mỹ phẩm thuộc quản lý chuyên ngành về công bố chất lượng và an toàn của Bộ Y tế; trong khi hành vi kinh doanh hàng giả, hàng nhái trên sàn TMĐT và bảo vệ người tiêu dùng do Bộ Công Thương (Chi cục QLTT & Ủy ban Cạnh tranh QG) xử lý.',
      lawNote2025:
        'Từ NĐ 40/2025/NĐ-CP, Chi cục QLTT trực thuộc Sở Công Thương phối hợp trực tiếp với Sở Y tế tỉnh/TP trong các đợt kiểm tra liên ngành mỹ phẩm, thực phẩm chức năng bán online.',
    },
    customWrongReactions: {
      BKHCN: {
        npcMood: 'sweat',
        dialogue:
          'Kỹ sư Sở KH&CN nhíu mày: "Kem bôi lên mặt với viên uống vào bụng là địa hạt quản lý của Bộ Y tế, còn gian hàng bán đồ fake trên TikTok là việc của Quản lý thị trường (Bộ Công Thương) chị Yến ơi!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Mang Kem Dưỡng Da Đi Đo Lường Khoa Học',
        punchlineTip: 'Chất lượng TPCN/mỹ phẩm → Bộ Y tế; Hàng giả trên sàn TMĐT → Bộ Công Thương.',
      },
    },
    tags: ['lien-nganh', 'my-pham-gia', 'thuc-pham-chuc-nang', 'tmdt', 'byt', 'bct'],
  },
  {
    id: 149,
    code: 'HS-149',
    chapter: 5,
    title: 'Cây xăng vừa bán xăng kém chất lượng vừa nghi gắn chip đong thiếu lít',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lê Thanh Tùng',
      age: 38,
      job: 'Tài xế xe tải đường dài',
      avatar: '🚛',
      hometown: 'Phường Hạc Thành, tỉnh Thanh Hóa',
      currentResidence: 'Phường Hạc Thành, tỉnh Thanh Hóa',
      incidentLocation: 'Xã Quảng Xương, tỉnh Thanh Hóa',
    },
    situation:
      'Anh Tùng và nhiều tài xế phản ánh một cây xăng ven quốc lộ đổ đầy bình ghi 55 lít dù dung tích bình xe chỉ 45 lít, đổ xong xe chạy khựng máy chết bugi nghi xăng pha tạp chất và trụ bơm bị gắn chip gian lận đo lường. Để vừa kiểm tra nguồn gốc/giấy phép kinh doanh xăng dầu vừa niêm phong kiểm định sai số trụ bơm và chất lượng mẫu xăng, 2 ngành Bộ nào sẽ vào cuộc?',
    primaryAgencies: ['BCT', 'BKHCN'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục Quản lý thị trường (Sở Công Thương tỉnh Thanh Hóa) & Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN tỉnh Thanh Hóa)',
      escalationPath: [
        'Giữ hóa đơn đổ xăng, quay video đồng hồ trụ bơm và dung tích thực tế của bình nhiên liệu',
        'Báo Chi cục QLTT (Sở Công Thương) kiểm tra đột xuất nguồn gốc xăng dầu, hóa đơn đầu vào và điều kiện kinh doanh',
        'Phối hợp Chi cục Tiêu chuẩn Đo lường Chất lượng (Sở KH&CN) kiểm định độ chính xác trụ bơm (phát hiện chip gian lận) và lấy mẫu xăng thử nghiệm chất lượng theo QCVN',
      ],
      documents: [
        'Hóa đơn điện tử từng lần bán xăng dầu tại cửa hàng',
        'Clip ghi lại đồng hồ hiển thị số lít vượt dung tích bình xe và biển hiệu trạm xăng',
        'Biên bản sửa chữa xe ghi nhận nguyên nhân nhiên liệu bẩn (nếu có)',
      ],
      explanation:
        'Vụ gian lận cây xăng điển hình đòi hỏi 2 ngành phối hợp: Bộ Công Thương (Chi cục QLTT / Sở Công Thương) quản lý kinh doanh, nguồn gốc và giấy phép bán lẻ xăng dầu; còn Bộ Khoa học và Công nghệ (Chi cục Tiêu chuẩn Đo lường Chất lượng) kiểm định thiết bị đo trụ bơm và thử nghiệm chất lượng nhiên liệu!',
      lawNote2025:
        'Theo NĐ 40/2025/NĐ-CP, Chi cục QLTT về trực thuộc Sở Công Thương giúp phối hợp liên ngành ngay cấp tỉnh với Sở KH&CN cực kỳ nhanh gọn.',
    },
    tags: ['lien-nganh', 'xang-dau', 'gian-lan-do-luong', 'qltt', 'bct', 'bkhcn'],
  },
  {
    id: 150,
    code: 'HS-150',
    chapter: 5,
    title: 'Chuỗi quán ăn bị tố vừa dùng 2 sổ sách trốn thuế vừa bán nước ngọt nhái',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Cao Minh Triết',
      age: 30,
      job: 'Cựu quản lý cửa hàng ăn uống',
      avatar: '🧾',
      hometown: 'Phường Pleiku, tỉnh Gia Lai',
      currentResidence: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Nghỉ việc vì bất bình với cách làm ăn gian dối, anh Triết gửi đơn tố giác chuỗi quán nướng nơi mình từng quản lý: (1) chủ chuỗi lập 2 hệ thống sổ sách, yêu cầu khách chuyển khoản vào tài khoản cá nhân người nhà để không xuất hóa đơn trốn thuế hàng tỷ đồng; (2) nhập hàng loạt thùng nước ngọt và tương ớt in nhái bao bì thương hiệu nổi tiếng đem bán cho thực khách. Đơn tố giác này cần gửi tới 2 ngành Bộ nào?',
    primaryAgencies: ['BTC', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cơ quan Thuế quản lý doanh nghiệp tại TP.HCM (Bộ Tài chính) & Chi cục Quản lý thị trường — Sở Công Thương TP.HCM',
      escalationPath: [
        'Gửi đơn tố giác hành vi không xuất hóa đơn, lập 2 sổ sách trốn thuế kèm bằng chứng tới Cơ quan Thuế (Bộ Tài chính)',
        'Gửi tin báo về kho hàng nước ngọt/gia vị nhái thương hiệu tới Chi cục QLTT (Sở Công Thương) kiểm tra đột xuất',
        'Nếu số tiền trốn thuế hoặc giá trị hàng giả vượt ngưỡng hình sự, cả 2 cơ quan sẽ chuyển hồ sơ sang Cơ quan CSĐT Công an',
      ],
      documents: [
        'Ảnh chụp 2 bộ sổ doanh thu thực tế và báo cáo thuế, danh sách tài khoản cá nhân nhận tiền khách',
        'Mẫu chai nước ngọt, tương ớt nhái nhãn hiệu và hóa đơn nhập hàng trôi nổi',
        'Địa chỉ cụ thể của các chi nhánh và kho tổng của chuỗi quán',
      ],
      explanation:
        'Hai hành vi vi phạm tách bạch hai ngành kinh tế: Bộ Tài chính (Cơ quan Thuế) thanh tra hóa đơn, sổ sách và truy thu xử lý trốn thuế; Bộ Công Thương (Chi cục QLTT thuộc Sở Công Thương) kiểm tra kho hàng và xử phạt hành vi buôn bán hàng giả mạo nhãn hiệu.',
    },
    tags: ['lien-nganh', 'tron-thue', 'hang-nhai', 'qltt', 'btc', 'bct'],
  },
];
