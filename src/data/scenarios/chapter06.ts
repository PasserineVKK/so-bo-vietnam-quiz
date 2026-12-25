import type { Scenario } from '../../types/game';

export const CHAPTER_06_SCENARIOS: Scenario[] = [
  {
    id: 151,
    code: 'HS-151',
    chapter: 6,
    title: 'Cả nhóm văn phòng nhập viện vì ngộ độc sau bữa bún đậu mắm tôm',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Tiến Đạt',
      age: 29,
      job: 'Nhân viên thiết kế đồ họa',
      avatar: '🤢',
      hometown: 'Phường Phố Hiến, tỉnh Hưng Yên',
      currentResidence: 'Phường Đống Đa, TP. Hà Nội',
      incidentLocation: 'Phường Đống Đa, TP. Hà Nội',
    },
    situation:
      'Buổi trưa cả nhóm 7 đồng nghiệp của anh Đạt rủ nhau đi ăn bún đậu mắm tôm ở quán vỉa hè gần công ty. Tới 4 giờ chiều cả nhóm đồng loạt đau quặn bụng, sốt cao, nôn ói dữ dội phải kéo nhau vào bệnh viện cấp cứu. Anh Đạt muốn báo cơ quan chức năng đến lấy mẫu thực phẩm và kiểm tra điều kiện vệ sinh của quán ăn ngay lập tức thì gọi tới cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục An toàn vệ sinh thực phẩm / Sở Y tế TP. Hà Nội (và Trạm Y tế Phường Đống Đa)',
      escalationPath: [
        'Báo ngay cho bác sĩ bệnh viện nơi cấp cứu và đường dây nóng Chi cục ATVSTP (thuộc Sở Y tế nơi có quán ăn)',
        'Cơ quan Y tế cử đoàn kiểm tra phối hợp UBND phường xuống quán lấy mẫu lưu thực phẩm, mắm tôm, chả cốm đi xét nghiệm',
        'Xác định nguyên nhân ngộ độc, đình chỉ hoạt động quán vi phạm và xử phạt hành chính',
      ],
      documents: [
        'Giấy ra viện / tóm tắt bệnh án chẩn đoán ngộ độc thực phẩm của các thành viên trong nhóm',
        'Hóa đơn thanh toán, ảnh chụp địa chỉ quán ăn và món ăn (nếu có)',
        'Danh sách số người cùng ăn và triệu chứng khởi phát',
      ],
      explanation:
        'Xử lý sự cố ngộ độc thực phẩm tại quán ăn, nhà hàng, dịch vụ ăn uống và kiểm tra an toàn thực phẩm thuộc chức năng trực tiếp của ngành Y tế (Chi cục ATVSTP / Sở Y tế — Bộ Y tế; riêng TP.HCM có Sở An toàn thực phẩm theo cơ chế đặc thù).',
    },
    customWrongReactions: {
      BXD: {
        npcMood: 'laughing',
        dialogue:
          'Kỹ sư Sở Xây dựng ôm bụng cười: "Anh Đạt ơi, bên Xây dựng tụi em chỉ đổ bê tông cốt thép chứ không trám bụng đau vì bún đậu mắm tôm đâu! Báo ngay Chi cục ATVSTP — Sở Y tế đến kiểm tra quán nhé!"',
        effectType: 'megaphone',
        badgeTitle: 'Đổ Bê Tông Trám Bụng Đau',
        punchlineTip: 'Ngộ độc thực phẩm ở quán ăn → Chi cục ATVSTP / Sở Y tế (Bộ Y tế).',
      },
      BCT: {
        npcMood: 'awkward',
        dialogue:
          'Kiểm soát viên QLTT lắc đầu: "Quán này đâu có bán bún đậu giả mạo nhãn hiệu hay chặt chém giá đâu anh! Chuyện ngộ độc thực phẩm dịch vụ ăn uống phải báo Sở Y tế / Chi cục ATVSTP ngay kẻo quán dọn sạch mẫu!"',
        effectType: 'sweat-drop',
        badgeTitle: 'Gọi Quản Lý Thị Trường Chữa Đau Bụng',
        punchlineTip: 'Dịch vụ ăn uống & điều tra ngộ độc thực phẩm thuộc ngành Bộ Y tế.',
      },
      BNNMT: {
        npcMood: 'confused',
        dialogue:
          'Cán bộ Nông nghiệp xua tay: "Con tôm dưới biển thì bên em quản, nhưng mắm tôm lên mâm bún đậu gây ngộ độc ở quán ăn là thẩm quyền của Sở Y tế anh ơi!"',
        effectType: 'paper-fly',
        badgeTitle: 'Truy Xuất Nguồn Gốc Con Tôm Trong Mắm',
        punchlineTip: 'Quán ăn, tiệc cưới, bếp ăn tập thể gây ngộ độc → Bộ Y tế (Sở Y tế).',
      },
    },
    tags: ['ngo-doc-thuc-pham', 'attp', 'quan-an', 'byt'],
  },
  {
    id: 152,
    code: 'HS-152',
    chapter: 6,
    title: 'Ngộ độc thực phẩm hàng loạt tại tiệc cưới và bếp ăn khu công nghiệp',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Hường',
      age: 34,
      job: 'Tổ trưởng sản xuất khu công nghiệp',
      avatar: '🍱',
      hometown: 'Xã Yên Phong, tỉnh Bắc Ninh',
      currentResidence: 'Xã Yên Phong, tỉnh Bắc Ninh',
      incidentLocation: 'Xã Yên Phong, tỉnh Bắc Ninh',
    },
    situation:
      'Sau bữa cơm tăng ca buổi tối do công ty suất ăn công nghiệp nấu cho nhà máy (đơn vị này cũng hay nhận nấu tiệc cưới lưu động trong vùng), hơn 45 công nhân cùng ca với chị Hường bị chóng mặt, đau bụng, nôn mửa hàng loạt phải đưa đi cấp cứu. Cơ quan nào giữ vai trò chủ trì điều tra nguyên nhân ngộ độc và truy trách nhiệm bếp ăn tập thể này?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục An toàn vệ sinh thực phẩm / Sở Y tế tỉnh Bắc Ninh (và Trạm Y tế xã phối hợp cấp cứu)',
      escalationPath: [
        'Kích hoạt cấp cứu y tế cho toàn bộ công nhân bị triệu chứng tại bệnh viện gần nhất',
        'Sở Y tế / Chi cục ATVSTP lập tức niêm phong tủ lưu mẫu thức ăn 24 giờ của bếp ăn và lấy mẫu bệnh phẩm',
        'Công bố nguyên nhân vi sinh/độc tố, xử phạt nặng đơn vị cung cấp suất ăn (hoặc chuyển Công an nếu hậu quả đặc biệt nghiêm trọng)',
      ],
      documents: [
        'Thực đơn bữa ăn ca và mẫu thức ăn lưu 24 giờ tại bếp ăn nhà máy',
        'Hợp đồng cung cấp suất ăn công nghiệp & hóa đơn nguồn gốc nguyên liệu đầu vào',
        'Danh sách công nhân nhập viện và báo cáo ban đầu của phòng y tế công ty',
      ],
      explanation:
        'Mọi vụ ngộ độc tập thể tại bếp ăn khu công nghiệp, nhà hàng tiệc cưới hay dịch vụ nấu cỗ lưu động đều do ngành Y tế (Chi cục ATVSTP / Sở Y tế — Bộ Y tế) chủ trì điều tra, xét nghiệm mẫu lưu và xử lý vi phạm ATTP.',
    },
    tags: ['ngo-doc-thuc-pham', 'bep-an-kcn', 'tiec-cuoi', 'attp', 'byt'],
  },
  {
    id: 153,
    code: 'HS-153',
    chapter: 6,
    title: 'Tố cáo lò làm giò chả, bún tươi trộn hàn the bán khắp chợ đêm',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Trịnh Thị Hạnh',
      age: 41,
      job: 'Tiểu thương bán rau sạch',
      avatar: '🥟',
      hometown: 'Phường Nam Định, tỉnh Ninh Bình',
      currentResidence: 'Phường Nam Định, tỉnh Ninh Bình',
      incidentLocation: 'Phường Nam Định, tỉnh Ninh Bình',
    },
    situation:
      'Gần nhà chị Hạnh có một cơ sở gia công bún tươi và giò chả bỏ sỉ cho các quán ăn sáng. Nhiều lần chị tận mắt thấy chủ lò đổ bột hóa chất màu trắng không nhãn mác nghi là hàn the và chất tẩy trắng vào cối xay thịt, mẻ giò để ngoài trời nắng 2 ngày vẫn giòn sần sật không thiu. Chị muốn tố giác cơ sở dùng phụ gia thực phẩm cấm này tới cơ quan quản lý ATTP thuộc Bộ nào?',
    primaryAgencies: ['BYT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục An toàn vệ sinh thực phẩm — Sở Y tế tỉnh Ninh Bình (phối hợp UBND phường & Cảnh sát Kinh tế/Môi trường nếu hình sự)',
      escalationPath: [
        'Gửi tin báo kèm hình ảnh/video (giữ bí mật danh tính người tố giác) tới đường dây nóng Sở Y tế / Chi cục ATVSTP tỉnh',
        'Đoàn kiểm tra liên ngành thực hiện test nhanh hàn the (borax) ngay tại lò sản xuất và lấy mẫu kiểm nghiệm định lượng',
        'Tiêu hủy toàn bộ thực phẩm bẩn, đình chỉ cơ sở và chuyển Công an khởi tố nếu dùng chất cấm vượt ngưỡng hình sự',
      ],
      documents: [
        'Địa chỉ chính xác và khung giờ lò bún/giò chả hoạt động sản xuất',
        'Ảnh/video ghi nhận quá trình pha trộn hóa chất (nếu thu thập an toàn)',
        'Mẫu giò chả/bún tươi mua trực tiếp từ cơ sở (nếu có)',
      ],
      explanation:
        'Quản lý phụ gia thực phẩm, chất hỗ trợ chế biến và thanh tra xử lý hành vi trộn hóa chất cấm như hàn the, formol vào thực phẩm ăn ngay (bún, giò chả) thuộc thẩm quyền chủ trì của Bộ Y tế (Sở Y tế / Chi cục ATVSTP). Trường hợp đủ yếu tố tội phạm vi phạm quy định về ATTP sẽ chuyển Bộ Công an điều tra.',
    },
    customWrongReactions: {
      BCT: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công Thương nhắc nhẹ: "Hàn the là phụ gia hóa học cấm trong thực phẩm gây độc cho gan thận, khâu test nhanh và quản lý phụ gia thực phẩm do Sở Y tế (Chi cục ATVSTP) nắm mũi nhọn chị Hạnh nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Báo Công Thương Test Hàn The',
        punchlineTip: 'Phụ gia thực phẩm cấm (hàn the, chất tẩy bún/giò) → Sở Y tế / Bộ Y tế.',
      },
    },
    tags: ['han-the', 'thuc-pham-ban', 'attp', 'phu-gia', 'byt'],
  },
  {
    id: 154,
    code: 'HS-154',
    chapter: 6,
    title: 'Phòng khám tư nhân "vẽ bệnh" nâng giá gói khám 299k lên 18 triệu',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Hoàng Bích Liên',
      age: 28,
      job: 'Nhân viên chăm sóc khách hàng',
      avatar: '🩺',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Bến Thành, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Bến Thành, TP. Hồ Chí Minh',
    },
    situation:
      'Thấy quảng cáo trên mạng gói khám phụ khoa tổng quát 299 nghìn, chị Liên ghé một phòng khám đa khoa tư nhân. Vào khám, nhân viên chỉ vào màn hình siêu âm dọa chị "viêm lộ tuyến sắp biến chứng ung thư", thuyết phục làm thủ thuật chiếu tia và truyền thuốc ngay lập tức với tổng hóa đơn lên tới 18 triệu đồng. Hôm sau chị sang bệnh viện công khám lại thì bác sĩ bảo chỉ viêm nhẹ uống thuốc vài trăm nghìn là khỏi! Chị phải tố cáo phòng khám "vẽ bệnh moi tiền" này tới cơ quan nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đường dây nóng & Thanh tra/Phòng Quản lý dịch vụ y tế — Sở Y tế TP.HCM (thuộc ngành Bộ Y tế)',
      escalationPath: [
        'Thu thập toàn bộ sổ khám bệnh, phiếu thu 18 triệu của phòng khám tư và kết quả khám đối chứng tại bệnh viện công lập',
        'Gọi đường dây nóng Sở Y tế nơi đặt phòng khám (hoặc qua ứng dụng phản ánh Y tế trực tuyến của Sở Y tế)',
        'Sở Y tế kiểm tra đột xuất chứng chỉ hành nghề bác sĩ, niêm yết giá dịch vụ, hồ sơ bệnh án để xử phạt, tước giấy phép hoạt động',
      ],
      documents: [
        'Sổ khám bệnh, toa thuốc, phiếu chỉ định thủ thuật và biên lai thu 18 triệu đồng',
        'Kết quả khám đối chứng của bệnh viện chuyên khoa công lập',
        'Ảnh chụp tin nhắn quảng cáo gói 299 nghìn và bảng giá phòng khám',
      ],
      explanation:
        'Thanh tra hoạt động hành nghề y tư nhân, kiểm tra giấy phép hoạt động, chứng chỉ hành nghề bác sĩ và xử lý phòng khám "vẽ bệnh moi tiền" là thẩm quyền trực tiếp của Sở Y tế và Bộ Y tế.',
    },
    customWrongReactions: {
      BCT: {
        npcMood: 'awkward',
        dialogue:
          'Kiểm soát viên QLTT xua tay: "Chị Liên ơi, em đâu có học trường Y để biết siêu âm có bị viêm lộ tuyến thật hay bịa ra đâu! Vụ phòng khám tư vẽ bệnh moi tiền chị phải gửi thẳng Sở Y tế để họ rút giấy phép hành nghề nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Nhờ QLTT Đọc Kết Quả Siêu Âm',
        punchlineTip: 'Phòng khám tư nhân vẽ bệnh, hành nghề y sai phép → Sở Y tế (Bộ Y tế).',
      },
      BCA: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công an giải thích: "Nếu phòng khám khóa cửa uy hiếp cưỡng đoạt tiền thì tụi em còng tay ngay, còn trường hợp tư vấn thổi phồng bệnh tình và sai phác đồ điều trị thì Sở Y tế phải kiểm tra chuyên môn xử phạt trước chị ạ!"',
        effectType: 'whistle-shake',
        badgeTitle: 'Báo Công An Soi Phác Đồ Y Khoa',
        punchlineTip: 'Phòng khám tư vẽ bệnh (chưa có hành vi bắt giữ/đe dọa) → Sở Y tế (Bộ Y tế).',
      },
    },
    tags: ['phong-kham-tu', 've-benh', 'hanh-nghe-y', 'byt'],
  },
  {
    id: 155,
    code: 'HS-155',
    chapter: 6,
    title: 'Khiếu nại nghi vấn sai sót chuyên môn sau ca phẫu thuật tại bệnh viện',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Ông Vũ Đình Tùng',
      age: 57,
      job: 'Kỹ sư cơ khí nghỉ hưu',
      avatar: '🏥',
      hometown: 'Phường Trường Vinh, tỉnh Nghệ An',
      currentResidence: 'Phường Trường Vinh, tỉnh Nghệ An',
      incidentLocation: 'Phường Trường Vinh, tỉnh Nghệ An',
    },
    situation:
      'Vợ ông Tùng vào mổ ruột thừa tại một bệnh viện trên địa bàn tỉnh, xuất viện 5 ngày sau bụng đau dữ dội sốt cao. Đưa đi chụp chiếu ở bệnh viện tuyến khác thì phát hiện ổ áp-xe nhiễm trùng nghi do bỏ sót vật tư gạc trong ổ bụng, nhưng bệnh viện mổ ban đầu lại trả lời vòng vo né tránh trách nhiệm. Ông cần gửi đơn yêu cầu thành lập Hội đồng chuyên môn xác định sai sót y khoa tới cơ quan nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế tỉnh Nghệ An (hoặc Bộ Y tế nếu là bệnh viện trực thuộc Bộ)',
      escalationPath: [
        'Gửi đơn đề nghị bằng văn bản tới Giám đốc bệnh viện yêu cầu sao lục hồ sơ bệnh án và giải trình',
        'Gửi đơn khiếu nại tới Sở Y tế (hoặc Cục Quản lý Khám, chữa bệnh — Bộ Y tế đối với bệnh viện tuyến Trung ương) đề nghị thành lập Hội đồng chuyên môn độc lập',
        'Căn cứ kết luận của Hội đồng chuyên môn để yêu cầu bồi thường thiệt hại (hoặc khởi kiện ra Tòa án nếu không thỏa thuận được)',
      ],
      documents: [
        'Đơn đề nghị xem xét sai sót chuyên môn kỹ thuật trong khám chữa bệnh',
        'Bản sao hồ sơ bệnh án phẫu thuật ban đầu và phim chụp CT/X-quang phát hiện biến chứng',
        'Hóa đơn chi phí cấp cứu, điều trị khắc phục hậu quả',
      ],
      explanation:
        'Theo Luật Khám bệnh, chữa bệnh, việc tiếp nhận khiếu nại tai biến y khoa và thành lập Hội đồng chuyên môn đánh giá có hay không sai sót chuyên môn kỹ thuật thuộc thẩm quyền của Sở Y tế hoặc Bộ Y tế (tùy cấp quản lý bệnh viện).',
    },
    tags: ['sai-sot-chuyen-mon', 'tai-bien-y-khoa', 'benh-vien', 'byt'],
  },
  {
    id: 156,
    code: 'HS-156',
    chapter: 6,
    title: 'Spa gội đầu tiêm filler nâng mũi chui gây sưng tím hoại tử',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Trần Bảo Nhi',
      age: 24,
      job: 'Nhân viên bán hàng thời trang',
      avatar: '💉',
      hometown: 'Phường Pleiku, tỉnh Gia Lai',
      currentResidence: 'Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh',
    },
    situation:
      'Tin lời quảng cáo "tiêm filler mũi Hàn Quốc chỉ 1,9 triệu không đau" trên Facebook, chị Nhi đến một tiệm spa chăm sóc da trong hẻm. Người tự xưng "giám đốc thẩm mỹ" lấy ống tiêm chích thẳng vào sống mũi, 2 ngày sau mũi chị đau nhức tím bầm, bác sĩ bệnh viện da liễu chẩn đoán tắc mạch sắp hoại tử! Hóa ra tiệm này chỉ đăng ký gội đầu dưỡng sinh chứ không có giấy phép phòng khám thẩm mỹ. Chị phải tố cáo cơ sở làm đẹp xâm lấn chui này tới cơ quan nào?',
    primaryAgencies: ['BYT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Hồ Chí Minh (kiểm tra, đình chỉ cơ sở thẩm mỹ xâm lấn không phép) — phối hợp Công an nếu gây thương tật nặng',
      escalationPath: [
        'Vào ngay bệnh viện chuyên khoa Da liễu / Phẫu thuật tạo hình tiêm thuốc giải filler và cấp cứu giữ mô mũi',
        'Gửi đơn tố cáo kèm bệnh án, hình ảnh biến chứng, tin nhắn đặt lịch tới Sở Y tế địa phương',
        'Sở Y tế thanh tra đột xuất, xử phạt hành vi cung cấp dịch vụ khám chữa bệnh không phép (thủ thuật xâm lấn tiêm chích) và đình chỉ cơ sở; chuyển Công an nếu đủ tỷ lệ thương tật hình sự',
      ],
      documents: [
        'Hồ sơ cấp cứu và chẩn đoán biến chứng tắc mạch/hoại tử do tiêm filler của bệnh viện',
        'Tin nhắn tư vấn, biên lai chuyển khoản và địa chỉ, bảng hiệu tiệm spa',
        'Ảnh chụp vỏ hộp thuốc filler đã tiêm (nếu có)',
      ],
      explanation:
        'Các thủ thuật thẩm mỹ có xâm lấn (tiêm filler, botox, căng chỉ, cắt mí, nâng mũi, hút mỡ) bắt buộc phải do bác sĩ có chứng chỉ hành nghề thực hiện tại phòng khám chuyên khoa thẩm mỹ hoặc bệnh viện được Sở Y tế / Bộ Y tế cấp phép. Tiệm spa gội đầu tự ý tiêm chích là hành nghề y trái phép thuộc Sở Y tế xử lý!',
    },
    customWrongReactions: {
      BCT: {
        npcMood: 'shocked',
        dialogue:
          'Cán bộ Công Thương tá hỏa: "Trời đất ơi tiêm filler vào mặt bị tắc mạch hoại tử rồi chị còn sang Công Thương làm gì! Chích kim xâm lấn không phép là vi phạm y khoa nghiêm trọng, báo ngay Sở Y tế đi chị ơi!"',
        effectType: 'siren-flash',
        badgeTitle: 'Báo Quản Lý Thị Trường Cấp Cứu Mũi',
        punchlineTip: 'Spa/thẩm mỹ viện tiêm filler, cắt mí chui xâm lấn → Sở Y tế (Bộ Y tế).',
      },
      BVHTTDL: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Văn hóa nhăn mặt: "Làm đẹp đúng là thẩm mỹ thật, nhưng thẩm mỹ viện tiêm chích y khoa nằm bên Sở Y tế chứ đâu thuộc mảng nghệ thuật của tụi em đâu bạn!"',
        effectType: 'sweat-drop',
        badgeTitle: 'Nhầm Thẩm Mỹ Viện Thành Mỹ Thuật',
        punchlineTip: 'Thẩm mỹ xâm lấn (tiêm filler, phẫu thuật) thuộc quản lý của Bộ Y tế.',
      },
    },
    tags: ['spa-chui', 'tiem-filler', 'tham-my-xam-lan', 'byt'],
  },
  {
    id: 157,
    code: 'HS-157',
    chapter: 6,
    title: 'Nghi mua phải thuốc tây kháng sinh và thuốc huyết áp giả tại nhà thuốc nhỏ',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Cô Lê Thị Tư',
      age: 59,
      job: 'Nội trợ',
      avatar: '💊',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Ninh Kiều, TP. Cần Thơ',
      incidentLocation: 'Phường Ninh Kiều, TP. Cần Thơ',
    },
    situation:
      'Cô Tư mua hộp thuốc điều trị huyết áp ngoại nhập cho chồng tại một hiệu thuốc nhỏ gần chợ. Về nhà bóc vỉ thấy màu viên thuốc nhạt bất thường, chữ in trên vỏ hộp nhòe nét và tra số đăng ký lưu hành trên trang Cục Quản lý Dược không hề tồn tại. Cô cần trình báo để cơ quan chuyên môn thu hồi, kiểm nghiệm lô thuốc nghi giả này tại Bộ nào?',
    primaryAgencies: ['BYT'],
    acceptableAlternate: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Cần Thơ (Phòng Nghiệp vụ Dược / Trung tâm Kiểm nghiệm) & Cục Quản lý Dược (Bộ Y tế)',
      escalationPath: [
        'Ngưng sử dụng ngay vỉ thuốc nghi giả, giữ nguyên bao bì, lô sản xuất và biên lai mua hàng',
        'Trình báo tới Sở Y tế địa phương để cử cán bộ kiểm tra nhà thuốc, niêm phong lô hàng và gửi Trung tâm Kiểm nghiệm phân tích hoạt chất',
        'Nếu kết quả giám định là thuốc giả, Sở Y tế thu hồi toàn bộ, xử phạt và chuyển Công an điều tra hình sự đường dây sản xuất thuốc giả',
      ],
      documents: [
        'Vỏ hộp thuốc, vỉ thuốc còn lại ghi rõ số lô, hạn dùng, số đăng ký',
        'Hóa đơn bán lẻ hoặc sao kê chuyển khoản tại hiệu thuốc',
        'Địa chỉ và tên bảng hiệu hiệu thuốc nơi đã mua',
      ],
      explanation:
        'Thuốc tân dược, số đăng ký lưu hành, kiểm nghiệm hoạt chất và phát hiện xử lý thuốc giả tại các cơ sở bán lẻ dược phẩm thuộc thẩm quyền quản lý trực tiếp của ngành Y tế (Sở Y tế và Cục Quản lý Dược — Bộ Y tế).',
    },
    tags: ['thuoc-gia', 'duoc-pham', 'cuc-quan-ly-duoc', 'byt'],
  },
  {
    id: 158,
    code: 'HS-158',
    chapter: 6,
    title: 'Hỏng da mặt vì hũ kem trộn trắng da tự pha không rõ nguồn gốc',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Ngô Mỹ Quyên',
      age: 22,
      job: 'Sinh viên năm cuối',
      avatar: '🧴',
      hometown: 'Phường Rạch Giá, tỉnh An Giang',
      currentResidence: 'Phường Tân Mỹ, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Tân Mỹ, TP. Hồ Chí Minh',
    },
    situation:
      'Nghe lời quảng cáo "trắng bật tông sau 5 ngày", bạn Quyên mua 2 hũ kem trộn tự chiết bán tại một cơ sở gần khu trọ. Bôi được 1 tuần da mặt mỏng đỏ, nổi đầy mụn mủ và giãn mao mạch (bác sĩ nghi kem trộn chứa corticoid nồng độ cao), trên hũ kem hoàn toàn không có thành phần hay số phiếu công bố sản phẩm mỹ phẩm. Cơ quan chuyên ngành nào kiểm tra và xử lý cơ sở sản xuất, buôn bán mỹ phẩm không công bố chất lượng này?',
    primaryAgencies: ['BYT'],
    acceptableAlternate: ['BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Hồ Chí Minh (Phòng Nghiệp vụ Dược — quản lý mỹ phẩm) / Cục Quản lý Dược (Bộ Y tế)',
      escalationPath: [
        'Khám chuyên khoa Da liễu để điều trị phục hồi da nhiễm corticoid và lấy hồ sơ bệnh án',
        'Gửi đơn phản ánh cơ sở pha chế/bán mỹ phẩm không có Phiếu công bố sản phẩm mỹ phẩm tới Sở Y tế nơi cơ sở hoạt động',
        'Sở Y tế phối hợp kiểm tra cơ sở, lấy mẫu kiểm nghiệm chất cấm (corticoid, thủy ngân) và thu hồi, tiêu hủy sản phẩm',
      ],
      documents: [
        'Hũ kem trộn còn nguyên chất kem bên trong làm mẫu kiểm nghiệm',
        'Địa chỉ cơ sở tự pha chế/bán lẻ và bằng chứng mua bán',
        'Giấy khám chẩn đoán viêm da tiếp xúc / nhiễm corticoid từ bác sĩ',
      ],
      explanation:
        'Tại Việt Nam, quản lý chất lượng mỹ phẩm, cấp Số tiếp nhận Phiếu công bố sản phẩm mỹ phẩm và xử lý mỹ phẩm chứa chất cấm (như corticoid, thủy ngân) thuộc chức năng chuyên ngành của Bộ Y tế (Cục Quản lý Dược & Sở Y tế).',
    },
    tags: ['kem-tron', 'my-pham', 'corticoid', 'byt'],
  },
  {
    id: 159,
    code: 'HS-159',
    chapter: 6,
    title: 'Dược sĩ muốn xin giấy phép mở nhà thuốc tư nhân đạt chuẩn GPP',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đỗ Thu Thảo',
      age: 30,
      job: 'Dược sĩ đại học',
      avatar: '⚕️',
      hometown: 'Phường Hoa Lư, tỉnh Ninh Bình',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Chị Thảo tốt nghiệp Đại học Dược, đã đi làm đủ thâm niên và có Chứng chỉ hành nghề dược. Nay chị thuê mặt bằng tại Phường Cầu Giấy (Hà Nội) và đã đăng ký Hộ kinh doanh xong, muốn nộp hồ sơ thẩm định Thực hành tốt cơ sở bán lẻ thuốc (GPP) và xin Giấy chứng nhận đủ điều kiện kinh doanh dược để mở nhà thuốc. Chị nộp hồ sơ tại cơ quan nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Hà Nội (qua Trung tâm Phục vụ hành chính công Hà Nội hoặc Cổng DVCQG)',
      escalationPath: [
        'Hoàn thiện cơ sở vật chất nhà thuốc (tủ thuốc, điều hòa, ẩm kế, phần mềm liên thông Dược quốc gia)',
        'Nộp hồ sơ đề nghị cấp Giấy chứng nhận đủ điều kiện kinh doanh dược kèm đánh giá GPP tại Sở Y tế nơi mở nhà thuốc',
        'Đón đoàn thẩm định thực tế của Sở Y tế và nhận giấy phép để khai trương bán thuốc',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy chứng nhận đủ điều kiện kinh doanh dược',
        'Bản sao Chứng chỉ hành nghề dược của dược sĩ phụ trách chuyên môn',
        'Giấy chứng nhận đăng ký Hộ kinh doanh/Doanh nghiệp và tài liệu kỹ thuật tiêu chuẩn GPP',
      ],
      explanation:
        'Kinh doanh dược phẩm (mở nhà thuốc GPP, quầy thuốc) là ngành nghề kinh doanh có điều kiện đặc biệt về sức khỏe, thẩm quyền thẩm định và cấp giấy phép thuộc Sở Y tế cấp tỉnh (ngành Bộ Y tế).',
    },
    tags: ['mo-nha-thuoc', 'gpp', 'duoc-si', 'giay-phep-con', 'byt'],
  },
  {
    id: 160,
    code: 'HS-160',
    chapter: 6,
    title: 'Bác sĩ xin giấy phép hoạt động phòng khám chuyên khoa Răng Hàm Mặt',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Bác sĩ Phạm Minh Hoàng',
      age: 36,
      job: 'Bác sĩ chuyên khoa Răng Hàm Mặt',
      avatar: '🦷',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Bác sĩ Hoàng có giấy phép hành nghề chuyên khoa Răng Hàm Mặt và đủ thời gian thực hành chuyên môn, nay muốn tự mở một phòng khám nha khoa 3 ghế tại Phường Hải Châu, TP. Đà Nẵng. Anh đã thành lập công ty xong, vậy để phòng khám được phép khám chữa răng hợp pháp thì phải xin Giấy phép hoạt động khám bệnh, chữa bệnh ở cơ quan nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Đà Nẵng (nộp trực tuyến qua Cổng DVCQG / Trung tâm Phục vụ hành chính công thành phố)',
      escalationPath: [
        'Đầu tư trang thiết bị nha khoa, phòng vô trùng, hợp đồng thu gom rác thải y tế nguy hại và an toàn bức xạ (nếu có máy chụp X-quang răng)',
        'Nộp hồ sơ đề nghị cấp Giấy phép hoạt động phòng khám chuyên khoa Răng Hàm Mặt tới Sở Y tế TP. Đà Nẵng',
        'Sở Y tế lập đoàn thẩm định thực tế điều kiện nhân lực, danh mục kỹ thuật và cấp giấy phép hoạt động',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy phép hoạt động khám bệnh, chữa bệnh',
        'Giấy phép hành nghề của bác sĩ phụ trách chuyên môn và danh sách nhân sự y tế',
        'Bản kê khai cơ sở vật chất, thiết bị y tế, hợp đồng xử lý chất thải y tế & danh mục kỹ thuật đăng ký',
      ],
      explanation:
        'Sở Y tế tỉnh/thành phố (thuộc hệ thống Bộ Y tế) là cơ quan thẩm định và cấp Giấy phép hoạt động cho các phòng khám tư nhân (nha khoa, đa khoa, chuyên khoa...) trên địa bàn.',
    },
    tags: ['phong-kham', 'rang-ham-mat', 'giay-phep-y-te', 'byt'],
  },
  {
    id: 161,
    code: 'HS-161',
    chapter: 6,
    title: 'Mở nhà hàng cơm niêu cần xin Giấy chứng nhận cơ sở đủ điều kiện ATTP',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Thanh Hải',
      age: 40,
      job: 'Chủ nhà hàng ẩm thực Việt',
      avatar: '🍲',
      hometown: 'Phường Thuận Hóa, TP. Huế',
      currentResidence: 'Phường Thuận Hóa, TP. Huế',
      incidentLocation: 'Phường Thuận Hóa, TP. Huế',
    },
    situation:
      'Anh Hải đầu tư mở nhà hàng cơm niêu sức chứa 120 thực khách tại TP. Huế theo mô hình Công ty TNHH. Để vận hành hợp pháp không bị phạt hàng chục triệu đồng khi kiểm tra vệ sinh, anh phải làm thủ tục xin cấp Giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm cho cơ sở kinh doanh dịch vụ ăn uống tại cơ quan thuộc ngành Bộ nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Chi cục An toàn vệ sinh thực phẩm — Sở Y tế TP. Huế (hoặc đơn vị được UBND tỉnh phân cấp theo quy mô)',
      escalationPath: [
        'Bố trí bếp ăn theo nguyên tắc một chiều, cho toàn bộ đầu bếp và nhân viên khám sức khỏe định kỳ & xác nhận tập huấn kiến thức ATTP',
        'Nộp hồ sơ đề nghị cấp Giấy chứng nhận cơ sở đủ điều kiện ATTP tại Sở Y tế / Chi cục ATVSTP nơi đặt nhà hàng',
        'Tiếp đoàn thẩm định thực tế khu bếp, kho nguyên liệu và nhận Giấy chứng nhận (có hiệu lực 03 năm)',
      ],
      documents: [
        'Đơn đề nghị cấp Giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm',
        'Bản sao Giấy chứng nhận ĐKDN có ngành nghề kinh doanh dịch vụ ăn uống',
        'Bản thuyết minh cơ sở vật chất bếp ăn một chiều, giấy khám sức khỏe & danh sách tập huấn ATTP của chủ cơ sở và nhân viên',
      ],
      explanation:
        'Cơ sở kinh doanh dịch vụ ăn uống (nhà hàng, quán ăn đăng ký doanh nghiệp, bếp ăn tập thể) thuộc diện phải xin Giấy chứng nhận cơ sở đủ điều kiện ATTP do ngành Bộ Y tế (Sở Y tế / Chi cục ATVSTP) quản lý và thẩm định.',
    },
    tags: ['giay-chung-nhan-attp', 'nha-hang', 'dich-vu-an-uong', 'byt'],
  },
  {
    id: 162,
    code: 'HS-162',
    chapter: 6,
    title: 'Bệnh viện báo hết thuốc BHYT, đẩy bệnh nhân tự mua ngoài dù còn quyền lợi',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bác Trần Hữu Phúc',
      age: 66,
      job: 'Cán bộ nghỉ hưu mắc bệnh mạn tính',
      avatar: '🏥',
      hometown: 'Phường Hải Dương, TP. Hải Phòng',
      currentResidence: 'Phường Hồng Bàng, TP. Hải Phòng',
      incidentLocation: 'Phường Hồng Bàng, TP. Hải Phòng',
    },
    situation:
      'Bác Phúc mang thẻ BHYT còn hạn đi khám bệnh hiếm/mạn tính đúng quy định thông tuyến năm 2025 tại một bệnh viện công lập. Tuy nhiên, bệnh viện báo hết thuốc thiết yếu trong danh mục BHYT, bảo bác tự ra hiệu thuốc ngoài mua tốn hơn 2 triệu đồng mà không hề lập giấy xác nhận thiếu thuốc để bác được thanh toán trực tiếp theo quy định mới. Bác muốn phản ánh công tác khám chữa bệnh và bảo đảm cung ứng thuốc BHYT của bệnh viện tới cơ quan quản lý y tế nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Đường dây nóng Bệnh viện -> Sở Y tế TP. Hải Phòng & Đường dây nóng Bộ Y tế (1900.9095)',
      escalationPath: [
        'Yêu cầu lãnh đạo khoa / Phòng Kế hoạch tổng hợp bệnh viện xác nhận tình trạng thiếu thuốc theo đúng Thông tư 22/2024/TT-BYT',
        'Phản ánh tới đường dây nóng Sở Y tế (hoặc Bộ Y tế) về việc bệnh viện chậm đấu thầu/không bảo đảm quyền lợi thuốc BHYT cho người bệnh',
        'Giữ hóa đơn đỏ mua thuốc ngoài danh mục kèm giấy xác nhận của bệnh viện để nộp cơ quan BHXH (thuộc Bộ Tài chính) thanh toán trực tiếp tiền thuốc',
      ],
      documents: [
        'Thẻ BHYT (hoặc VNeID tích hợp thẻ BHYT) và sổ khám bệnh / đơn thuốc bác sĩ kê',
        'Hóa đơn tài chính hợp lệ của nhà thuốc bệnh viện khác/nhà thuốc đạt GPP',
        'Giấy xác nhận của cơ sở khám chữa bệnh về việc hết thuốc tại thời điểm kê đơn',
      ],
      explanation:
        'Lưu ý phân tách rất hay: Chính sách khám chữa bệnh BHYT, danh mục thuốc BHYT, quy chế bệnh viện và chỉ đạo đấu thầu đảm bảo thuốc cho bệnh nhân là trách nhiệm của Bộ Y tế (Sở Y tế); còn việc phát hành thẻ và giám định chi trả tiền từ quỹ BHYT do BHXH Việt Nam (thuộc Bộ Tài chính) thực hiện!',
      lawNote2025:
        'Từ 01/01/2025 (Thông tư 22/2024/TT-BYT & Luật BHYT sửa đổi 2024), người bệnh BHYT được thanh toán trực tiếp nếu bệnh viện hết thuốc thiết yếu, đồng thời được thông tuyến toàn quốc đối với 62 bệnh hiếm, bệnh hiểm nghèo không cần giấy chuyển viện!',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ BHXH (Bộ Tài chính) giải thích nhẹ nhàng: "Dạ khi nào bác có giấy xác nhận hết thuốc và hóa đơn thì mang sang BHXH em thanh toán tiền lại ngay! Còn việc chấn chỉnh bệnh viện không chịu cấp giấy xác nhận và để thiếu thuốc điều trị thì bác phản ánh lên Sở Y tế / Bộ Y tế nhé!"',
        effectType: 'paper-fly',
        badgeTitle: 'Phân Biệt Bệnh Viện Với Quỹ BHYT',
        punchlineTip: 'Quyền lợi khám chữa bệnh & cung ứng thuốc tại viện → Bộ Y tế; Cấp thẻ & chi trả quỹ BHYT → BHXH (BTC).',
      },
      BNV: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Nội vụ lắc đầu: "Bác nghỉ hưu rồi nên đâu còn tranh chấp hợp đồng lao động với công ty nữa đâu! Chuyện khám chữa bệnh BHYT tại bệnh viện là của Sở Y tế / Bộ Y tế bác ạ!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Đi Khám BHYT Ở Sở Nội Vụ',
        punchlineTip: 'Khám chữa bệnh BHYT tại cơ sở y tế thuộc ngành Bộ Y tế.',
      },
    },
    tags: ['bhyt', 'thieu-thuoc', 'thong-tuyen-2025', 'luat-2025', 'byt'],
  },
  {
    id: 163,
    code: 'HS-163',
    chapter: 6,
    title: 'Làm trợ cấp hưu trí xã hội cho cụ già 76 tuổi không lương hưu & người khuyết tật',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Mỹ Duyên',
      age: 35,
      job: 'Nhân viên kế toán',
      avatar: '👵',
      hometown: 'Xã Nghĩa Hành, tỉnh Quảng Ngãi',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Xã Nghĩa Hành, tỉnh Quảng Ngãi',
    },
    situation:
      'Bà nội chị Duyên ở quê năm nay 76 tuổi, không có lương hưu hay trợ cấp BHXH hàng tháng (đủ điều kiện hưởng trợ cấp hưu trí xã hội từ 01/07/2025 theo Luật BHXH mới), và cậu ruột chị bị khuyết tật nặng cần làm hồ sơ trợ cấp bảo trợ xã hội. Trước đây mảng bảo trợ xã hội thuộc Bộ LĐ-TB&XH, vậy từ năm 2025 thủ tục này thuộc hệ thống quản lý của Bộ nào và nộp ở đâu?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'UBND Xã Nghĩa Hành, tỉnh Quảng Ngãi (nơi bà nội và cậu thường trú — ngành dọc Sở Y tế / Bộ Y tế)',
      escalationPath: [
        'Nộp tờ khai đề nghị hưởng trợ cấp hưu trí xã hội / bảo trợ xã hội tại Trung tâm Phục vụ hành chính công UBND xã nơi thường trú',
        'UBND xã rà soát điều kiện (hoặc Hội đồng xác định mức độ khuyết tật cấp xã thẩm định đối với người khuyết tật)',
        'Chủ tịch UBND xã ra quyết định chi trả trợ cấp hàng tháng và cấp thẻ BHYT miễn phí theo quy định ngành Bảo trợ xã hội (Bộ Y tế)',
      ],
      documents: [
        'Văn bản đề nghị hưởng trợ cấp hưu trí xã hội / Tờ khai đối tượng bảo trợ xã hội',
        'Căn cước công dân của cụ bà 76 tuổi / Giấy xác nhận mức độ khuyết tật của người khuyết tật',
        'Thông tin tài khoản ngân hàng (hoặc đăng ký nhận tiền mặt qua bưu điện/xã)',
      ],
      explanation:
        'Cập nhật cực kỳ quan trọng năm 2025: Sau khi kết thúc hoạt động Bộ LĐ-TB&XH, toàn bộ mảng Bảo trợ xã hội (trợ cấp người cao tuổi không lương hưu, trợ cấp hưu trí xã hội, người khuyết tật, đối tượng yếu thế) đã CHUYỂN VỀ BỘ Y TẾ (Cục Bảo trợ xã hội & Sở Y tế)! Hồ sơ nộp ngay tại UBND xã nơi thường trú.',
      lawNote2025:
        'Hai đổi mới song song năm 2025: (1) Theo NĐ 42/2025/NĐ-CP, Bảo trợ xã hội chuyển sang Bộ Y tế; (2) Luật BHXH 2024 (hiệu lực 01/07/2025) hạ độ tuổi hưởng trợ cấp hưu trí xã hội cho người không có lương hưu từ 80 tuổi xuống 75 tuổi!',
    },
    customWrongReactions: {
      BNV: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Nội vụ vẫy tay chỉ đường: "Coi chừng nhầm bẫy cải cách 2025 nhé chị Duyên! Bộ LĐ-TB&XH cũ chia 3 ngả: Lao động & Người có công về Nội vụ tụi em, Trường nghề về Giáo dục, còn Bảo trợ xã hội cho cụ già & người khuyết tật đã chuyển sang Bộ Y tế rồi!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Bẫy Chia Tách Bộ LĐ-TB&XH 2025',
        punchlineTip: 'Từ 2025: Bảo trợ xã hội & Trẻ em thuộc Bộ Y tế (nộp tại UBND xã nơi thường trú).',
      },
      BTC: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên BHXH (Bộ Tài chính) cười hiền: "Lương hưu từ quỹ đóng BHXH thì tụi em trả, còn trợ cấp bảo trợ xã hội/hưu trí xã hội từ ngân sách cho cụ già không lương hưu & người khuyết tật nay do ngành Bảo trợ xã hội của Bộ Y tế và UBND xã giải quyết chị nhé!"',
        effectType: 'paper-fly',
        badgeTitle: 'Nhầm Lương Hưu Với Trợ Cấp Xã Hội',
        punchlineTip: 'Trợ cấp bảo trợ xã hội cho cụ già không lương hưu & người khuyết tật thuộc mảng Bộ Y tế.',
      },
    },
    tags: ['bao-tro-xa-hoi', 'nguoi-cao-tuoi', 'nguoi-khuyet-tat', 'chuyen-bo-2025', 'byt'],
  },
  {
    id: 164,
    code: 'HS-164',
    chapter: 6,
    title: 'Phát hiện hàng xóm bạo hành bé gái 7 tuổi — gọi Tổng đài 111 của Bộ nào?',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lưu Minh Phương',
      age: 32,
      job: 'Công nhân may',
      avatar: '📞',
      hometown: 'Xã Yên Thành, tỉnh Nghệ An',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Sống cùng dãy trọ, chị Phương nhiều đêm nghe tiếng khóc thét và thấy bé gái 7 tuổi phòng bên cạnh bầm tím khắp tay chân, bị cha dượng khóa ngoài hành lang bỏ đói. Chị muốn gọi ngay Tổng đài Quốc gia Bảo vệ Trẻ em 111 để can thiệp khẩn cấp bảo vệ cháu bé. Từ năm 2025, Tổng đài 111 và chức năng quản lý nhà nước về Trẻ em trực thuộc Bộ nào?',
    primaryAgencies: ['BYT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'BO_TW',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7 — Cục Bà mẹ và Trẻ em, Bộ Y tế) & Công an/UBND Phường Dĩ An',
      escalationPath: [
        'Gọi ngay 111 (hoặc 113 nếu cháu đang bị hành hung đe dọa tính mạng) cung cấp địa chỉ chính xác',
        'Tổng đài 111 kết nối lập tức với UBND phường, Công an phường và Sở Y tế địa phương xuống giải cứu, đưa cháu đi giám định và chăm sóc y tế',
        'Bố trí nơi tạm lánh an toàn, hỗ trợ tâm lý cho cháu bé và xử lý hình sự người bạo hành',
      ],
      documents: [
        'Địa chỉ chính xác phòng trọ/nhà ở nơi bé đang bị bạo hành',
        'Ảnh/clip/ghi âm làm chứng cứ về dấu vết thương tích hoặc hành vi đánh đập (nếu có)',
        'Thông tin liên hệ của người báo tin (được bảo mật tuyệt đối)',
      ],
      explanation:
        'Từ năm 2025, chức năng bảo vệ trẻ em và Tổng đài Quốc gia 111 đã chuyển từ Bộ LĐ-TB&XH cũ về Cục Bà mẹ và Trẻ em trực thuộc Bộ Y tế! Khi gặp trường hợp khẩn cấp đang bị đánh đập, hãy gọi song song 111 và Công an phường/113.',
      lawNote2025:
        'Theo Nghị định 42/2025/NĐ-CP, Bộ Y tế tiếp nhận toàn bộ mảng Trẻ em, vận hành Tổng đài 111 và mạng lưới bảo vệ trẻ em tại cơ sở.',
    },
    customWrongReactions: {
      BNV: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Nội vụ nhắc vội: "Cứu bé ngay chị ơi, bấm 111 đi! Từ 2025 mảng Trẻ em và Tổng đài 111 đã chuyển từ LĐ-TB&XH sang Bộ Y tế rồi chứ không nằm ở Bộ Nội vụ đâu ạ!"',
        effectType: 'siren-flash',
        badgeTitle: 'Nhầm Tổng Đài 111 Về Nội Vụ',
        punchlineTip: 'Từ 2025, bảo vệ trẻ em & Tổng đài 111 thuộc Bộ Y tế.',
      },
      BGDDT: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Giáo dục sốt ruột: "Bé bị cha dượng bạo hành ở phòng trọ chứ có phải trong trường học đâu chị! Gọi gấp Tổng đài 111 của Bộ Y tế và Công an phường giải cứu bé ngay!"',
        effectType: 'megaphone',
        badgeTitle: 'Báo Sở Giáo Dục Chuyện Phòng Trọ',
        punchlineTip: 'Bảo vệ trẻ em bị bạo hành (Tổng đài 111) → Bộ Y tế (phối hợp Công an).',
      },
    },
    tags: ['tong-dai-111', 'bao-hanh-tre-em', 'tre-em', 'chuyen-bo-2025', 'byt'],
  },
  {
    id: 165,
    code: 'HS-165',
    chapter: 6,
    title: 'Mất bằng tốt nghiệp cấp 3 (THPT), muốn xin cấp bản sao từ sổ gốc',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Bùi Xuân Lâm',
      age: 33,
      job: 'Chuyên viên kỹ thuật điện',
      avatar: '📜',
      hometown: 'Phường Trường Vinh, tỉnh Nghệ An',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Trường Vinh, tỉnh Nghệ An',
    },
    situation:
      'Khi chuyển nhà trọ ở TP.HCM, anh Lâm làm thất lạc bản chính Bằng tốt nghiệp THPT (thi đỗ năm 2010 tại Nghệ An). Sắp tới anh cần nộp hồ sơ thi nâng bậc chuyên môn nhưng nghe nói bằng gốc không bao giờ cấp lại, chỉ được xin cấp "bản sao văn bằng từ sổ gốc" có giá trị pháp lý tương đương bản chính. Anh phải nộp hồ sơ xin cấp bản sao này ở cơ quan thuộc Bộ nào và tại đâu?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Giáo dục và Đào tạo tỉnh Nghệ An (nơi đang quản lý sổ gốc cấp bằng THPT năm 2010 — có thể nộp trực tuyến qua Cổng DVCQG / bưu điện)',
      escalationPath: [
        'Kê khai thông tin khóa thi, hội đồng thi, trường THPT đã học và gửi đơn đề nghị cấp bản sao từ sổ gốc tới Sở GD&ĐT tỉnh nơi cấp bằng',
        'Sở GD&ĐT đối chiếu sổ gốc cấp bằng tốt nghiệp THPT năm 2010',
        'Nhận bản sao bằng tốt nghiệp từ sổ gốc (trực tiếp hoặc chuyển phát bưu điện về TP.HCM, không giới hạn số lượng bản)',
      ],
      documents: [
        'Đơn đề nghị cấp bản sao văn bằng từ sổ gốc (theo mẫu)',
        'Bản sao CCCD / định danh điện tử VNeID',
        'Thông tin khóa thi, trường THPT, số hiệu bằng (nếu còn giữ bản photo cũ càng nhanh tra cứu)',
      ],
      explanation:
        'Văn bằng tốt nghiệp THPT do Sở GD&ĐT cấp và lưu giữ sổ gốc (thuộc hệ thống Bộ GD&ĐT). Lưu ý địa bàn: phải xin tại Sở GD&ĐT TỈNH NƠI CẤP BẰNG (Nghệ An), không thể xin tại nơi đang tạm trú (TP.HCM) — nhưng hiện nay có thể nộp trực tuyến và nhận qua bưu điện rất tiện!',
    },
    customWrongReactions: {
      BTP: {
        npcMood: 'awkward',
        dialogue:
          'Công chức Tư pháp đẩy kính: "Anh Lâm ơi, bản sao công chứng ở xã phải có bản chính đem ra đối chiếu! Còn anh mất bản chính muốn cấp bản sao từ sổ gốc bằng cấp 3 thì phải gửi Sở Giáo dục và Đào tạo nơi cấp bằng nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Đem Tay Không Đi Công Chứng Bằng',
        punchlineTip: 'Mất bằng gốc THPT → Xin cấp bản sao từ sổ gốc tại Sở GD&ĐT nơi cấp bằng (Bộ GD&ĐT).',
      },
      BCA: {
        npcMood: 'laughing',
        dialogue:
          'Cán bộ Công an cười xòa: "Công an phường chỉ xác nhận đơn trình báo mất giấy tờ nếu cần, chứ sổ gốc điểm thi tốt nghiệp cấp 3 nằm ở Sở Giáo dục tỉnh Nghệ An chứ tụi em đâu có giữ!"',
        effectType: 'paper-fly',
        badgeTitle: 'Hỏi Công An Tra Điểm Thi Tốt Nghiệp',
        punchlineTip: 'Sổ gốc bằng tốt nghiệp THPT do Sở GD&ĐT quản lý.',
      },
    },
    tags: ['bang-tot-nghiep-thpt', 'ban-sao-so-goc', 'van-bang', 'bgddt'],
  },
  {
    id: 166,
    code: 'HS-166',
    chapter: 6,
    title: 'Bị ngập lụt làm hỏng bằng tốt nghiệp Đại học, xin bản sao từ sổ gốc',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thúy Trinh',
      age: 31,
      job: 'Kế toán tổng hợp',
      avatar: '🎓',
      hometown: 'Phường Thuận Hóa, TP. Huế',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
      incidentLocation: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Đợt mưa lũ lịch sử làm ướt nhòe và rách hỏng hoàn toàn tấm Bằng Cử nhân Kế toán của chị Trinh (tốt nghiệp một trường Đại học ở TP.HCM cách đây 8 năm). Nay chị ứng tuyển công ty nước ngoài cần nộp bằng hợp pháp. Chị cần xin cấp bản sao bằng Đại học từ sổ gốc trong hệ thống quản lý của Bộ nào và tại đâu?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Đào tạo / Ban Quản lý văn bằng của Trường Đại học nơi chị Trinh tốt nghiệp (hệ thống Bộ Giáo dục và Đào tạo)',
      escalationPath: [
        'Truy cập cổng dịch vụ sinh viên/cựu sinh viên của Trường Đại học cũ hoặc gửi hồ sơ qua bưu điện',
        'Nhà trường tra cứu sổ gốc cấp phát văn bằng đại học lưu tại trường',
        'Cấp bản sao bằng tốt nghiệp đại học từ sổ gốc (và bảng điểm sao y nếu cần) có giá trị sử dụng thay bản chính',
      ],
      documents: [
        'Đơn đề nghị cấp bản sao văn bằng đại học từ sổ gốc',
        'Bản sao CCCD và ảnh chụp bằng cũ bị hỏng / mã số sinh viên, khóa học',
        'Lệ phí cấp bản sao theo quy định của trường',
      ],
      explanation:
        'Giống bằng THPT, bằng Đại học bản chính chỉ cấp 1 lần duy nhất; khi mất/hỏng, cơ sở giáo dục đại học nơi lưu sổ gốc (chịu quản lý quy chế văn bằng của Bộ GD&ĐT) sẽ cấp bản sao từ sổ gốc có giá trị pháp lý dùng thay bản chính trong mọi giao dịch.',
    },
    tags: ['bang-dai-hoc', 'ban-sao-so-goc', 'van-bang', 'bgddt'],
  },
  {
    id: 167,
    code: 'HS-167',
    chapter: 6,
    title: 'Chuyển nhà vào tỉnh khác, rút học bạ & chuyển trường cấp 2 cho con',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Hồ Minh Quân',
      age: 39,
      job: 'Kỹ sư xây dựng chuyển công tác',
      avatar: '🎒',
      hometown: 'Phường Vinh Phú, tỉnh Nghệ An',
      currentResidence: 'Phường An Phú, TP. Hồ Chí Minh',
      incidentLocation: 'Phường An Phú, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Quân chuyển công tác cả gia đình từ Nghệ An vào TP.HCM sinh sống, con trai đang học dở lớp 7. Trước đây chuyển trường cấp THCS giữa 2 tỉnh phải xin giấy giới thiệu của Phòng GD&ĐT cấp huyện, nhưng từ 01/07/2025 đã bỏ cấp huyện và bỏ Phòng GD&ĐT huyện. Anh cần liên hệ cơ quan quản lý cấp nào và thuộc hệ thống ngành Bộ nào để chuyển trường, rút học bạ cho con?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND Phường An Phú, TP.HCM (quản lý trực tiếp trường THCS nơi đến) & Hiệu trưởng trường THCS cũ/mới (ngành dọc Bộ GD&ĐT)',
      escalationPath: [
        'Liên hệ trường THCS nơi đến tại Phường An Phú (và UBND phường nơi quản lý trường) để xin giấy xác nhận đồng ý tiếp nhận học sinh',
        'Nộp đơn xin chuyển trường tại trường THCS cũ ở Nghệ An để rút học bạ (hoặc chuyển học bạ số) và giấy giới thiệu chuyển trường',
        'Nộp trọn bộ hồ sơ học bạ về trường THCS mới tại TP.HCM để xếp lớp',
      ],
      documents: [
        'Đơn xin chuyển trường do cha/mẹ ký',
        'Học bạ (bản chính hoặc học bạ số) và bản sao Giấy khai sinh của học sinh',
        'Giấy xác nhận thông tin cư trú / tạm trú trên VNeID tại nơi ở mới',
      ],
      explanation:
        'Chuyển trường và quản lý học bạ thuộc chuyên môn ngành Bộ GD&ĐT. Khi bỏ cấp huyện từ 01/07/2025, các trường mầm non, tiểu học và THCS chuyển về UBND cấp xã/phường trực tiếp quản lý (còn trường THPT do Sở GD&ĐT quản lý).',
      lawNote2025:
        'Theo mô hình chính quyền 2 cấp từ 01/07/2025 (NĐ 142/2025/NĐ-CP phân định thẩm quyền lĩnh vực giáo dục), UBND cấp xã/phường trực tiếp quản lý giáo dục mầm non, tiểu học và THCS thay cho Phòng GD&ĐT cấp huyện cũ!',
    },
    tags: ['chuyen-truong', 'hoc-ba', 'thcs', 'ubnd-xa', 'luat-2025', 'bgddt'],
  },
  {
    id: 168,
    code: 'HS-168',
    chapter: 6,
    title: 'Khiếu nại trường tiểu học lạm thu quỹ phụ huynh & tiền lắp điều hòa đầu năm',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Hồng Nhung',
      age: 35,
      job: 'Nhân viên kinh doanh',
      avatar: '🧾',
      hometown: 'Phường Kinh Bắc, tỉnh Bắc Ninh',
      currentResidence: 'Phường Hoàng Mai, TP. Hà Nội',
      incidentLocation: 'Phường Hoàng Mai, TP. Hà Nội',
    },
    situation:
      'Buổi họp phụ huynh đầu năm lớp 3, Ban đại diện cha mẹ học sinh thông báo thu "quỹ tự nguyện" nhưng chia đều bắt buộc 2,8 triệu đồng/học sinh để mua tivi, lắp điều hòa mới, sơn lại tường lớp và mua quà lễ Tết, lại nhắn tin nhắc tên từng phụ huynh chưa đóng lên nhóm Zalo lớp. Chị Nhung muốn phản ánh tình trạng lạm thu đầu năm học này tới cơ quan nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND Phường Hoàng Mai (cơ quan quản lý trực tiếp trường tiểu học từ 01/07/2025) & Đường dây nóng Sở GD&ĐT TP. Hà Nội',
      escalationPath: [
        'Chụp lại thông báo thu tiền chia bình quân trên nhóm Zalo, biên lai thu tiền của Ban đại diện',
        'Phản ánh trực tiếp tới Hiệu trưởng nhà trường, UBND phường nơi trường đóng trụ sở và đường dây nóng chống lạm thu của Sở GD&ĐT',
        'Cơ quan quản lý giáo dục kiểm tra đột xuất, yêu cầu chấm dứt khoản thu trái Thông tư 55 và hoàn trả tiền thu sai cho phụ huynh',
      ],
      documents: [
        'Ảnh chụp tin nhắn Zalo thông báo mức thu cào bằng, danh sách thúc ép đóng tiền',
        'Phiếu thu hoặc sao kê chuyển khoản quỹ phụ huynh (nếu đã đóng)',
        'Tên trường, lớp và thời điểm cuộc họp phụ huynh',
      ],
      explanation:
        'Kiểm tra, chấn chỉnh các khoản thu chi đầu năm học và xử lý tình trạng lạm thu quỹ phụ huynh (mua sắm cơ sở vật chất, sửa chữa trường lớp trái quy định) thuộc thẩm quyền quản lý trực tiếp của UBND cấp xã (với mầm non/tiểu học/THCS) và Sở GD&ĐT (ngành Bộ GD&ĐT).',
      lawNote2025:
        'Từ 01/07/2025 bỏ Phòng GD&ĐT cấp huyện: phụ huynh trường mầm non, tiểu học, THCS phản ánh trực tiếp lên UBND xã/phường và Sở GD&ĐT tỉnh/TP.',
    },
    customWrongReactions: {
      BTC: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Tài chính bật cười: "Quỹ lớp mua điều hòa với rèm cửa đâu phải thuế nộp vào ngân sách nhà nước đâu chị Nhung ơi! Vụ lạm thu đầu năm học chị gửi thẳng UBND phường quản lý trường và Sở GD&ĐT xử lý rốt ráo nhé!"',
        effectType: 'megaphone',
        badgeTitle: 'Báo Cục Thuế Xử Lý Quỹ Phụ Huynh',
        punchlineTip: 'Lạm thu quỹ phụ huynh, tiền điều hòa đầu năm → UBND xã/phường & Sở GD&ĐT (Bộ GD&ĐT).',
      },
      TTCP: {
        npcMood: 'awkward',
        dialogue:
          'Thanh tra viên mỉm cười: "Cỡ này chưa cần tới Thanh tra Chính phủ ra tay đâu chị! Chị gửi bằng chứng ngay cho UBND phường và Sở GD&ĐT quản lý nhà trường là họ xuống yêu cầu hoàn tiền cho phụ huynh liền!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Dùng Đao To Xử Quỹ Lớp',
        punchlineTip: 'Lạm thu trường học xử lý trực tiếp theo ngành dọc Bộ GD&ĐT (UBND xã / Sở GD&ĐT).',
      },
    },
    tags: ['lam-thu', 'quy-phu-huynh', 'tieu-hoc', 'luat-2025', 'bgddt'],
  },
  {
    id: 169,
    code: 'HS-169',
    chapter: 6,
    title: 'Tố cáo giáo viên tiểu học ép học sinh học thêm thu tiền trái Thông tư 29',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Phan Quốc Việt',
      age: 37,
      job: 'Nhân viên IT',
      avatar: '📚',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Cẩm Lệ, TP. Đà Nẵng',
      incidentLocation: 'Phường Cẩm Lệ, TP. Đà Nẵng',
    },
    situation:
      'Dù quy định mới năm 2025 nghiêm cấm tổ chức dạy thêm cho học sinh tiểu học (trừ bồi dưỡng nghệ thuật, thể thao, kỹ năng sống), cô giáo chủ nhiệm lớp 4 của con anh Việt vẫn lén mở lớp dạy thêm Toán - Tiếng Việt tại nhà thu 1,2 triệu/tháng; bé nào không đi học thì trên lớp bị cho đề kiểm tra lệch tủ và hay bị phê bình. Anh cần phản ánh vi phạm dạy thêm, học thêm này tới cơ quan nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND Phường Cẩm Lệ (quản lý trực tiếp trường tiểu học từ 01/07/2025) & Sở Giáo dục và Đào tạo TP. Đà Nẵng',
      escalationPath: [
        'Thu thập bằng chứng (tin nhắn rủ học thêm, lịch học, biên lai chuyển khoản học phí) và gửi phản ánh tới Hiệu trưởng',
        'Phản ánh lên UBND phường quản lý trường và đường dây nóng Sở GD&ĐT TP. Đà Nẵng',
        'Cơ quan quản lý giáo dục kiểm tra đột xuất địa điểm dạy thêm chui, xử lý kỷ luật viên chức giáo viên và trách nhiệm Hiệu trưởng',
      ],
      documents: [
        'Ảnh chụp tin nhắn thông báo lịch học thêm, mức thu học phí của giáo viên',
        'Chứng từ chuyển khoản tiền học thêm và địa chỉ nhà nơi tổ chức lớp',
        'Đơn phản ánh ghi rõ tên trường, lớp (có thể yêu cầu bảo mật thông tin phụ huynh)',
      ],
      explanation:
        'Quy định về dạy thêm, học thêm trong và ngoài nhà trường do Bộ GD&ĐT ban hành và quản lý. UBND cấp xã (đối với cấp tiểu học/THCS) và Sở GD&ĐT chịu trách nhiệm kiểm tra, xử lý nghiêm giáo viên vi phạm.',
      lawNote2025:
        'Thông tư 29/2024/TT-BGDĐT (hiệu lực từ 14/02/2025) cấm hoàn toàn dạy thêm đối với học sinh tiểu học (trừ nghệ thuật, thể thao, kỹ năng sống) và cấm giáo viên trường công thu tiền dạy thêm ngoài nhà trường đối với chính học sinh mình đang dạy chính khóa!',
    },
    tags: ['day-them-hoc-them', 'thong-tu-29', 'luat-2025', 'bgddt'],
  },
  {
    id: 170,
    code: 'HS-170',
    chapter: 6,
    title: 'Xử lý vụ bạo lực học đường bị quay clip tung lên mạng ở trường THPT',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Cao Thị Vân',
      age: 42,
      job: 'Nhân viên kế toán',
      avatar: '🏫',
      hometown: 'Phường Phan Thiết, tỉnh Lâm Đồng',
      currentResidence: 'Phường Phan Thiết, tỉnh Lâm Đồng',
      incidentLocation: 'Phường Phan Thiết, tỉnh Lâm Đồng',
    },
    situation:
      'Con trai chị Vân đang học lớp 10 bị một nhóm 4 học sinh lớp 11 chặn đánh hội đồng ngay trong nhà vệ sinh trường THPT rồi quay clip tung lên nhóm chat để chế giễu, khiến cháu hoảng loạn không dám đi học. Chị lên trường làm việc nhưng lãnh đạo trường có ý muốn "đóng cửa bảo nhau", chỉ nhắc nhở nhẹ cho qua chuyện. Chị phải gửi đơn khiếu nại yêu cầu xử lý nghiêm vụ bạo lực học đường này lên cơ quan quản lý trực tiếp trường THPT nào?',
    primaryAgencies: ['BGDDT'],
    acceptableAlternate: ['BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Giáo dục và Đào tạo tỉnh Lâm Đồng (cơ quan quản lý trực tiếp các trường THPT) — phối hợp Công an phường nếu có thương tích/làm nhục',
      escalationPath: [
        'Đưa con đi khám sức khỏe, ghi nhận thương tích và lưu lại toàn bộ clip, tin nhắn đe dọa',
        'Gửi đơn tố cáo hành vi bạo lực học đường và thái độ bao che của trường lên Sở GD&ĐT tỉnh Lâm Đồng',
        'Sở GD&ĐT chỉ đạo xác minh, xử lý kỷ luật học sinh vi phạm, chấn chỉnh ban giám hiệu và phối hợp Công an phường xử lý hành vi đánh người, phát tán clip',
      ],
      documents: [
        'Clip ghi lại vụ việc đánh hội đồng và ảnh chụp các bài đăng bêu rếu trên nhóm chat',
        'Giấy khám thương tích / tư vấn tâm lý của bệnh viện',
        'Biên bản làm việc ban đầu với Ban giám hiệu trường THPT (nếu có)',
      ],
      explanation:
        'Mọi trường THPT (cấp 3) trên địa bàn tỉnh chịu sự quản lý trực tiếp của Sở Giáo dục và Đào tạo (thuộc Bộ GD&ĐT). Khi xảy ra bạo lực học đường mà nhà trường bao che hoặc xử lý không thỏa đáng, Sở GD&ĐT là đầu mối trực tiếp chấn chỉnh; đồng thời phụ huynh có thể trình báo thêm Công an phường nếu hành vi gây thương tích hoặc làm nhục người khác.',
    },
    tags: ['bao-luc-hoc-duong', 'thpt', 'so-gddt', 'bgddt'],
  },
  {
    id: 171,
    code: 'HS-171',
    chapter: 6,
    title: 'Kiểm tra trung tâm ngoại ngữ & tư vấn du học mới mở có giấy phép hay không',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Ngọc Mai',
      age: 44,
      job: 'Phụ huynh học sinh lớp 11',
      avatar: '🌍',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
      incidentLocation: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Chị Mai định đóng gói học IELTS cam kết đầu ra kết hợp dịch vụ tư vấn du học Úc trị giá 65 triệu đồng cho con tại một trung tâm mới khai trương rất hoành tráng. Tuy nhiên, chị thấy nhân viên né tránh không cho xem Quyết định cấp phép hoạt động giáo dục và giấy chứng nhận kinh doanh dịch vụ tư vấn du học. Chị cần tra cứu danh sách cơ sở hợp pháp và phản ánh nghi vấn hoạt động chui ở cơ quan nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cổng thông tin điện tử & Thanh tra/Phòng Quản lý đào tạo — Sở Giáo dục và Đào tạo TP. Hà Nội',
      escalationPath: [
        'Tra cứu danh sách các Trung tâm Ngoại ngữ - Tin học và Tổ chức kinh doanh dịch vụ tư vấn du học đã được cấp phép công khai trên website Sở GD&ĐT Hà Nội',
        'Nếu trung tâm không có tên trong danh sách hoặc hết hạn giấy phép, gửi phản ánh tới Sở GD&ĐT kiểm tra đình chỉ hoạt động chui',
        'Tuyệt đối không chuyển khoản học phí trọn gói khi chưa xác minh xong tính pháp lý của cơ sở',
      ],
      documents: [
        'Tên pháp nhân, địa chỉ hoạt động và mã số thuế của trung tâm ngoại ngữ/tư vấn du học',
        'Hợp đồng mẫu, tờ rơi quảng cáo cam kết đầu ra hoặc gói dịch vụ du học',
        'Biên lai thu tiền (nếu đã lỡ đóng đặt cọc)',
      ],
      explanation:
        'Cả Trung tâm Ngoại ngữ - Tin học lẫn Tổ chức kinh doanh dịch vụ tư vấn du học đều là ngành nghề giáo dục có điều kiện, bắt buộc phải được Sở Giáo dục và Đào tạo cấp Giấy chứng nhận/Quyết định cho phép hoạt động (thuộc hệ thống Bộ GD&ĐT).',
    },
    customWrongReactions: {
      BNG: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Ngoại giao cười trừ: "Du học đúng là ra nước ngoài thật, nhưng cấp phép cho trung tâm tiếng Anh với công ty tư vấn du học trong nước là thẩm quyền của Sở Giáo dục và Đào tạo chị Mai ơi!"',
        effectType: 'paper-fly',
        badgeTitle: 'Nhầm Tư Vấn Du Học Thành Ngoại Giao',
        punchlineTip: 'Trung tâm ngoại ngữ, tin học & tư vấn du học → Sở GD&ĐT (Bộ GD&ĐT).',
      },
      BCT: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công Thương xua tay: "Bán hàng hóa thì tụi em kiểm tra, còn bán khóa học IELTS với gói tư vấn du học có giấy phép giáo dục hay không thì chị phải tra cứu và báo Sở GD&ĐT nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Hỏi QLTT Giấy Phép Trung Tâm IELTS',
        punchlineTip: 'Cấp phép & quản lý trung tâm ngoại ngữ, tin học, tư vấn du học thuộc Bộ GD&ĐT.',
      },
    },
    tags: ['trung-tam-ngoai-ngu', 'tu-van-du-hoc', 'giay-phep-giao-duc', 'bgddt'],
  },
  {
    id: 172,
    code: 'HS-172',
    chapter: 6,
    title: 'Khiếu nại trường Cao đẳng nghề tự ý tăng phí thực hành & giam bằng tốt nghiệp',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Võ Trung Tín',
      age: 21,
      job: 'Sinh viên vừa tốt nghiệp Cao đẳng nghề ô tô',
      avatar: '🔧',
      hometown: 'Xã Long Thành, tỉnh Đồng Nai',
      currentResidence: 'Phường Trấn Biên, tỉnh Đồng Nai',
      incidentLocation: 'Phường Trấn Biên, tỉnh Đồng Nai',
    },
    situation:
      'Bạn Tín học xong 2,5 năm hệ Cao đẳng nghề Công nghệ ô tô tại một trường cao đẳng nghề tư thục ở Đồng Nai. Đến ngày nhận bằng, nhà trường đột ngột thu thêm 8 triệu đồng "phí khấu hao xưởng thực hành" không có trong thông báo tuyển sinh ban đầu, ai không đóng bị giữ bằng tốt nghiệp. Trước đây Giáo dục nghề nghiệp thuộc Bộ LĐ-TB&XH, vậy từ năm 2025 bạn Tín phải gửi đơn khiếu nại trường Cao đẳng nghề tới hệ thống của Bộ nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Giáo dục và Đào tạo tỉnh Đồng Nai & Cục Giáo dục nghề nghiệp và Giáo dục thường xuyên (Bộ GD&ĐT)',
      escalationPath: [
        'Gửi đơn đề nghị bằng văn bản tới Hiệu trưởng trường Cao đẳng nghề yêu cầu giải trình căn cứ pháp lý của khoản thu 8 triệu',
        'Nếu nhà trường vẫn cố tình thu sai và giữ bằng, nộp đơn khiếu nại tới Sở GD&ĐT tỉnh Đồng Nai (hoặc Bộ GD&ĐT)',
        'Cơ quan quản lý giáo dục thanh tra hoạt động đào tạo, thu chi của trường nghề và buộc cấp trả bằng tốt nghiệp đúng quy định',
      ],
      documents: [
        'Thông báo tuyển sinh, cam kết học phí toàn khóa lúc nhập học',
        'Biên lai các kỳ học phí đã đóng đầy đủ và quyết định công nhận tốt nghiệp',
        'Thông báo thu thêm 8 triệu phí xưởng thực hành của nhà trường',
      ],
      explanation:
        'Cập nhật cải cách bộ máy năm 2025: Toàn bộ mảng Giáo dục nghề nghiệp (Trường Cao đẳng nghề, Trung cấp nghề, Trung tâm GDNN) đã chính thức CHUYỂN TỪ Bộ LĐ-TB&XH cũ SANG Bộ Giáo dục và Đào tạo! Ở tỉnh, Sở GD&ĐT tiếp nhận quản lý hệ thống trường nghề này.',
      lawNote2025:
        'Theo Nghị định 37/2025/NĐ-CP (hiệu lực từ 01/03/2025), Bộ GD&ĐT tiếp nhận chức năng quản lý nhà nước về giáo dục nghề nghiệp và lập Cục Giáo dục nghề nghiệp và Giáo dục thường xuyên.',
    },
    customWrongReactions: {
      BNV: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Nội vụ cười trừ: "Hồi xưa trường nghề nằm chung với Lao động ở Bộ LĐ-TB&XH nên nhiều bạn vẫn chạy sang Nội vụ lắm! Nhưng từ 2025 toàn bộ trường Cao đẳng nghề, Trung cấp nghề đã chuyển về một mối ở Bộ Giáo dục và Đào tạo (Sở GD&ĐT) rồi Tín ơi!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Bẫy Trường Nghề Sau Cải Cách 2025',
        punchlineTip: 'Từ 2025, Giáo dục nghề nghiệp (Cao đẳng nghề/Trung cấp nghề) đã chuyển sang Bộ GD&ĐT!',
      },
      BTC: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Tài chính đẩy kính: "Học phí và chuyện giam bằng tốt nghiệp ở trường Cao đẳng nghề thuộc quản lý chuyên ngành của Sở GD&ĐT / Bộ GD&ĐT, bên Tài chính không xử lý quy chế đào tạo trường nghề bạn nhé!"',
        effectType: 'paper-fly',
        badgeTitle: 'Đi Đòi Bằng Nghề Ở Sở Tài Chính',
        punchlineTip: 'Trường Cao đẳng nghề & Trung cấp nghề do Bộ GD&ĐT (Sở GD&ĐT) quản lý từ 2025.',
      },
    },
    tags: ['cao-dang-nghe', 'gdnn', 'chuyen-bo-2025', 'luat-2025', 'bgddt'],
  },
  {
    id: 173,
    code: 'HS-173',
    chapter: 6,
    title: 'Xác minh trường Trung cấp nghề & chứng chỉ nghề sửa chữa điện lạnh hợp pháp',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trương Văn Hòa',
      age: 34,
      job: 'Thợ kỹ thuật điện lạnh',
      avatar: '❄️',
      hometown: 'Phường Phủ Lý, tỉnh Ninh Bình',
      currentResidence: 'Phường Phủ Lý, tỉnh Ninh Bình',
      incidentLocation: 'Phường Phủ Lý, tỉnh Ninh Bình',
    },
    situation:
      'Anh Hòa muốn cho em trai học hệ Trung cấp nghề sửa chữa điện lạnh công nghiệp để có bằng chính quy phục vụ hồ sơ sang Nhật làm kỹ thuật viên. Thấy có nhiều cơ sở quảng cáo "cấp bằng trung cấp nghề siêu tốc 3 tháng", anh muốn kiểm tra trường nào được cấp Giấy chứng nhận đăng ký hoạt động giáo dục nghề nghiệp hợp pháp trong năm 2025 thì liên hệ cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Giáo dục và Đào tạo tỉnh Ninh Bình (hoặc cổng tra cứu Cục Giáo dục nghề nghiệp và Giáo dục thường xuyên — Bộ GD&ĐT)',
      escalationPath: [
        'Tra cứu danh sách trường Trung cấp nghề, Trung tâm GDNN được cấp phép đào tạo nghề điện lạnh tại Sở GD&ĐT tỉnh',
        'Kiểm tra mã ngành nghề đào tạo và thời gian đào tạo chuẩn (không tin quảng cáo cấp bằng trung cấp siêu tốc 3 tháng trái luật)',
        'Nếu phát hiện cơ sở mua bán chứng chỉ nghề giả hoặc đào tạo chui, báo Sở GD&ĐT và Công an xử lý',
      ],
      documents: [
        'Tên cơ sở đào tạo nghề và mã ngành nghề dự kiến đăng ký',
        'Bằng tốt nghiệp THCS/THPT và CCCD của người học để nộp hồ sơ tuyển sinh chính quy',
      ],
      explanation:
        'Việc cấp Giấy chứng nhận đăng ký hoạt động giáo dục nghề nghiệp, quản lý chỉ tiêu tuyển sinh và phôi bằng Trung cấp nghề, chứng chỉ sơ cấp nghề từ năm 2025 thuộc trọn vẹn hệ thống Bộ GD&ĐT (Sở GD&ĐT tại địa phương).',
      lawNote2025:
        'Chuyển giao Giáo dục nghề nghiệp về Bộ GD&ĐT theo NĐ 37/2025/NĐ-CP giúp thống nhất quản lý toàn bộ hệ thống giáo dục phổ thông, đại học và trường nghề về chung một đầu mối.',
    },
    tags: ['trung-cap-nghe', 'chung-chi-nghe', 'gdnn', 'chuyen-bo-2025', 'bgddt'],
  },
  {
    id: 174,
    code: 'HS-174',
    chapter: 6,
    title: 'Du học sinh về nước xin công nhận văn bằng Thạc sĩ nước ngoài',
    difficulty: 'tricky',
    isLocationSensitive: false,
    persona: {
      name: 'Anh Đặng Quang Huy',
      age: 28,
      job: 'Cựu du học sinh Thạc sĩ tại Anh',
      avatar: '🇬🇧',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Tây Hồ, TP. Hà Nội',
    },
    situation:
      'Anh Huy vừa hoàn thành chương trình Thạc sĩ Tài chính của một trường đại học tại Vương quốc Anh (học theo diện liên kết 1 kỳ tại Việt Nam và 1 kỳ sang Anh). Nay anh nộp hồ sơ dự tuyển viên chức giảng dạy đại học công lập, hội đồng tuyển dụng yêu cầu có "Giấy công nhận văn bằng do cơ sở giáo dục nước ngoài cấp để sử dụng tại Việt Nam". Anh phải nộp hồ sơ xin công nhận văn bằng này tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BGDDT'],
    routing: {
      level: 'BO_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Trung tâm Công nhận văn bằng — Cục Quản lý chất lượng, Bộ Giáo dục và Đào tạo (nộp trực tuyến qua Cổng DVC Bộ GD&ĐT)',
      escalationPath: [
        'Tạo hồ sơ trực tuyến trên Cổng dịch vụ công trực tuyến của Trung tâm Công nhận văn bằng (Cục Quản lý chất lượng — Bộ GD&ĐT)',
        'Nộp bản scan văn bằng, bảng điểm, hộ chiếu có dấu xuất nhập cảnh (hoặc giấy tờ xác minh học trực tuyến hợp lệ) để kiểm định chất lượng trường cấp bằng',
        'Nhận Giấy công nhận văn bằng nước ngoài trong thời hạn khoảng 20 ngày làm việc (dùng hợp pháp trên toàn quốc)',
      ],
      documents: [
        'Bản sao văn bằng Thạc sĩ và bảng điểm kèm bản dịch công chứng tiếng Việt',
        'Minh chứng thời gian học tập tại nước ngoài (Hộ chiếu, visa, dấu xuất nhập cảnh hoặc xác nhận liên kết đào tạo)',
        'Bản sao văn bằng Đại học đã có trước khi học Thạc sĩ',
      ],
      explanation:
        'Công nhận văn bằng tốt nghiệp Đại học, Thạc sĩ, Tiến sĩ do cơ sở giáo dục nước ngoài cấp là thủ tục chuyên môn của Trung tâm Công nhận văn bằng thuộc Cục Quản lý chất lượng — Bộ GD&ĐT (chứ không phải hợp pháp hóa lãnh sự của Bộ Ngoại giao hay công chứng dịch thuật của Tư pháp!).',
    },
    customWrongReactions: {
      BNG: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Cục Lãnh sự chỉnh kính: "Cục Lãnh sự bên em chỉ xác nhận con dấu chữ ký nước ngoài là thật thôi anh Huy ơi! Còn công nhận tấm bằng Thạc sĩ đó đạt chuẩn học thuật tại Việt Nam thì phải nộp Trung tâm Công nhận văn bằng — Bộ GD&ĐT nhé!"',
        effectType: 'stamp-reject',
        badgeTitle: 'Nhầm Công Nhận Bằng Với Hợp Pháp Hóa',
        punchlineTip: 'Công nhận văn bằng tốt nghiệp nước ngoài → Cục Quản lý chất lượng (Bộ GD&ĐT).',
      },
      BTP: {
        npcMood: 'confused',
        dialogue:
          'Công chứng viên lắc đầu: "Bên em chỉ dịch thuật công chứng tấm bằng từ tiếng Anh sang tiếng Việt thôi, chứ quyền thẩm định trường bên Anh để cấp Giấy công nhận văn bằng là của Bộ Giáo dục và Đào tạo ạ!"',
        effectType: 'paper-fly',
        badgeTitle: 'Nhờ Phòng Công Chứng Duyệt Bằng Thạc Sĩ',
        punchlineTip: 'Dịch công chứng là bước chuẩn bị giấy tờ; cơ quan công nhận văn bằng là Bộ GD&ĐT.',
      },
    },
    tags: ['cong-nhan-van-bang', 'du-hoc', 'cuc-quan-ly-chat-luong', 'bgddt'],
  },
  {
    id: 175,
    code: 'HS-175',
    chapter: 6,
    title: 'Phòng khám tư vừa vẽ bệnh vừa khóa cửa đe dọa bệnh nhân chuyển 25 triệu',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lâm Minh Khang',
      age: 26,
      job: 'Kỹ sư phần mềm',
      avatar: '🚨',
      hometown: 'Phường Mỹ Tho, tỉnh Đồng Tháp',
      currentResidence: 'Phường Tân Bình, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Chợ Quán, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Khang đi khám nam khoa tại một phòng khám tư nhân có yếu tố bác sĩ nước ngoài. Khi đang nằm trên bàn tiểu phẫu trong tình trạng gây tê nửa chừng, nhân viên phòng khám chốt cửa phòng, dọa nếu không gọi người nhà chuyển khoản ngay 25 triệu đồng gói "phẫu thuật đặc biệt" thì sẽ dừng mổ không khâu vết thương. Hoảng sợ, anh phải chuyển tiền xong mới được ra ngoài. Anh cần trình báo ngay tới 2 cơ quan thuộc 2 Bộ nào?',
    primaryAgencies: ['BYT', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an Phường Chợ Quán / Công an TP.HCM (xử lý cưỡng đoạt tài sản) & Sở Y tế TP.HCM (đình chỉ phòng khám sai phạm)',
      escalationPath: [
        'Gọi ngay đường dây nóng Sở Y tế TP.HCM và trình báo lập tức tại Công an phường nơi đặt phòng khám',
        'Cơ quan Công an vào cuộc trích xuất camera, lấy lời khai điều tra dấu hiệu tội cưỡng đoạt tài sản / bắt giữ người trái pháp luật',
        'Sở Y tế kiểm tra đột xuất giấy phép hành nghề, hồ sơ bệnh án, tước chứng chỉ hành nghề bác sĩ và rút giấy phép hoạt động phòng khám',
      ],
      documents: [
        'Sao kê lệnh chuyển khoản 25 triệu đồng ghi rõ thời điểm và tài khoản nhận tiền của phòng khám',
        'Sổ khám bệnh, biên lai thu tiền, tin nhắn/ghi âm cuộc trao đổi (nếu có)',
        'Giấy khám thương/kiểm tra lại vết thương tại bệnh viện công lập ngay sau đó',
      ],
      explanation:
        'Khi phòng khám tư không chỉ "vẽ bệnh" sai chuyên môn mà còn khóa cửa, uy hiếp tinh thần ngay trên bàn mổ để ép bệnh nhân chuyển tiền, vụ việc vượt ngưỡng hành chính y tế sang hình sự: cần đồng thời Sở Y tế (Bộ Y tế) rút giấy phép y khoa và Công an (Bộ Công an) xử lý hình sự hành vi cưỡng đoạt tài sản!',
    },
    customWrongReactions: {
      TAND: {
        npcMood: 'shocked',
        dialogue:
          'Thư ký Tòa án tròn mắt: "Đang nằm trên bàn mổ bị khóa cửa ép chuyển 25 triệu là có dấu hiệu cưỡng đoạt tài sản hình sự và vi phạm y tế nghiêm trọng rồi anh ơi! Báo ngay Công an và Sở Y tế ập vào kiểm tra chứ sao đi nộp đơn kiện dân sự!"',
        effectType: 'siren-flash',
        badgeTitle: 'Bị Ép Trên Bàn Mổ Mà Đi Kiện Dân Sự',
        punchlineTip: 'Phòng khám vừa vẽ bệnh vừa khóa cửa đe dọa moi tiền → Bộ Y tế + Bộ Công an!',
      },
    },
    tags: ['lien-nganh', 'phong-kham-tu', 'cuong-doat-tai-san', 'byt', 'bca'],
  },
  {
    id: 176,
    code: 'HS-176',
    chapter: 6,
    title: 'Bếp ăn bán trú trường tiểu học gây ngộ độc hàng loạt cho 60 học sinh',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đặng Thu Hà',
      age: 36,
      job: 'Đại diện phụ huynh học sinh lớp 2',
      avatar: '🚑',
      hometown: 'Phường Nha Trang, tỉnh Khánh Hòa',
      currentResidence: 'Phường Nha Trang, tỉnh Khánh Hòa',
      incidentLocation: 'Phường Nha Trang, tỉnh Khánh Hòa',
    },
    situation:
      'Sau bữa trưa cơm gà xé bán trú tại một trường tiểu học, hơn 60 học sinh đồng loạt đau bụng, nôn ói, sốt cao phải đưa đi cấp cứu khắp các bệnh viện trong thành phố. Tập thể phụ huynh yêu cầu cơ quan nhà nước vừa điều tra mẫu thức ăn/nguồn cung cấp gà bẩn, vừa thanh tra công tác tổ chức bán trú và kỷ luật trách nhiệm ban giám hiệu nhà trường. Hai ngành Bộ nào phải cùng vào cuộc xử lý?',
    primaryAgencies: ['BYT', 'BGDDT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế / Chi cục ATVSTP tỉnh Khánh Hòa (điều tra ngộ độc) & Sở GD&ĐT + UBND Phường Nha Trang (quản lý trường tiểu học)',
      escalationPath: [
        'Sở Y tế chỉ đạo các bệnh viện dồn lực cấp cứu học sinh, đồng thời Chi cục ATVSTP niêm phong bếp ăn, lấy mẫu lưu thực phẩm xét nghiệm vi khuẩn (Salmonella, tụ cầu...)',
        'UBND phường (quản lý trực tiếp trường tiểu học từ 01/07/2025) và Sở GD&ĐT tạm đình chỉ hoạt động bếp ăn bán trú, kiểm tra quy trình đấu thầu/giám sát bữa ăn của nhà trường',
        'Công khai kết luận nguyên nhân ngộ độc, xử phạt đơn vị cung cấp thực phẩm và xem xét kỷ luật Hiệu trưởng',
      ],
      documents: [
        'Danh sách học sinh nhập viện và chẩn đoán y khoa của bệnh viện',
        'Mẫu lưu thực phẩm 24 giờ, thực đơn bữa trưa và hợp đồng cung cấp suất ăn/nguyên liệu của trường',
        'Đơn kiến nghị của tập thể phụ huynh yêu cầu làm rõ trách nhiệm quản lý bán trú',
      ],
      explanation:
        'Ngộ độc tại bếp ăn bán trú trường học luôn là ca phối hợp kinh điển giữa 2 Bộ: Bộ Y tế (Sở Y tế / Chi cục ATVSTP) lo cấp cứu, xét nghiệm tìm độc tố thực phẩm và xử phạt ATTP; còn Bộ Giáo dục và Đào tạo (Sở GD&ĐT & UBND cấp xã quản lý trường tiểu học) chịu trách nhiệm quản lý hoạt động bán trú, sắp xếp việc học an toàn và xử lý trách nhiệm Ban giám hiệu.',
      lawNote2025:
        'Từ 01/07/2025, UBND cấp xã trực tiếp quản lý trường tiểu học, phối hợp nhanh với Sở GD&ĐT và Sở Y tế khi xảy ra sự cố bán trú học đường.',
    },
    tags: ['lien-nganh', 'ngo-doc-truong-hoc', 'ban-tru', 'attp', 'byt', 'bgddt'],
  },
  {
    id: 177,
    code: 'HS-177',
    chapter: 6,
    title: 'Mở trường mầm non tư thục 80 bé: cấp phép giáo dục & nghiệm thu PCCC',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Cô Trần Thị Thanh',
      age: 38,
      job: 'Cử nhân sư phạm mầm non khởi nghiệp',
      avatar: '🧸',
      hometown: 'Phường Thanh Xuân, TP. Hà Nội',
      currentResidence: 'Phường Thanh Xuân, TP. Hà Nội',
      incidentLocation: 'Phường Thanh Xuân, TP. Hà Nội',
    },
    situation:
      'Cô Thanh thuê tòa nhà 3 tầng độc lập có sân chơi để thành lập trường mầm non tư thục quy mô 80 trẻ tại Phường Thanh Xuân, TP. Hà Nội. Để được tuyển sinh hợp pháp và đảm bảo an toàn tuyệt đối cho các bé, cô bắt buộc phải hoàn tất 2 thủ tục trọng yếu: (1) xin Quyết định thành lập & cho phép hoạt động giáo dục mầm non, và (2) thẩm định thiết kế, nghiệm thu hệ thống PCCC nhà trẻ/mầm non. Hai thủ tục này thuộc 2 ngành Bộ nào?',
    primaryAgencies: ['BGDDT', 'BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND Phường Thanh Xuân (cấp phép trường/nhóm lớp mầm non từ 01/07/2025 — ngành GD&ĐT) & Cảnh sát PCCC và CNCH (Công an TP. Hà Nội)',
      escalationPath: [
        'Hoàn thiện thiết kế lối thoát nạn, hệ thống báo cháy tự động và nộp hồ sơ thẩm định/nghiệm thu PCCC tại lực lượng Cảnh sát PCCC (Bộ Công an)',
        'Chuẩn bị đề án thành lập trường, đội ngũ giáo viên đạt chuẩn sư phạm mầm non và nộp hồ sơ cho phép hoạt động giáo dục tại UBND phường / ngành GD&ĐT',
        'Đồng thời đăng ký điều kiện vệ sinh an toàn thực phẩm cho bếp ăn bán trú trước ngày đón trẻ',
      ],
      documents: [
        'Tờ trình, Đề án thành lập trường mầm non tư thục và bằng cấp giáo viên/hiệu trưởng',
        'Hồ sơ thẩm định, nghiệm thu an toàn phòng cháy chữa cháy của Cảnh sát PCCC',
        'Hợp đồng thuê tòa nhà dài hạn và sơ đồ bố trí phòng học, phòng y tế, bếp ăn',
      ],
      explanation:
        'Mở cơ sở giáo dục mầm non tư thục quy mô lớn đòi hỏi song song 2 điều kiện tiên quyết: ngành Bộ Giáo dục và Đào tạo (UBND cấp xã/Sở GD&ĐT từ 01/07/2025) cấp phép thành lập và hoạt động giáo dục, còn Bộ Công an (Cảnh sát PCCC) kiểm tra, nghiệm thu nghiêm ngặt điều kiện phòng cháy chữa cháy bảo vệ trẻ nhỏ.',
      lawNote2025:
        'Từ 01/07/2025 bỏ cấp huyện (NĐ 142/2025/NĐ-CP), thẩm quyền cấp phép thành lập và hoạt động giáo dục đối với trường mầm non chuyển từ UBND/Phòng GD&ĐT cấp huyện cũ về UBND cấp xã thực hiện.',
    },
    tags: ['lien-nganh', 'mam-non-tu-thuc', 'pccc', 'ubnd-xa', 'luat-2025', 'bgddt', 'bca'],
  },
  {
    id: 178,
    code: 'HS-178',
    chapter: 6,
    title: 'Bán thuốc giảm cân giả chứa chất cấm Sibutramine trên livestream',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Kim Loan',
      age: 33,
      job: 'Nhân viên kinh doanh bất động sản',
      avatar: '📱',
      hometown: 'Phường Buôn Ma Thuột, tỉnh Đắk Lắk',
      currentResidence: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Tin lời một hotgirl livestream bán "viên uống thảo mộc giảm 5kg trong 1 tuần không cần ăn kiêng", chị Loan đặt mua 3 hộp giá 1,8 triệu đồng. Uống được 3 ngày tim chị đập loạn nhịp, choáng váng ngất xỉu phải vào viện cấp cứu; bác sĩ nghi sản phẩm bị trộn chất cấm Sibutramine gây suy tim, đồng thời vỏ hộp còn làm giả tem của một công ty dược uy tín. Để vừa kiểm nghiệm chất cấm, thu hồi sản phẩm độc hại vừa xử lý kho hàng giả bán online, 2 ngành Bộ nào sẽ phối hợp xử lý?',
    primaryAgencies: ['BYT', 'BCT'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế / Cục An toàn thực phẩm (Bộ Y tế) & Chi cục Quản lý thị trường — Sở Công Thương TP.HCM',
      escalationPath: [
        'Giữ nguyên các hộp viên giảm cân còn lại, hóa đơn giao hàng và video quay phiên livestream bán hàng',
        'Báo Sở Y tế / Cục ATTP (Bộ Y tế) lấy mẫu kiểm nghiệm chất cấm Sibutramine, ra cảnh báo thu hồi khẩn cấp sản phẩm nguy hại sức khỏe',
        'Đồng thời trình báo Chi cục QLTT (Sở Công Thương) kiểm tra kho hàng giả mạo nhãn hiệu, xử phạt kinh doanh hàng giả trên mạng (chuyển Công an nếu cấu thành tội phạm buôn bán hàng giả là thực phẩm/thuốc)',
      ],
      documents: [
        'Các hộp viên giảm cân còn lại nguyên tem nhãn giả và đơn hàng giao nhận',
        'Hồ sơ cấp cứu tim mạch do sử dụng sản phẩm giảm cân',
        'Đường link tài khoản livestream, số điện thoại và địa chỉ kho gửi hàng trên vận đơn',
      ],
      explanation:
        'Viên uống giảm cân (thực phẩm bảo vệ sức khỏe) chứa chất cấm Sibutramine gây nguy hiểm tính mạng thuộc chức năng kiểm nghiệm, cảnh báo và thu hồi của Bộ Y tế; còn hành vi in giả nhãn mác, buôn bán hàng giả qua livestream thương mại điện tử do lực lượng Quản lý thị trường (Sở Công Thương — Bộ Công Thương) kiểm tra xử lý.',
      lawNote2025:
        'Từ NĐ 40/2025/NĐ-CP, Chi cục QLTT trực thuộc Sở Công Thương phối hợp thường xuyên với Sở Y tế (và Sở ATTP tại TP.HCM) triệt phá các kho hàng thực phẩm chức năng giảm cân giả bán qua livestream.',
    },
    tags: ['lien-nganh', 'thuoc-giam-can-gia', 'sibutramine', 'livestream', 'byt', 'bct'],
  },
  {
    id: 179,
    code: 'HS-179',
    chapter: 6,
    title: 'Cơ sở tự phong "trường quốc tế" hoạt động chui ôm 120 triệu học phí bỏ trốn',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lê Quốc Bảo',
      age: 40,
      job: 'Giám đốc kinh doanh',
      avatar: '🏫',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Sơn Trà, TP. Đà Nẵng',
      incidentLocation: 'Phường Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      'Một trung tâm gắn biển "Học viện Tiểu học & Ngoại ngữ Quốc tế" mở rầm rộ ở Đà Nẵng, quảng cáo giáo viên bản ngữ 100% nên hơn 30 phụ huynh trong đó có anh Bảo đóng trọn gói học phí cả năm (mỗi gia đình 120 triệu đồng). Học được đúng 1 tháng thì cơ sở khóa cửa tắt điện thoại, chủ cơ sở bỏ trốn; phụ huynh đi hỏi mới biết trường này hoàn toàn chưa từng được cấp phép giáo dục! Tập thể phụ huynh cần gửi đơn đồng thời tới 2 ngành Bộ nào?',
    primaryAgencies: ['BGDDT', 'BCA'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Cơ quan CSĐT Công an TP. Đà Nẵng (tố giác lừa đảo chiếm đoạt tài sản) & Sở Giáo dục và Đào tạo TP. Đà Nẵng (xử lý cơ sở giáo dục chui & hỗ trợ chuyển trường cho học sinh)',
      escalationPath: [
        'Tập hợp toàn bộ phụ huynh bị hại nộp đơn tố giác tội phạm kèm hợp đồng, sao kê chuyển khoản tới Công an TP. Đà Nẵng để truy tìm chủ cơ sở và phong tỏa tài sản',
        'Báo cáo ngay cho Sở GD&ĐT TP. Đà Nẵng và UBND phường xác nhận cơ sở hoạt động giáo dục không phép',
        'Sở GD&ĐT hỗ trợ hướng dẫn chuyển tiếp học sinh sang các trường hợp pháp trên địa bàn để không gián đoạn năm học của các cháu',
      ],
      documents: [
        'Hợp đồng đào tạo, phiếu thu tiền hoặc sao kê chuyển khoản 120 triệu đồng',
        'Tài liệu quảng cáo, ảnh chụp biển hiệu và thông tin chủ sở hữu trung tâm',
        'Danh sách tập thể các gia đình bị hại cùng ký đơn tố giác',
      ],
      explanation:
        'Đây là vụ việc liên ngành rõ rệt: Bộ Công an điều tra hành vi lừa đảo chiếm đoạt hàng tỷ đồng học phí rồi bỏ trốn; trong khi Bộ Giáo dục và Đào tạo (Sở GD&ĐT) xác minh vi phạm mở cơ sở giáo dục không phép và khẩn trương hỗ trợ bố trí chỗ học chính quy cho hàng chục em nhỏ bị ảnh hưởng.',
    },
    tags: ['lien-nganh', 'truong-chui', 'lua-dao-hoc-phi', 'bgddt', 'bca'],
  },
  {
    id: 180,
    code: 'HS-180',
    chapter: 6,
    title: 'Thẩm mỹ viện chui hút mỡ gây tai biến & nhận hàng tỷ đồng tiền mặt trốn thuế',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Phan Thị Kiều Oanh',
      age: 35,
      job: 'Chủ shop mỹ phẩm',
      avatar: '🏥',
      hometown: 'Phường Biên Hòa, tỉnh Đồng Nai',
      currentResidence: 'Phường Sài Gòn, TP. Hồ Chí Minh',
      incidentLocation: 'Phường Sài Gòn, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Oanh đến một "Viện thẩm mỹ 5 sao" làm dịch vụ hút mỡ bụng giá 65 triệu đồng. Làm xong chị bị tụ dịch nhiễm trùng phải nằm viện điều trị mất cả tháng, mới phát hiện cơ sở này không có giấy phép phẫu thuật thẩm mỹ (hút mỡ bắt buộc phải làm tại bệnh viện!). Chưa hết, chị còn phát hiện cơ sở này ép toàn bộ khách hàng chuyển khoản vào tài khoản cá nhân của nhân viên lễ tân và tuyệt đối không xuất hóa đơn tài chính cho doanh thu hàng chục tỷ đồng mỗi năm. Chị gửi đơn tố giác tới 2 ngành Bộ nào?',
    primaryAgencies: ['BYT', 'BTC'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Y tế TP. Hồ Chí Minh (xử lý phẫu thuật hút mỡ trái phép) & Cơ quan Thuế quản lý địa bàn TP.HCM (truy thu & xử lý trốn thuế — Bộ Tài chính)',
      escalationPath: [
        'Gửi đơn tố cáo kèm hồ sơ bệnh án tai biến sau hút mỡ tới Sở Y tế TP.HCM để thanh tra đột xuất, đình chỉ hoạt động y tế trái phép (chuyển Công an nếu tỷ lệ thương tật đủ yếu tố hình sự)',
        'Đồng thời gửi đơn tố giác hành vi không xuất hóa đơn, che giấu doanh thu qua tài khoản cá nhân tới Cơ quan Thuế (Bộ Tài chính)',
        'Cơ quan Thuế phối hợp ngân hàng rà soát dòng tiền tài khoản cá nhân liên quan để truy thu thuế và xử phạt trốn thuế',
      ],
      documents: [
        'Hồ sơ bệnh án điều trị nhiễm trùng/tai biến sau hút mỡ tại bệnh viện',
        'Sao kê chuyển khoản 65 triệu đồng vào tài khoản cá nhân nhân viên lễ tân & tin nhắn từ chối xuất hóa đơn',
        'Phiếu hẹn, ảnh chụp bảng hiệu, phòng thủ thuật của thẩm mỹ viện',
      ],
      explanation:
        'Phẫu thuật hút mỡ tạo hình chỉ được thực hiện tại bệnh viện có chuyên khoa phẫu thuật thẩm mỹ; việc thẩm mỹ viện làm chui gây tai biến do Sở Y tế (Bộ Y tế) xử lý nghiêm. Song song đó, hành vi thu hàng tỷ đồng qua tài khoản cá nhân không xuất hóa đơn để giấu doanh thu thuộc thẩm quyền thanh tra, truy thu của Cơ quan Thuế (Bộ Tài chính).',
    },
    tags: ['lien-nganh', 'tham-my-vien-chui', 'tron-thue', 'byt', 'btc'],
  },
];
