import type { Scenario } from '../../types/game';

export const CHAPTER_02_SCENARIOS: Scenario[] = [
  {
    id: 31,
    code: 'HS-031',
    chapter: 2,
    title: 'Vợ chồng ở trọ mới sinh con đầu lòng, có phải về quê làm khai sinh?',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lê Minh Tuấn',
      age: 28,
      job: 'Nhân viên giao nhận kho vận',
      avatar: '👶',
      hometown: 'Xã Yên Định, Tỉnh Thanh Hóa',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Vợ anh Tuấn vừa sinh bé trai tại bệnh viện ở TP. Hồ Chí Minh, cả hai vợ chồng đều có hộ khẩu thường trú ở Thanh Hóa nhưng đang đăng ký tạm trú tại phòng trọ phường Dĩ An. Anh Tuấn lo không biết có phải bắt xe về tận Thanh Hóa làm Giấy khai sinh cho con không và nộp cho cơ quan nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Dĩ An (nơi tạm trú của cha hoặc mẹ — chuyên môn ngành Bộ Tư pháp) hoặc nộp trực tuyến qua Cổng DVCQG',
      escalationPath: [
        'Chuẩn bị Giấy chứng sinh của bệnh viện và Giấy đăng ký kết hôn của bố mẹ',
        'Nộp hồ sơ đăng ký khai sinh trực tiếp tại UBND phường Dĩ An hoặc trực tuyến qua dịch vụ công liên thông trên Cổng DVCQG',
        'Công chức Tư pháp — Hộ tịch cấp Giấy khai sinh và mã số định danh cá nhân cho bé ngay tại nơi tạm trú',
      ],
      documents: [
        'Giấy chứng sinh bản chính do bệnh viện cấp',
        'Giấy chứng nhận kết hôn của bố mẹ và CCCD/VNeID người đi đăng ký',
      ],
      explanation:
        'Đăng ký khai sinh là thủ tục hộ tịch thuộc chuyên môn ngành Bộ Tư pháp, thực hiện tại UBND xã/phường nơi cư trú (THƯỜNG TRÚ hoặc TẠM TRÚ đều được!) của người cha hoặc người mẹ. Anh Tuấn hoàn toàn làm được ngay tại phường Dĩ An.',
    },
    tags: ['khai sinh', 'tạm trú', 'hộ tịch'],
  },
  {
    id: 32,
    code: 'HS-032',
    chapter: 2,
    title: 'Chưa đăng ký kết hôn đã sinh bé, muốn ghi tên bố vào giấy khai sinh',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Kim Chi',
      age: 25,
      job: 'Thợ làm móng & nối mi',
      avatar: '💅',
      hometown: 'Phường Mỹ Tho, Tỉnh Đồng Tháp',
      currentResidence: 'Phường Tân Phú, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Chi và bạn trai chung sống với nhau nhưng chưa kịp làm thủ tục đăng ký kết hôn thì đón bé gái chào đời. Nay cả hai muốn làm Giấy khai sinh cho con có đầy đủ họ tên của cả cha lẫn mẹ thì phải đến cơ quan nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Tân Phú hoặc UBND phường Mỹ Tho (nơi cư trú của cha hoặc mẹ — Công chức Tư pháp - Hộ tịch)',
      escalationPath: [
        'Hai bên chuẩn bị giấy xét nghiệm ADN chứng minh quan hệ cha — con (hoặc văn bản cam đoan theo quy định khi đủ điều kiện)',
        'Nộp đồng thời hồ sơ "Đăng ký khai sinh kết hợp đăng ký nhận cha, mẹ, con" tại UBND cấp xã nơi cư trú của cha hoặc mẹ',
        'Cả cha và mẹ cùng có mặt ký vào Sổ hộ tịch để nhận Giấy khai sinh ghi đầy đủ tên cha và mẹ',
      ],
      documents: [
        'Giấy chứng sinh bản chính của bé',
        'Tờ khai đăng ký khai sinh và Tờ khai đăng ký nhận cha, mẹ, con',
        'Chứng cứ chứng minh quan hệ cha — con (kết quả xét nghiệm ADN hợp pháp) và CCCD của cả hai',
      ],
      explanation:
        'Thủ tục đăng ký khai sinh kết hợp nhận cha, mẹ, con thuộc quản lý hộ tịch của Bộ Tư pháp, giải quyết trực tiếp tại UBND xã/phường nơi cư trú (thường trú hoặc tạm trú) của cha hoặc mẹ.',
    },
    tags: ['khai sinh', 'chưa kết hôn', 'nhận cha con', 'hộ tịch'],
  },
  {
    id: 33,
    code: 'HS-033',
    chapter: 2,
    title: 'Bố thường trú ở Huế, mẹ thường trú ở Cần Thơ, khai sinh con ở đâu?',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trương Quang Vinh',
      age: 30,
      job: 'Kỹ thuật viên bảo trì thang máy',
      avatar: '🧑‍🔧',
      hometown: 'Phường Phú Xuân, TP. Huế',
      currentResidence: 'Phường Cái Răng, TP. Cần Thơ',
    },
    situation:
      'Vợ chồng anh Vinh sau khi cưới vẫn giữ nguyên nơi thường trú khác tỉnh nhau: anh ở TP. Huế, vợ ở TP. Cần Thơ. Nay vợ anh sinh bé ở nhà ngoại tại Cần Thơ, bà nội ngoài Huế gọi điện bảo "con mang họ bố nên bắt buộc phải ra Huế làm khai sinh". Điều này có đúng không và cơ quan nào làm thủ tục này?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Cái Răng (nơi cư trú của mẹ) HOẶC UBND phường Phú Xuân (nơi cư trú của bố) — chọn bên nào tiện hơn!',
      escalationPath: [
        'Hai vợ chồng thống nhất chọn UBND cấp xã nơi cư trú của mẹ (Cần Thơ) hoặc của bố (Huế)',
        'Nộp hồ sơ trực tiếp hoặc online trên Cổng DVCQG kèm Giấy chứng sinh và Giấy đăng ký kết hôn',
        'Nhận Giấy khai sinh điện tử và bản gốc có dấu đỏ tại UBND cấp xã đã chọn',
      ],
      documents: [
        'Giấy chứng sinh bản chính',
        'Giấy chứng nhận kết hôn của bố mẹ',
        'CCCD/Thẻ Căn cước của người đi làm khai sinh',
      ],
      explanation:
        'Theo Luật Hộ tịch (chuyên môn Bộ Tư pháp), khi bố mẹ khác nơi cư trú, việc đăng ký khai sinh cho con làm tại UBND xã/phường nơi cư trú của CHA HOẶC MẸ đều hoàn toàn hợp lệ — không hề phụ thuộc con mang họ ai!',
    },
    tags: ['khai sinh', 'khác hộ khẩu', 'hộ tịch'],
  },
  {
    id: 34,
    code: 'HS-034',
    chapter: 2,
    title: 'Đôi bạn trẻ đang tạm trú ở Đà Nẵng, muốn đăng ký kết hôn tại chỗ ở luôn',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Bạn Bùi Minh Đức',
      age: 27,
      job: 'Đầu bếp nhà hàng hải sản',
      avatar: '💍',
      hometown: 'Xã Lệ Thủy, Tỉnh Quảng Trị',
      currentResidence: 'Phường Sơn Trà, TP. Đà Nẵng',
    },
    situation:
      'Đức quê Quảng Trị, vợ sắp cưới quê Đắk Lắk, cả hai cùng đi làm và đã đăng ký tạm trú tại phường Sơn Trà, TP. Đà Nẵng. Muốn tổ chức đăng ký kết hôn ngay tại Đà Nẵng cho tiện rồi cuối tuần mới về quê đãi tiệc, hai bạn phải đến cơ quan nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Sơn Trà, TP. Đà Nẵng (nơi tạm trú của một trong hai bên — Công chức Tư pháp - Hộ tịch)',
      escalationPath: [
        'Mỗi bên chuẩn bị Giấy xác nhận tình trạng hôn nhân (xin tại UBND xã nơi thường trú trước đó, hoặc dữ liệu được tra cứu liên thông)',
        'Nộp hồ sơ đăng ký kết hôn trực tiếp hoặc trực tuyến tại UBND phường Sơn Trà',
        'Cả hai bên nam nữ cùng có mặt ký vào Sổ đăng ký kết hôn và nhận Giấy chứng nhận kết hôn',
      ],
      documents: [
        'Tờ khai đăng ký kết hôn theo mẫu',
        'CCCD/Thẻ Căn cước của cả hai bên nam và nữ',
        'Giấy xác nhận tình trạng hôn nhân (với bên đăng ký tại nơi tạm trú/không phải nơi thường trú)',
      ],
      explanation:
        'Đăng ký kết hôn giữa công dân Việt Nam thuộc lĩnh vực hộ tịch của Bộ Tư pháp, được thực hiện tại UBND xã/phường nơi cư trú (bao gồm cả NƠI TẠM TRÚ hoặc NƠI THƯỜNG TRÚ) của một trong hai bên nam hoặc nữ.',
    },
    tags: ['kết hôn', 'tạm trú', 'hộ tịch'],
  },
  {
    id: 35,
    code: 'HS-035',
    chapter: 2,
    title: 'Xin Giấy xác nhận tình trạng hôn nhân (giấy độc thân) ở nơi tạm trú được không?',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Dương Bảo Ngọc',
      age: 29,
      job: 'Chuyên viên tín dụng ngân hàng',
      avatar: '📄',
      hometown: 'Xã Giao Thủy, Tỉnh Ninh Bình',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Chị Ngọc mua căn hộ trả góp tại Hà Nội, phòng công chứng yêu cầu nộp Giấy xác nhận tình trạng hôn nhân (giấy độc thân) để chứng minh tài sản riêng. Chị đang có đăng ký tạm trú đầy đủ ở phường Cầu Giấy, còn thường trú vẫn ở xã Giao Thủy (Ninh Bình). Chị ra UBND phường Cầu Giấy xin được không, hay BẮT BUỘC phải xin ở đâu?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'THUONG_TRU',
      firstStop: 'Bắt buộc do UBND xã Giao Thủy, Tỉnh Ninh Bình (NƠI THƯỜNG TRÚ) cấp! (Có thể nộp online qua Cổng DVCQG để xã ở quê xử lý rồi nhận kết quả qua bưu điện/bản điện tử)',
      escalationPath: [
        'Truy cập Cổng DVCQG (dichvucong.gov.vn) chọn thủ tục Cấp Giấy xác nhận tình trạng hôn nhân, chọn nơi tiếp nhận là UBND xã Giao Thủy (nơi thường trú)',
        'Kê khai thời gian cư trú từ đủ tuổi kết hôn đến nay và mục đích sử dụng (bổ sung hồ sơ mua bán nhà đất)',
        'UBND xã nơi thường trú xác minh dữ liệu hộ tịch và cấp Giấy xác nhận tình trạng hôn nhân (giá trị 6 tháng)',
      ],
      documents: [
        'Tờ khai cấp Giấy xác nhận tình trạng hôn nhân (trực tuyến hoặc bản giấy)',
        'Thẻ Căn cước / VNeID và giấy tờ chứng minh đã ly hôn (nếu từng kết hôn trước đó)',
      ],
      explanation:
        'Bẫy địa điểm SIÊU KINH ĐIỂN của ngành Tư pháp! Khác với khai sinh hay kết hôn (làm ở nơi tạm trú được), theo Điều 21 Nghị định 123/2015/NĐ-CP: nếu bạn CÓ nơi thường trú thì BẮT BUỘC phải xin Giấy xác nhận tình trạng hôn nhân tại UBND cấp xã nơi THƯỜNG TRÚ (chỉ người không có thường trú mới được xin ở nơi tạm trú)! Mẹo hay: nộp online trên DVCQG về UBND xã quê để đỡ tốn tiền tàu xe.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'laughing',
        dialogue:
          'Chiến sĩ Công an phường cười phá lên: "Ấy chị Ngọc ơi, Công an tụi em nắm thông tin chị ở đâu chứ không chứng nhận chuyện chị còn ế hay đã có chồng đâu! Sang UBND xã nơi THƯỜNG TRÚ (ngành Tư pháp) xin giấy độc thân nhé!"',
        badgeTitle: 'Nhờ Công An Xác Nhận Độc Thân',
        punchlineTip: 'Giấy xác nhận tình trạng hôn nhân do UBND xã nơi THƯỜNG TRÚ (ngành Bộ Tư pháp) cấp!',
        effectType: 'confetti-oops',
      },
      VPCP: {
        npcMood: 'sweat',
        dialogue:
          'Tổng đài viên DVCQG nhắc khéo: "Bạn dùng Cổng DVCQG để gửi hồ sơ online về quê thì đúng, nhưng cơ quan có thẩm quyền xác nhận tình trạng độc thân vẫn là UBND xã nơi thường trú thuộc ngành Bộ Tư pháp bạn nhé!"',
        badgeTitle: 'Xin Cổng DVC Chứng Nhận Còn Ế',
        punchlineTip: 'Thẩm quyền cấp Giấy xác nhận tình trạng hôn nhân thuộc ngành Bộ Tư pháp (UBND xã nơi thường trú).',
        effectType: 'paper-fly',
      },
    },
    tags: ['giấy độc thân', 'tình trạng hôn nhân', 'bẫy địa điểm', 'thường trú'],
  },
  {
    id: 36,
    code: 'HS-036',
    chapter: 2,
    title: 'Ông nội qua đời tại nhà riêng, con cháu đi làm thủ tục đăng ký khai tử',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Trần Văn Đức',
      age: 35,
      job: 'Thợ mộc nội thất',
      avatar: '🕯️',
      hometown: 'Xã Phù Ninh, Tỉnh Phú Thọ',
      currentResidence: 'Xã Phù Ninh, Tỉnh Phú Thọ',
    },
    situation:
      'Ông nội anh Đức tuổi cao sức yếu vừa qua đời bình yên tại nhà riêng. Sau khi lo xong tang lễ, trong vòng 15 ngày gia đình cần đi làm Trích lục khai tử cho ông thì phải nộp hồ sơ tại cơ quan nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND xã Phù Ninh (nơi cư trú cuối cùng của người đã mất — Công chức Tư pháp - Hộ tịch)',
      escalationPath: [
        'Xin văn bản xác nhận của Trạm Y tế / Công an xã hoặc người làm chứng về việc cụ mất tại nhà',
        'Mang giấy báo tử/xác nhận và CCCD người đi khai đến UBND xã Phù Ninh trong vòng 15 ngày kể từ ngày mất',
        'Nhận Trích lục khai tử bản chính (có thể làm luôn dịch vụ công liên thông xóa thường trú)',
      ],
      documents: [
        'Tờ khai đăng ký khai tử theo mẫu',
        'Giấy báo tử (do bệnh viện cấp nếu mất tại viện) hoặc văn bản xác nhận của UBND xã/nhân chứng nếu mất tại nhà',
        'CCCD của người đã mất và của thân nhân đi khai tử',
      ],
      explanation:
        'Đăng ký khai tử thuộc chuyên môn hộ tịch của Bộ Tư pháp, giải quyết tại UBND xã/phường nơi cư trú cuối cùng của người chết (thường trú hoặc tạm trú cuối cùng).',
    },
    tags: ['khai tử', 'hộ tịch'],
  },
  {
    id: 37,
    code: 'HS-037',
    chapter: 2,
    title: 'Con trai 16 tuổi bị bạn trêu vì tên xấu, muốn làm thủ tục đổi tên',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Thu',
      age: 42,
      job: 'Tiểu thương bán trái cây',
      avatar: '🍊',
      hometown: 'Phường Buôn Ma Thuột, Tỉnh Đắk Lắk',
      currentResidence: 'Phường Buôn Ma Thuột, Tỉnh Đắk Lắk',
    },
    situation:
      'Ngày xưa ông nội đặt cho con trai chị Thu cái tên quá nhạy cảm nên lên cấp 3 cháu suốt ngày bị bạn bè trêu chọc, ảnh hưởng tâm lý nặng nề. Cháu đã 16 tuổi và đồng ý đổi sang tên đẹp hơn. Trước 01/07/2025 người từ 14 tuổi phải lên UBND cấp huyện đổi tên — nay mô hình 2 cấp thì mẹ con chị nộp ở đâu?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Buôn Ma Thuột (nơi đã đăng ký khai sinh trước đây hoặc nơi đang cư trú — chuyên môn Bộ Tư pháp)',
      escalationPath: [
        'Cha, mẹ và bản thân cháu (từ đủ 9 tuổi trở lên phải có sự đồng ý của cháu) lập tờ khai thay đổi hộ tịch nêu rõ lý do đổi tên',
        'Nộp hồ sơ tại UBND phường nơi đăng ký khai sinh trước đây hoặc nơi đang cư trú',
        'UBND phường cấp Trích lục thay đổi hộ tịch (sau đó mới mang trích lục đi cập nhật Căn cước và học bạ)',
      ],
      documents: [
        'Tờ khai đăng ký thay đổi, cải chính hộ tịch (có ý kiến đồng ý của cháu 16 tuổi)',
        'Bản chính Giấy khai sinh và CCCD của cha/mẹ và cháu',
      ],
      explanation:
        'Thay đổi họ, chữ đệm, tên thuộc lĩnh vực hộ tịch của Bộ Tư pháp. Từ 01/07/2025 khi xóa bỏ cấp huyện theo mô hình chính quyền 2 cấp, thẩm quyền thay đổi hộ tịch cho người từ đủ 14 tuổi trở lên cũng được phân cấp về UBND xã/phường!',
      lawNote2025:
        'Từ 01/07/2025 (mô hình 2 cấp, NĐ 120/2025/NĐ-CP), các việc hộ tịch trước đây thuộc UBND cấp huyện (như đổi tên cho người từ đủ 14 tuổi) được chuyển về UBND cấp xã thực hiện.',
    },
    customWrongReactions: {
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Cán bộ Công an lắc đầu: "Công an chỉ cập nhật tên mới lên thẻ Căn cước SAU KHI chị có Trích lục đổi tên thôi! Muốn đổi tên gốc phải sang Công chức Tư pháp ở UBND phường trước chị Thu nhé!"',
        badgeTitle: 'Đòi Đổi Tên Thẳng Trên Thẻ Căn Cước',
        punchlineTip: 'Phải đổi tên trên Giấy khai sinh tại UBND xã/phường (Bộ Tư pháp) trước, rồi mới đổi CCCD!',
        effectType: 'stamp-reject',
      },
      BGDDT: {
        npcMood: 'confused',
        dialogue:
          'Chuyên viên Sở Giáo dục đẩy kính: "Nhà trường chỉ sửa tên trong học bạ theo Giấy khai sinh hợp pháp thôi phụ huynh ơi! Chị ra UBND phường (ngành Tư pháp) làm trích lục đổi tên trước đã nhé!"',
        badgeTitle: 'Lên Trường Xin Đổi Tên Khai Sinh',
        punchlineTip: 'Thay đổi họ tên là thủ tục hộ tịch thuộc thẩm quyền ngành Bộ Tư pháp (UBND cấp xã).',
        effectType: 'paper-fly',
      },
    },
    tags: ['đổi tên', 'cải chính hộ tịch', 'cập nhật 2025'],
  },
  {
    id: 38,
    code: 'HS-038',
    chapter: 2,
    title: 'Bố người Kinh, mẹ người Tày: muốn xác định lại dân tộc cho con theo mẹ',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Chị Nông Thị Lệ',
      age: 36,
      job: 'Nhân viên hợp tác xã chè',
      avatar: '🍵',
      hometown: 'Phường Phan Đình Phùng, Tỉnh Thái Nguyên',
      currentResidence: 'Phường Phan Đình Phùng, Tỉnh Thái Nguyên',
    },
    situation:
      'Chồng chị Lệ là người Kinh, chị là người dân tộc Tày. Lúc mới sinh, giấy khai sinh của con trai ghi dân tộc Kinh theo bố; nay con 15 tuổi muốn xác định lại dân tộc thành dân tộc Tày theo mẹ để giữ gìn bản sắc quê ngoại. Thấy có chữ "dân tộc", hàng xóm bảo lên Sở Dân tộc và Tôn giáo — nhưng thực chất thủ tục này thuộc Bộ nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Phan Đình Phùng (nơi đăng ký khai sinh trước đây hoặc nơi cư trú — Công chức Tư pháp - Hộ tịch)',
      escalationPath: [
        'Nộp tờ khai đăng ký xác định lại dân tộc (có chữ ký đồng ý của cả cha, mẹ và con vì con từ đủ 15 đến dưới 18 tuổi)',
        'Nộp tại UBND phường (từ 01/07/2025 giải quyết tập trung tại cấp xã)',
        'UBND phường ghi chú vào Sổ hộ tịch và cấp Trích lục xác định lại dân tộc cho con',
      ],
      documents: [
        'Tờ khai đăng ký thay đổi, cải chính hộ tịch, xác định lại dân tộc',
        'Bản chính Giấy khai sinh của con và CCCD thể hiện dân tộc của cha và mẹ',
      ],
      explanation:
        'Cú bẫy từ khóa siêu hiểm! Thấy chữ "dân tộc" rất nhiều người lao sang Bộ Dân tộc và Tôn giáo, nhưng việc xác định lại dân tộc trên Giấy khai sinh là thủ tục HỘ TỊCH thuộc thẩm quyền ngành Bộ Tư pháp (thực hiện tại UBND cấp xã).',
      lawNote2025:
        'Từ 01/07/2025 bỏ cấp huyện, việc xác định lại dân tộc (cả dưới 14 tuổi và từ đủ 14 tuổi) thực hiện tại UBND xã/phường theo chuyên môn Bộ Tư pháp.',
    },
    customWrongReactions: {
      BDTTG: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Dân tộc & Tôn giáo tủm tỉm: "Ối chị Lệ nghe chữ dân tộc là chạy thẳng sang tụi em hả! Bên em lo chính sách hỗ trợ miền núi, cử tuyển, tôn giáo thôi — còn đổi mục dân tộc trên Giấy khai sinh là thủ tục hộ tịch của UBND phường (Bộ Tư pháp) chị nhé!"',
        badgeTitle: 'Dính Bẫy Từ Khóa "Dân Tộc"',
        punchlineTip: 'Xác định lại dân tộc trên Giấy khai sinh là việc hộ tịch → Bộ Tư pháp (UBND xã/phường)!',
        effectType: 'confetti-oops',
      },
      BCA: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công an vẫy tay: "Bên em chỉ cập nhật dân tộc Tày lên VNeID sau khi có Trích lục hộ tịch thôi chị ơi! Bước gốc vẫn phải làm ở UBND phường ngành Tư pháp trước nhé!"',
        badgeTitle: 'Sửa Dân Tộc Thẳng Trên VNeID',
        punchlineTip: 'Phải làm Trích lục xác định lại dân tộc ở UBND xã/phường (Bộ Tư pháp) trước.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['xác định lại dân tộc', 'bẫy từ khóa', 'hộ tịch', 'cập nhật 2025'],
  },
  {
    id: 39,
    code: 'HS-039',
    chapter: 2,
    title: 'Vợ chồng hiếm muộn muốn làm thủ tục nhận nuôi bé gái ở mái ấm địa phương',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lý Thanh Thảo',
      age: 38,
      job: 'Chủ tiệm bánh ngọt thủ công',
      avatar: '🧁',
      hometown: 'Phường Nha Trang, Tỉnh Khánh Hòa',
      currentResidence: 'Phường Nha Trang, Tỉnh Khánh Hòa',
      incidentLocation: 'Xã Cam Lâm, Tỉnh Khánh Hòa',
    },
    situation:
      'Cưới nhau 10 năm chưa có con, vợ chồng chị Thảo thường xuyên đi thiện nguyện tại một cơ sở bảo trợ xã hội ở xã Cam Lâm và rất có duyên với một bé gái mồ côi 2 tuổi. Để nhận bé làm con nuôi hợp pháp, có Giấy chứng nhận nuôi con nuôi đúng luật, anh chị phải nộp hồ sơ tới đâu?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'UBND xã Cam Lâm (nơi thường trú/nơi đặt cơ sở nuôi dưỡng bé gái — Công chức Tư pháp - Hộ tịch)',
      escalationPath: [
        'Chuẩn bị hồ sơ người nhận nuôi (Phiếu LLTP số 1, giấy khám sức khỏe, xác nhận điều kiện kinh tế/chỗ ở)',
        'Nộp hồ sơ đăng ký nuôi con nuôi trong nước tại UBND xã Cam Lâm (nơi bé gái đang cư trú tại cơ sở nuôi dưỡng)',
        'UBND xã thẩm tra, lấy ý kiến các bên liên quan và tổ chức lễ giao nhận, trao Giấy chứng nhận nuôi con nuôi',
      ],
      documents: [
        'Đơn xin nhận con nuôi theo mẫu của Bộ Tư pháp',
        'Bản sao CCCD, Giấy đăng ký kết hôn, Giấy khám sức khỏe và Phiếu Lý lịch tư pháp số 1',
        'Văn bản xác nhận hoàn cảnh gia đình, chỗ ở, điều kiện kinh tế của UBND phường nơi anh chị ở',
      ],
      explanation:
        'Đăng ký nuôi con nuôi trong nước là nhiệm vụ chuyên môn thuộc Bộ Tư pháp, do UBND xã/phường nơi người được nhận làm con nuôi thường trú (nơi có mái ấm/cơ sở nuôi dưỡng) giải quyết.',
    },
    tags: ['nuôi con nuôi', 'hộ tịch', 'gia đình'],
  },
  {
    id: 40,
    code: 'HS-040',
    chapter: 2,
    title: 'Cụ bà 75 tuổi muốn lập di chúc công chứng chia nhà cho 3 người con',
    difficulty: 'basic',
    persona: {
      name: 'Cụ Nguyễn Thị Mười',
      age: 75,
      job: 'Cụ bà nghỉ hưu',
      avatar: '👵',
      hometown: 'Phường Hoàn Kiếm, TP. Hà Nội',
      currentResidence: 'Phường Hoàn Kiếm, TP. Hà Nội',
    },
    situation:
      'Sợ sau này mình trăm tuổi con cái tranh giành nhau căn nhà mặt ngõ, cụ Mười lúc còn hoàn toàn minh mẫn muốn lập bản di chúc có công chứng đàng hoàng để phân chia rõ ràng cho 3 người con. Hoạt động công chứng di chúc này thuộc quản lý nhà nước của Bộ nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Văn phòng công chứng hoặc Phòng Công chứng bất kỳ (chịu quản lý nhà nước của Sở Tư pháp — Bộ Tư pháp), hoặc chứng thực tại UBND phường',
      escalationPath: [
        'Cụ Mười khám sức khỏe tâm thần/tinh thần minh mẫn tại cơ sở y tế (nên có để tránh tranh chấp sau này)',
        'Mang Sổ đỏ, CCCD đến bất kỳ Phòng Công chứng hoặc Văn phòng công chứng nào (không bị giới hạn địa hạt tỉnh/TP đối với di chúc)',
        'Công chứng viên soạn thảo, đọc lại, cụ Mười ký/điểm chỉ và công chứng viên ký đóng dấu lưu trữ bản gốc',
      ],
      documents: [
        'Thẻ Căn cước của người lập di chúc và thông tin nhân thân 3 người con',
        'Bản gốc Giấy chứng nhận quyền sử dụng đất, quyền sở hữu nhà ở (Sổ đỏ)',
        'Giấy khám sức khỏe xác nhận minh mẫn (khuyến nghị với người cao tuổi)',
      ],
      explanation:
        'Lĩnh vực công chứng, chứng thực (bao gồm lập và lưu giữ di chúc công chứng) thuộc quản lý nhà nước của Bộ Tư pháp (Sở Tư pháp quản lý các tổ chức hành nghề công chứng tại địa phương).',
      lawNote2025:
        'Theo Luật Công chứng 2024 (hiệu lực từ 01/07/2025), việc công chứng di chúc vẫn được thực hiện không phân biệt địa giới hành chính trên toàn quốc.',
    },
    tags: ['công chứng di chúc', 'thừa kế', 'công chứng'],
  },
  {
    id: 41,
    code: 'HS-041',
    chapter: 2,
    title: 'Công chứng viên cẩu thả bỏ sót người đồng sở hữu khi công chứng hợp đồng',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Phạm Hữu Lộc',
      age: 44,
      job: 'Kinh doanh vật tư nông nghiệp',
      avatar: '👨‍🌾',
      hometown: 'Phường Vũng Tàu, TP. Hồ Chí Minh',
      currentResidence: 'Phường Vũng Tàu, TP. Hồ Chí Minh',
    },
    situation:
      'Anh Lộc phát hiện một công chứng viên tại Văn phòng công chứng tư nhân ở Vũng Tàu cố tình bỏ qua khâu kiểm tra mặt trực tiếp và không yêu cầu chữ ký của vợ anh (người đồng sở hữu tài sản chung) khi công chứng hợp đồng chuyển nhượng. Anh muốn gửi đơn khiếu nại, tố cáo hành vi vi phạm nghiệp vụ của công chứng viên này để xử phạt hành chính và xem xét thu hồi thẻ công chứng viên thì gửi tới đâu?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Tư pháp TP. Hồ Chí Minh (nơi Văn phòng công chứng đặt trụ sở — ngành Bộ Tư pháp)',
      escalationPath: [
        'Gửi đơn tố cáo/khiếu nại kèm bản sao hợp đồng công chứng sai phạm tới Sở Tư pháp nơi Văn phòng công chứng hoạt động',
        'Sở Tư pháp kiểm tra hồ sơ lưu trữ công chứng, xử phạt vi phạm hành chính và kiến nghị Bộ Tư pháp miễn nhiệm/thu hồi thẻ công chứng viên nếu vi phạm nghiêm trọng',
        'Lưu ý: nếu muốn tuyên bố hợp đồng công chứng vô hiệu thì nộp thêm đơn khởi kiện dân sự tại TAND khu vực',
      ],
      documents: [
        'Đơn phản ánh/tố cáo hành vi vi phạm nghiệp vụ công chứng',
        'Bản sao văn bản công chứng bị sai sót và giấy tờ chứng minh quyền đồng sở hữu tài sản chung',
      ],
      explanation:
        'Quản lý nhà nước, kiểm tra nghiệp vụ, xử phạt vi phạm hành chính và cấp/thu hồi thẻ hành nghề đối với Công chứng viên và Văn phòng công chứng thuộc thẩm quyền của Bộ Tư pháp (trực tiếp là Sở Tư pháp tỉnh/TP).',
    },
    customWrongReactions: {
      TAND: {
        npcMood: 'awkward',
        dialogue:
          'Thư ký Tòa án giải thích: "Muốn kiện hủy hợp đồng hay đòi bồi thường thì nộp đơn sang Tòa, còn tố cáo kỷ luật, xử phạt và tước thẻ hành nghề của công chứng viên làm ẩu thì bác gửi Sở Tư pháp (Bộ Tư pháp) nhé!"',
        badgeTitle: 'Bắt Tòa Án Tước Thẻ Công Chứng Viên',
        punchlineTip: 'Quản lý nghiệp vụ & xử phạt công chứng viên là Sở Tư pháp (Bộ Tư pháp); tuyên hủy hợp đồng mới ra Tòa án.',
        effectType: 'gavel-bonk',
      },
      BCA: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Công an lắc đầu: "Nếu có dấu hiệu cấu kết làm giả giấy tờ lừa đảo chiếm đoạt tài sản thì báo tụi em điều tra hình sự; còn xử lý sai phạm quy trình hành nghề công chứng là thẩm quyền Sở Tư pháp bác nhé!"',
        badgeTitle: 'Báo Hình Sự Lỗi Nghiệp Vụ Công Chứng',
        punchlineTip: 'Kiểm tra, xử phạt sai phạm nghiệp vụ công chứng viên thuộc Sở Tư pháp (Bộ Tư pháp).',
        effectType: 'stamp-reject',
      },
    },
    tags: ['khiếu nại công chứng viên', 'công chứng', 'Sở Tư pháp'],
  },
  {
    id: 42,
    code: 'HS-042',
    chapter: 2,
    title: 'Thuê luật sư nhận tiền thù lao nhưng vi phạm đạo đức nghề nghiệp, bỏ phiên tòa',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Cao Thị Nga',
      age: 46,
      job: 'Chủ xưởng may gia công nhỏ',
      avatar: '🧵',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Chị Nga ký hợp đồng dịch vụ pháp lý với một Văn phòng luật sư để bảo vệ quyền lợi trong vụ tranh chấp hợp đồng gia công, đã thanh toán đủ thù lao nhưng tới sát ngày xử luật sư tự ý vắng mặt không lý do, cũng không bàn giao lại hồ sơ gốc. Chị muốn khiếu nại xử lý kỷ luật luật sư và tổ chức hành nghề luật sư này tới cơ quan quản lý ngành nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Sở Tư pháp TP. Đà Nẵng (và Đoàn Luật sư TP. Đà Nẵng — chịu quản lý nhà nước của Bộ Tư pháp)',
      escalationPath: [
        'Gửi đơn khiếu nại/tố cáo vi phạm quy tắc đạo đức nghề nghiệp luật sư tới Ban Chủ nhiệm Đoàn Luật sư nơi luật sư là thành viên',
        'Đồng thời gửi đơn tới Sở Tư pháp TP. Đà Nẵng để kiểm tra tổ chức hành nghề luật sư, xử phạt hành chính hoặc kiến nghị Bộ Tư pháp thu hồi Chứng chỉ hành nghề',
        'Trường hợp yêu cầu đòi lại tiền thù lao theo hợp đồng mà hai bên không thỏa thuận được thì khởi kiện dân sự tại TAND khu vực',
      ],
      documents: [
        'Đơn khiếu nại/tố cáo hành vi vi phạm của luật sư',
        'Bản sao Hợp đồng dịch vụ pháp lý và biên lai chuyển tiền/thu tiền',
        'Tin nhắn, giấy triệu tập phiên tòa chứng minh luật sư bỏ bê công việc',
      ],
      explanation:
        'Bộ Tư pháp (và Sở Tư pháp các tỉnh/TP) là cơ quan quản lý nhà nước về hoạt động hành nghề luật sư, cấp và thu hồi chứng chỉ hành nghề luật sư, phối hợp cùng Đoàn Luật sư xử lý kỷ luật luật sư vi phạm đạo đức nghề nghiệp.',
    },
    tags: ['khiếu nại luật sư', 'Sở Tư pháp', 'đạo đức nghề nghiệp'],
  },
  {
    id: 43,
    code: 'HS-043',
    chapter: 2,
    title: 'Cụ ông hộ nghèo bị tranh chấp nhà đất, xin luật sư trợ giúp pháp lý miễn phí',
    difficulty: 'basic',
    persona: {
      name: 'Cụ Bùi Văn Hòa',
      age: 71,
      job: 'Cựu chiến binh thuộc diện hộ nghèo',
      avatar: '🎖️',
      hometown: 'Xã Củ Chi, TP. Hồ Chí Minh',
      currentResidence: 'Xã Củ Chi, TP. Hồ Chí Minh',
    },
    situation:
      'Cụ Hòa thuộc hộ nghèo, lại là người có công với cách mạng, đang bị họ hàng xa kéo đến tranh chấp mảnh vườn hương hỏa. Cụ không có tiền thuê luật sư tư vấn hay bảo vệ khi ra Tòa. Cụ có thể xin trợ giúp pháp lý MIỄN PHÍ của Nhà nước tại cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Trung tâm Trợ giúp pháp lý nhà nước TP. Hồ Chí Minh (trực thuộc Sở Tư pháp — Bộ Tư pháp)',
      escalationPath: [
        'Cụ Hòa hoặc người thân mang sổ hộ nghèo / giấy chứng nhận người có công tới Trung tâm Trợ giúp pháp lý nhà nước (hoặc nhờ UBND xã Củ Chi giới thiệu)',
        'Trung tâm tiếp nhận đơn và cử Trợ giúp viên pháp lý hoặc Luật sư ký hợp đồng bảo vệ MIỄN PHÍ 100%',
        'Trợ giúp viên pháp lý soạn đơn từ, tư vấn và trực tiếp tham gia tranh tụng tại Tòa án bảo vệ quyền lợi cho cụ',
      ],
      documents: [
        'Đơn yêu cầu trợ giúp pháp lý (có mẫu sẵn tại Trung tâm)',
        'Giấy chứng nhận hộ nghèo / giấy tờ người có công với cách mạng và CCCD',
        'Các giấy tờ liên quan đến vụ việc tranh chấp mảnh vườn',
      ],
      explanation:
        'Hoạt động Trợ giúp pháp lý miễn phí cho người nghèo, người có công, trẻ em, người dân tộc thiểu số ở vùng đặc biệt khó khăn do hệ thống Trung tâm Trợ giúp pháp lý nhà nước trực thuộc Sở Tư pháp (Bộ Tư pháp) thực hiện.',
    },
    customWrongReactions: {
      TAND: {
        npcMood: 'awkward',
        dialogue:
          'Thư ký Tòa án ân cần hướng dẫn: "Tòa án là bên đứng giữa cầm cân xét xử nên không làm luật sư miễn phí cho bác được ạ! Bác sang Trung tâm Trợ giúp pháp lý nhà nước thuộc Sở Tư pháp (Bộ Tư pháp) xin cử Trợ giúp viên miễn phí 100% nhé!"',
        badgeTitle: 'Nhờ Thẩm Phán Làm Luật Sư Miễn Phí',
        punchlineTip: 'Trợ giúp pháp lý miễn phí do Trung tâm Trợ giúp pháp lý nhà nước thuộc Sở Tư pháp (Bộ Tư pháp) cung cấp.',
        effectType: 'gavel-bonk',
      },
      BYT: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Bảo trợ xã hội (Bộ Y tế) giải thích: "Chính sách trợ cấp hộ nghèo/người cao tuổi thì đúng bên em, nhưng cử luật sư trợ giúp pháp lý miễn phí để tranh tụng đất đai là của Sở Tư pháp (Bộ Tư pháp) bác Hòa nhé!"',
        badgeTitle: 'Xin Luật Sư Ở Trạm Bảo Trợ Xã Hội',
        punchlineTip: 'Trợ giúp pháp lý miễn phí thuộc quản lý của Bộ Tư pháp.',
        effectType: 'paper-fly',
      },
    },
    tags: ['trợ giúp pháp lý', 'miễn phí', 'hộ nghèo', 'người có công'],
  },
  {
    id: 44,
    code: 'HS-044',
    chapter: 2,
    title: 'Mất bản gốc giấy khai sinh cũ, đang ở tỉnh khác xin cấp bản sao trích lục',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Đỗ Hoàng Yến',
      age: 33,
      job: 'Nhân viên xuất nhập khẩu',
      avatar: '📑',
      hometown: 'Phường Long Xuyên, Tỉnh An Giang',
      currentResidence: 'Phường Thủ Đức, TP. Hồ Chí Minh',
    },
    situation:
      'Chuẩn bị nộp hồ sơ thi cao học mà chị Yến lục tung tủ không thấy bản gốc Giấy khai sinh đâu, chỉ còn bản chụp cũ (dữ liệu khai sinh đã được số hóa lên Cơ sở dữ liệu hộ tịch điện tử). Chị đang ở TP.HCM, có bắt buộc phải về tận An Giang mới xin được Bản sao Trích lục khai sinh không và thủ tục này thuộc ngành Bộ nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Nộp trực tuyến trên Cổng DVCQG hoặc ra BẤT KỲ UBND xã/phường nào trên toàn quốc (như UBND phường Thủ Đức — chuyên môn Bộ Tư pháp)',
      escalationPath: [
        'Đăng nhập Cổng DVCQG chọn thủ tục Cấp bản sao trích lục hộ tịch (không phụ thuộc nơi đã đăng ký trước đây hay nơi cư trú)',
        'Hoặc đến trực tiếp UBND phường Thủ Đức yêu cầu tra cứu trên Cơ sở dữ liệu hộ tịch điện tử toàn quốc',
        'Nhận Bản sao Trích lục khai sinh bản điện tử hoặc bản giấy có giá trị sử dụng trên toàn quốc',
      ],
      documents: [
        'Tờ khai cấp bản sao trích lục hộ tịch (hoặc khai trực tuyến qua VNeID)',
        'CCCD/Thẻ Căn cước và thông tin số, năm đăng ký khai sinh cũ (nếu nhớ)',
      ],
      explanation:
        'Cấp bản sao trích lục hộ tịch (khai sinh, kết hôn, khai tử) từ Cơ sở dữ liệu hộ tịch điện tử thuộc chuyên môn Bộ Tư pháp và được giải quyết KHÔNG phụ thuộc nơi cư trú hay nơi đăng ký ban đầu — bạn xin ở bất kỳ UBND xã/phường nào trên toàn quốc hoặc online đều được!',
    },
    tags: ['trích lục hộ tịch', 'bản sao khai sinh', 'toàn quốc', 'bẫy địa điểm'],
  },
  {
    id: 45,
    code: 'HS-045',
    chapter: 2,
    title: 'Hàng xóm kéo loa kẹo kéo hát karaoke ầm ĩ tới 11h30 đêm không cho ai ngủ',
    difficulty: 'tricky',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Vũ Hoàng Long',
      age: 34,
      job: 'Bác sĩ trực cấp cứu bệnh viện',
      avatar: '😫',
      hometown: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
      currentResidence: 'Phường Bình Thạnh, TP. Hồ Chí Minh',
    },
    situation:
      'Mới đi trực đêm 24 tiếng về muốn chợp mắt mà nhà hàng xóm đối diện bày bàn nhậu ra vỉa hè, kéo loa kẹo kéo mở hết công suất hát "Đắp mộ cuộc tình" ầm ĩ tận 23h30 đêm. Sang nhắc nhở còn bị dọa đánh. Anh Long nên gọi cơ quan nào đến dẹp loa và lập biên bản ngay trong đêm?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Trực ban Công an phường Bình Thạnh (nơi xảy ra) hoặc gọi đường dây nóng 113 (Bộ Công an)',
      escalationPath: [
        'Quay clip ghi lại thời điểm sau 22h và mức độ ồn ào gây mất trật tự khu dân cư',
        'Gọi ngay số trực ban Công an phường Bình Thạnh hoặc Tổng đài 113 để lực lượng đến hiện trường ngay trong đêm',
        'Công an phường yêu cầu dừng ngay loa kéo, lập biên bản xử phạt hành vi gây tiếng động lớn, làm ồn ào huyên náo tại khu dân cư từ 22h hôm trước đến 6h sáng hôm sau (theo NĐ 144/2021/NĐ-CP)',
      ],
      documents: [
        'Video quay tại hiện trường có hiển thị khung giờ sau 22h',
        'Địa chỉ số nhà chính xác của hộ gia đình đang mở loa kéo',
      ],
      explanation:
        'Bẫy dễ nhầm sang Văn hóa hoặc Môi trường! Hành vi hát karaoke loa kéo gây mất yên tĩnh khu dân cư trong khung giờ từ 22h đến 6h sáng hôm sau là vi phạm về AN NINH TRẬT TỰ — gọi ngay Công an xã/phường (Bộ Công an) để xuống xử lý nóng tại chỗ, không cần chờ máy đo decibel môi trường!',
    },
    customWrongReactions: {
      BVHTTDL: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Văn hóa bịt tai cười: "Cơ sở kinh doanh quán karaoke có biển hiệu thì bên em kiểm tra giấy phép, chứ hàng xóm vác loa kẹo kéo ra nhậu gào rú lúc 11h30 đêm là gây rối trật tự công cộng — anh gọi ngay Công an phường (BCA) xuống tắt loa đi nhé!"',
        badgeTitle: 'Báo Sở Văn Hóa Chấm Điểm Giọng Hát',
        punchlineTip: 'Hàng xóm hát loa kéo sau 22h gây mất trật tự khu dân cư → gọi Công an xã/phường (BCA)!',
        effectType: 'megaphone',
      },
      BNNMT: {
        npcMood: 'sweat',
        dialogue:
          'Cán bộ Môi trường gãi đầu: "Nhà máy xả tiếng ồn công nghiệp vượt chuẩn mới cần máy đo môi trường bên em, còn 11h30 đêm hàng xóm hát karaoke nhậu nhẹt thì chờ máy đo tới chắc anh mất ngủ tới sáng! Gọi Công an phường lập biên bản ngay và luôn!"',
        badgeTitle: 'Đợi Đo Decibel Tới Sáng Mai',
        punchlineTip: 'Tiếng ồn sinh hoạt sau 22h trong khu dân cư xử lý nóng theo NĐ 144 bởi Công an xã/phường!',
        effectType: 'whistle-shake',
      },
    },
    tags: ['karaoke đêm', 'tiếng ồn hàng xóm', 'trật tự khu dân cư'],
  },
  {
    id: 46,
    code: 'HS-046',
    chapter: 2,
    title: 'Chồng uống rượu say đánh đập vợ dọa đập phá đồ đạc ngay trong đêm',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Hường',
      age: 33,
      job: 'Công nhân lắp ráp linh kiện',
      avatar: '😢',
      hometown: 'Phường Từ Sơn, Tỉnh Bắc Ninh',
      currentResidence: 'Phường Từ Sơn, Tỉnh Bắc Ninh',
    },
    situation:
      'Chồng chị Hường đi nhậu say khướt về vô cớ chửi bới, tát chảy máu miệng vợ rồi cầm gậy đe dọa không cho chị ôm con ra khỏi nhà. Chị kịp khóa trái cửa phòng ngủ lại và cầm điện thoại — chị cần gọi ngay cơ quan nào để can thiệp khẩn cấp và ra quyết định cấm tiếp xúc?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Gọi khẩn cấp 113 hoặc trực ban Công an phường Từ Sơn (Bộ Công an) để can thiệp ngay lập tức',
      escalationPath: [
        'Gọi 113 hoặc Công an phường Từ Sơn báo địa chỉ nhà và tình huống bị hành hung, đe dọa tính mạng',
        'Công an phường đến hiện trường ngăn chặn ngay hành vi bạo lực, lập biên bản và đưa nạn nhân đi giám định thương tích (nếu bị thương)',
        'Chủ tịch UBND phường/Công an xem xét ra Quyết định cấm tiếp xúc, xử phạt hành chính hoặc khởi tố hình sự nếu đủ yếu tố cấu thành tội phạm',
      ],
      documents: [
        'Ảnh chụp vết thương, hiện trường đồ đạc bị đập phá, ghi âm/camera trong nhà (nếu có)',
        'Giấy khám thương tích tại bệnh viện để làm căn cứ xử lý pháp luật',
      ],
      explanation:
        'Bạo lực gia đình có hành vi đánh đập, đe dọa tính mạng/sức khỏe cần báo khẩn cấp cho Bộ Công an (113 hoặc Công an xã/phường nơi xảy ra) để kịp thời bảo vệ nạn nhân và xử lý nghiêm người gây bạo lực.',
    },
    tags: ['bạo lực gia đình', 'khẩn cấp 113', 'an ninh trật tự'],
  },
  {
    id: 47,
    code: 'HS-047',
    chapter: 2,
    title: 'Hàng xóm tranh chỗ đậu xe trong hẻm lao vào đánh nhau vỡ đầu',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Lâm Minh Khôi',
      age: 40,
      job: 'Chủ tiệm sửa xe máy',
      avatar: '🩹',
      hometown: 'Phường An Đông, TP. Hồ Chí Minh',
      currentResidence: 'Phường An Đông, TP. Hồ Chí Minh',
    },
    situation:
      'Chỉ vì nhắc người nhà hàng xóm đừng đậu ô tô chắn kín cửa tiệm sửa xe trong hẻm, hai bên lời qua tiếng lại rồi thanh niên nhà bên vác mũ bảo hiểm đánh thẳng vào đầu anh Khôi rách trán phải khâu 6 mũi. Anh Khôi cần nộp đơn trình báo và yêu cầu giám định thương tật ở đâu?',
    primaryAgencies: ['BCA'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Công an phường An Đông (nơi xảy ra vụ xô xát — Bộ Công an)',
      escalationPath: [
        'Sơ cứu vết thương tại bệnh viện, giữ toàn bộ hồ sơ bệnh án và hóa đơn điều trị',
        'Trình báo trực tiếp tại Công an phường An Đông kèm đơn yêu cầu xử lý và trưng cầu giám định tỷ lệ tổn thương cơ thể',
        'Công an lập hồ sơ xác minh, xử phạt hành chính về hành vi cố ý gây thương tích hoặc chuyển Cơ quan CSĐT khởi tố vụ án hình sự',
      ],
      documents: [
        'Đơn trình báo và đơn yêu cầu giám định thương tích / khởi tố vụ án',
        'Hồ sơ bệnh án, giấy chứng nhận thương tích và clip camera an ninh trong hẻm',
      ],
      explanation:
        'Hành vi đánh nhau gây thương tích, gây rối trật tự công cộng trong khu dân cư thuộc thẩm quyền tiếp nhận, xác minh và điều tra của Bộ Công an (trước hết là Công an xã/phường nơi xảy ra sự việc).',
    },
    tags: ['đánh nhau', 'cố ý gây thương tích', 'hàng xóm'],
  },
  {
    id: 48,
    code: 'HS-048',
    chapter: 2,
    title: 'Hai vợ chồng đồng thuận ly hôn, không tranh chấp tài sản, nộp đơn ở đâu?',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Trịnh Thanh Nhàn',
      age: 31,
      job: 'Nhân viên kinh doanh bảo hiểm',
      avatar: '💔',
      hometown: 'Phường Đống Đa, TP. Hà Nội',
      currentResidence: 'Phường Cầu Giấy, TP. Hà Nội',
    },
    situation:
      'Sống chung 4 năm nhận ra không còn hợp nhau, chị Nhàn và chồng ngồi lại nói chuyện văn minh: cả hai cùng đồng ý ly hôn, tự thỏa thuận xong chuyện nuôi con và chia tài sản không tranh chấp gì. Trước 01/07/2025 thì nộp TAND cấp quận/huyện — nay theo hệ thống mới, anh chị nộp đơn ở đâu?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Tòa án nhân dân khu vực nơi cư trú hoặc làm việc của một trong hai vợ chồng (do hai vợ chồng tự thỏa thuận chọn)',
      escalationPath: [
        'Hai vợ chồng cùng ký Đơn yêu cầu công nhận thuận tình ly hôn, thỏa thuận nuôi con và chia tài sản',
        'Nộp hồ sơ tại TAND khu vực nơi cư trú (thường trú/tạm trú) hoặc nơi làm việc của vợ hoặc chồng',
        'Nộp tạm ứng lệ phí (300.000đ), tham gia phiên hòa giải tại Tòa và nhận Quyết định công nhận thuận tình ly hôn',
      ],
      documents: [
        'Đơn yêu cầu công nhận thuận tình ly hôn (có chữ ký cả hai vợ chồng)',
        'Bản chính Giấy chứng nhận đăng ký kết hôn',
        'Bản sao CCCD của hai vợ chồng, giấy tờ cư trú và bản sao Giấy khai sinh của con',
      ],
      explanation:
        'Ly hôn (dù là thuận tình hay đơn phương) CHỈ do Tòa án nhân dân giải quyết — UBND phường không có quyền "hủy" giấy đăng ký kết hôn! Từ 01/07/2025, hệ thống bỏ TAND cấp huyện và thành lập 355 TAND khu vực tiếp nhận án hôn nhân gia đình.',
      lawNote2025:
        'Từ 01/07/2025, TAND cấp huyện được sắp xếp thành 355 TAND khu vực trên cả nước theo mô hình Tòa án 3 cấp.',
    },
    customWrongReactions: {
      BTP: {
        npcMood: 'laughing',
        dialogue:
          'Công chức Tư pháp phường xua tay: "Ngày xưa tụi em ký giấy cho anh chị cưới nhau thôi, chứ ký cho ly hôn thì UBND phường chịu thua! Mời hai vợ chồng mang đơn ra Tòa án nhân dân khu vực nhé!"',
        badgeTitle: 'Ra Phường Trả Lại Giấy Kết Hôn',
        punchlineTip: 'Cưới ra UBND xã/phường (BTP), nhưng ly hôn BẮT BUỘC ra Tòa án nhân dân (TAND khu vực)!',
        effectType: 'gavel-bonk',
      },
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Chiến sĩ Công an gãi đầu: "Khi nào vợ chồng xô xát bạo lực thì gọi tụi em, chứ đồng thuận ly hôn văn minh thế này anh chị nộp đơn ra Tòa án nhân dân khu vực mới đúng cửa ạ!"',
        badgeTitle: 'Báo Công An Tách Đôi Vợ Chồng',
        punchlineTip: 'Thủ tục ly hôn thuận tình thuộc thẩm quyền Tòa án nhân dân khu vực.',
        effectType: 'stamp-reject',
      },
    },
    tags: ['ly hôn thuận tình', 'TAND khu vực', 'cập nhật 2025'],
  },
  {
    id: 49,
    code: 'HS-049',
    chapter: 2,
    title: 'Chồng bỏ đi làm ăn tỉnh khác không đồng ý ký đơn, vợ muốn ly hôn đơn phương',
    difficulty: 'tricky',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Mai Thị Tuyết',
      age: 35,
      job: 'Chủ quán cà phê cóc',
      avatar: '☕',
      hometown: 'Phường Vinh Lộc, Tỉnh Nghệ An',
      currentResidence: 'Phường Vinh Lộc, Tỉnh Nghệ An',
      incidentLocation: 'Phường Biên Hòa, Tỉnh Đồng Nai',
    },
    situation:
      'Chồng chị Tuyết vào Đồng Nai làm ăn, đăng ký tạm trú và sống hẳn trong phường Biên Hòa suốt 2 năm, cắt đứt chu cấp cho vợ con nhưng cố tình không chịu ký giấy ly hôn thuận tình. Chị Tuyết ở Nghệ An muốn nộp đơn LY HÔN ĐƠN PHƯƠNG thì nộp ở Tòa án nào — Nghệ An hay Đồng Nai?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tòa án nhân dân khu vực tại Đồng Nai (NƠI BỊ ĐƠN — tức người chồng đang cư trú, làm việc)!',
      escalationPath: [
        'Thu thập xác nhận nơi cư trú/làm việc hiện tại của người chồng tại phường Biên Hòa, tỉnh Đồng Nai',
        'Nộp hồ sơ khởi kiện ly hôn đơn phương trực tiếp hoặc gửi qua bưu điện tới TAND khu vực phụ trách địa bàn phường Biên Hòa (tỉnh Đồng Nai)',
        'Tòa án thụ lý, triệu tập hòa giải và đưa vụ án ra xét xử (vẫn xử vắng mặt nếu bị đơn cố tình không đến sau khi triệu tập hợp lệ)',
      ],
      documents: [
        'Đơn khởi kiện ly hôn đơn phương',
        'Bản chính Giấy chứng nhận kết hôn (nếu chồng giữ có thể xin bản sao trích lục tại UBND xã)',
        'CCCD của vợ, giấy khai sinh con và tài liệu chứng minh nơi cư trú/làm việc của bị đơn tại Đồng Nai',
      ],
      explanation:
        'Bẫy địa điểm kinh điển trong tố tụng dân sự! Khác với ly hôn thuận tình (chọn nơi ở của vợ hoặc chồng đều được), LY HÔN ĐƠN PHƯƠNG bắt buộc nộp tại TAND khu vực nơi BỊ ĐƠN (người bị kiện) đang cư trú hoặc làm việc — trừ khi hai bên có thỏa thuận bằng văn bản chọn Tòa nơi nguyên đơn ở.',
      lawNote2025:
        'Từ 01/07/2025, đơn ly hôn đơn phương nộp tại TAND khu vực nơi bị đơn cư trú/làm việc (thay cho TAND cấp huyện trước đây).',
    },
    customWrongReactions: {
      BTP: {
        npcMood: 'sweat',
        dialogue:
          'Công chức Tư pháp lắc đầu: "Dù thuận tình hay đơn phương thì UBND xã cũng không có thẩm quyền giải quyết ly hôn đâu chị Tuyết ơi! Ca này chị phải gửi đơn khởi kiện vào TAND khu vực nơi anh chồng đang ở tại Đồng Nai nhé!"',
        badgeTitle: 'Xin Phường Phán Xử Ly Hôn Đơn Phương',
        punchlineTip: 'Ly hôn đơn phương nộp tại TAND khu vực nơi BỊ ĐƠN cư trú/làm việc!',
        effectType: 'gavel-bonk',
      },
    },
    tags: ['ly hôn đơn phương', 'bẫy địa điểm', 'TAND khu vực', 'cập nhật 2025'],
  },
  {
    id: 50,
    code: 'HS-050',
    chapter: 2,
    title: 'Sau ly hôn, bố đẻ bê tha bỏ bê con — mẹ muốn kiện giành lại quyền nuôi con',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Phan Thị Kiều Oanh',
      age: 34,
      job: 'Nhân viên kế toán kho',
      avatar: '👩‍👦',
      hometown: 'Phường Ninh Kiều, TP. Cần Thơ',
      currentResidence: 'Phường Ninh Kiều, TP. Cần Thơ',
      incidentLocation: 'Phường Long Xuyên, Tỉnh An Giang',
    },
    situation:
      'Hai năm trước khi ly hôn, bé trai 8 tuổi được Tòa giao cho bố ở An Giang trực tiếp nuôi. Gần đây chị Oanh biết tin chồng cũ sa vào cờ bạc, thường xuyên để con nhịn đói nghỉ học ở nhà một mình. Chị muốn nộp đơn yêu cầu thay đổi người trực tiếp nuôi con sau ly hôn thì nộp cho cơ quan nào?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tòa án nhân dân khu vực nơi người cha (bị đơn) đang cư trú tại An Giang',
      escalationPath: [
        'Thu thập chứng cứ chứng minh người cha không còn đủ điều kiện trực tiếp trông nom, chăm sóc, giáo dục con (xác nhận nhà trường, ảnh/video, biên bản địa phương)',
        'Chuẩn bị chứng cứ về thu nhập ổn định và chỗ ở của mẹ; lấy nguyện vọng của bé (vì bé đã từ đủ 7 tuổi trở lên)',
        'Nộp đơn khởi kiện yêu cầu thay đổi người trực tiếp nuôi con tại TAND khu vực nơi người cha cư trú',
      ],
      documents: [
        'Đơn khởi kiện yêu cầu thay đổi người trực tiếp nuôi con sau ly hôn',
        'Bản án/Quyết định ly hôn cũ và Giấy khai sinh của con',
        'Tài liệu chứng minh thu nhập, chỗ ở của mẹ và chứng cứ bố bỏ bê con',
      ],
      explanation:
        'Tranh chấp thay đổi người trực tiếp nuôi con sau ly hôn (khi hai bên không tự thỏa thuận được) thuộc thẩm quyền giải quyết của Tòa án nhân dân khu vực nơi bị đơn cư trú.',
      lawNote2025:
        'Từ 01/07/2025, tranh chấp quyền nuôi con thuộc thẩm quyền sơ thẩm của TAND khu vực.',
    },
    tags: ['quyền nuôi con', 'sau ly hôn', 'TAND khu vực'],
  },
  {
    id: 51,
    code: 'HS-051',
    chapter: 2,
    title: 'Cha mẹ mất không để lại di chúc, 4 anh chị em cãi nhau kịch liệt vụ chia nhà',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Ông Lê Văn Thành',
      age: 56,
      job: 'Tài xế xe khách tuyến tỉnh',
      avatar: '🏚️',
      hometown: 'Phường Quy Nhơn, Tỉnh Gia Lai',
      currentResidence: 'Phường Quy Nhơn, Tỉnh Gia Lai',
    },
    situation:
      'Bố mẹ ông Thành lần lượt qua đời không để lại di chúc, để lại căn nhà mặt tiền ở Quy Nhơn. Người em út sống chung với bố mẹ lúc cuối đời nay tuyên bố giữ trọn căn nhà không chia cho 3 anh chị còn lại. Họp gia đình bất thành, ông Thành muốn khởi kiện chia di sản thừa kế theo pháp luật thì nộp đơn ở đâu?',
    primaryAgencies: ['TAND'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tòa án nhân dân khu vực nơi có căn nhà di sản thừa kế tại Quy Nhơn (Tỉnh Gia Lai)',
      escalationPath: [
        'Thu thập bản sao Trích lục khai tử của bố mẹ, giấy khai sinh các đồng thừa kế và giấy tờ nhà đất',
        'Nộp đơn khởi kiện yêu cầu chia di sản thừa kế theo pháp luật tại TAND khu vực nơi có bất động sản',
        'Tòa án tiến hành hòa giải, định giá tài sản và xét xử phân chia đều cho hàng thừa kế thứ nhất theo Bộ luật Dân sự',
      ],
      documents: [
        'Đơn khởi kiện chia di sản thừa kế',
        'Trích lục khai tử của cha mẹ và giấy tờ chứng minh quan hệ huyết thống của 4 anh chị em',
        'Bản sao Sổ đỏ/giấy tờ nguồn gốc căn nhà di sản',
      ],
      explanation:
        'Tranh chấp chia di sản thừa kế là tranh chấp dân sự thuộc thẩm quyền xét xử độc lập của Tòa án nhân dân (TAND khu vực nơi có bất động sản), không thuộc thẩm quyền giải quyết của các Bộ/Sở hành chính.',
      lawNote2025:
        'Từ 01/07/2025, vụ án dân sự chia thừa kế nhà đất trong nước do TAND khu vực thụ lý sơ thẩm.',
    },
    tags: ['thừa kế', 'chia tài sản', 'TAND khu vực'],
  },
  {
    id: 52,
    code: 'HS-052',
    chapter: 2,
    title: 'Có bản án ly hôn buộc chồng cũ cấp dưỡng 4 triệu/tháng nhưng anh ta cố tình trốn đóng',
    difficulty: 'basic',
    is2025Update: true,
    persona: {
      name: 'Chị Nguyễn Hồng Hạnh',
      age: 32,
      job: 'Nhân viên lễ tân khách sạn',
      avatar: '🧾',
      hometown: 'Phường Nha Trang, Tỉnh Khánh Hòa',
      currentResidence: 'Phường Nha Trang, Tỉnh Khánh Hòa',
    },
    situation:
      'Bản án ly hôn của Tòa án đã có hiệu lực pháp luật gần 1 năm, tuyên rõ chồng cũ phải cấp dưỡng nuôi con 4 triệu đồng/tháng. Dù anh ta vẫn đi làm lương cao đều đặn nhưng suốt 8 tháng nay không chuyển một đồng nào. Để yêu cầu cưỡng chế khấu trừ thu nhập thi hành bản án, chị Hạnh nộp đơn ở cơ quan thuộc Bộ nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'SO_TINH',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Phòng Thi hành án dân sự khu vực (trực thuộc Thi hành án dân sự tỉnh Khánh Hòa — Bộ Tư pháp)',
      escalationPath: [
        'Nộp Đơn yêu cầu thi hành án kèm Bản án ly hôn đã có hiệu lực tại Phòng THADS khu vực nơi Tòa đã xét xử sơ thẩm',
        'Chấp hành viên xác minh điều kiện thu nhập/tài khoản ngân hàng của người chồng cũ',
        'Nếu vẫn cố tình không nộp, cơ quan THADS ra quyết định cưỡng chế trừ thẳng vào lương hoặc phong tỏa tài khoản ngân hàng',
      ],
      documents: [
        'Đơn yêu cầu thi hành án dân sự',
        'Bản án/Quyết định ly hôn có đóng dấu đã có hiệu lực pháp luật của Tòa án',
        'Thông tin nơi làm việc, tài khoản ngân hàng của chồng cũ (nếu có)',
      ],
      explanation:
        'Đừng quay lại Tòa án! Tòa chỉ có nhiệm vụ xét xử ra bản án; còn việc tổ chức cưỡng chế thi hành bản án (trừ lương, kê biên tài sản đòi tiền cấp dưỡng/nợ) là nhiệm vụ của hệ thống Thi hành án dân sự trực thuộc Bộ Tư pháp!',
      lawNote2025:
        'Từ 01/07/2025, hệ thống THADS tinh gọn theo mô hình 34 cơ quan THADS tỉnh/TP và 355 Phòng THADS khu vực thuộc Bộ Tư pháp (thay thế Chi cục THADS cấp huyện).',
    },
    customWrongReactions: {
      TAND: {
        npcMood: 'sweat',
        dialogue:
          'Thư ký Tòa án xua tay: "Bản án Tòa tuyên rành rành 4 triệu/tháng rồi chị Hạnh ơi, Tòa không tự đi thu tiền hộ được! Chị cầm bản án sang Phòng Thi hành án dân sự khu vực (thuộc Bộ Tư pháp) làm đơn cưỡng chế trừ lương ảnh nhé!"',
        badgeTitle: 'Bắt Thẩm Phán Đi Đòi Tiền Cấp Dưỡng',
        punchlineTip: 'Tòa án xét xử ra bản án; cưỡng chế thi hành bản án là việc của Thi hành án dân sự (Bộ Tư pháp)!',
        effectType: 'gavel-bonk',
      },
      BCA: {
        npcMood: 'awkward',
        dialogue:
          'Chiến sĩ Công an giải thích: "Chị nộp đơn yêu cầu cưỡng chế ở Phòng Thi hành án dân sự (Bộ Tư pháp) trước nhé! Chỉ khi anh ta cố tình tẩu tán tài sản, chống đối thi hành án đến mức phạm tội hình sự thì Công an mới vào cuộc khởi tố ạ!"',
        badgeTitle: 'Gọi 113 Thu Tiền Cấp Dưỡng Hàng Tháng',
        punchlineTip: 'Cưỡng chế nghĩa vụ cấp dưỡng theo bản án thuộc Phòng THADS khu vực (Bộ Tư pháp).',
        effectType: 'whistle-shake',
      },
    },
    tags: ['thi hành án dân sự', 'cấp dưỡng', 'cập nhật 2025', 'Phòng THADS khu vực'],
  },
  {
    id: 53,
    code: 'HS-053',
    chapter: 2,
    title: 'Nghi ngờ bé trai 6 tuổi nhà bên bị cha dượng bạo hành, đánh bầm tím mỗi tối',
    difficulty: 'tricky',
    is2025Update: true,
    persona: {
      name: 'Cô Phan Thị Loan',
      age: 48,
      job: 'Chủ tiệm tạp hóa đầu hẻm',
      avatar: '🏪',
      hometown: 'Phường Dĩ An, TP. Hồ Chí Minh',
      currentResidence: 'Phường Dĩ An, TP. Hồ Chí Minh',
    },
    situation:
      'Mấy tuần nay cô Loan thấy bé trai 6 tuổi nhà đối diện ra mua nước mắm toàn mặc áo dài tay dù trời nóng 37 độ, cổ tay và bắp chân lộ nhiều vết bầm tím, tối nào cũng nghe tiếng khóc thét trong nhà. Cô muốn gọi Tổng đài Quốc gia Bảo vệ Trẻ em 111 để kịp thời xác minh và bảo vệ bé — theo cơ cấu mới từ 2025, Tổng đài 111 và mảng Bảo vệ trẻ em thuộc Bộ nào?',
    primaryAgencies: ['BYT'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TOAN_QUOC',
      firstStop: 'Gọi ngay Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7 — thuộc Cục Bà mẹ và Trẻ em, Bộ Y tế) hoặc báo cán bộ Bảo vệ trẻ em UBND phường Dĩ An',
      escalationPath: [
        'Gọi miễn phí 111 (không cần mã vùng, hoạt động 24/7) cung cấp địa chỉ nhà và dấu hiệu nghi ngờ bạo hành trẻ em',
        'Tổng đài 111 chuyển thông tin khẩn tới UBND phường Dĩ An, Sở Y tế và cơ quan Công an địa phương xác minh trong tối đa 12 giờ (hoặc ngay lập tức nếu nguy kịch)',
        'Cơ quan bảo vệ trẻ em xây dựng kế hoạch hỗ trợ, kiểm tra sức khỏe, tư vấn tâm lý và tách ly bé khỏi môi trường nguy hiểm nếu cần',
      ],
      documents: [
        'Không cần giấy tờ — chỉ cần cung cấp địa chỉ cụ thể và thông tin dấu hiệu bạo hành (danh tính người tố giác được bảo mật)',
        'Ảnh/ghi âm dấu hiệu bạo hành (nếu có)',
      ],
      explanation:
        'Cập nhật cực quan trọng năm 2025! Sau khi giải thể Bộ LĐ-TB&XH, toàn bộ chức năng quản lý nhà nước về BẢO VỆ TRẺ EM (bao gồm Tổng đài 111) và BẢO TRỢ XÃ HỘI đã được chuyển giao về Bộ Y tế (Sở Y tế ở cấp tỉnh).',
      lawNote2025:
        'Từ 2025 (NĐ 42/2025/NĐ-CP), Bộ Y tế chính thức tiếp nhận mảng Bảo trợ xã hội, Trẻ em (Tổng đài 111) và Phòng chống tệ nạn xã hội (trừ cai nghiện ma túy) từ Bộ LĐ-TB&XH cũ.',
    },
    customWrongReactions: {
      BNV: {
        npcMood: 'sweat',
        dialogue:
          'Chuyên viên Sở Nội vụ vội chỉ đường: "Đúng là tụi em nhận mảng Lao động từ Bộ LĐ-TB&XH cũ, nhưng mảng Bảo vệ trẻ em và Tổng đài 111 từ năm 2025 đã chuyển hẳn về Bộ Y tế (Sở Y tế) rồi cô Loan ơi!"',
        badgeTitle: 'Nhầm Tổng Đài 111 Sang Bộ Nội Vụ',
        punchlineTip: 'Từ 2025, Bảo vệ trẻ em (Tổng đài 111) & Bảo trợ xã hội chuyển về Bộ Y tế!',
        effectType: 'confetti-oops',
      },
      BGDDT: {
        npcMood: 'awkward',
        dialogue:
          'Chuyên viên Sở Giáo dục lo lắng: "Bạo lực trong trường học thì bên em xử lý, còn bé bị cha dượng bạo hành ở nhà thì cô gọi gấp Tổng đài 111 — nay trực thuộc Bộ Y tế (mảng Trẻ em & Bảo trợ) cô nhé!"',
        badgeTitle: 'Báo Sở Giáo Dục Chuyện Cha Dượng Ở Nhà',
        punchlineTip: 'Tổng đài 111 và công tác bảo vệ trẻ em từ 2025 thuộc Bộ Y tế.',
        effectType: 'megaphone',
      },
    },
    tags: ['bạo hành trẻ em', 'Tổng đài 111', 'cập nhật 2025', 'bẫy luật cũ'],
  },
  {
    id: 54,
    code: 'HS-054',
    chapter: 2,
    title: 'Cô gái Việt kết hôn với chồng quốc tịch Singapore, đăng ký tại phường nào?',
    difficulty: 'basic',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Minh Thư',
      age: 28,
      job: 'Chuyên viên truyền thông thương hiệu',
      avatar: '👰',
      hometown: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
      currentResidence: 'Phường Xuân Hòa, TP. Hồ Chí Minh',
    },
    situation:
      'Chị Thư và chồng sắp cưới quốc tịch Singapore muốn làm thủ tục đăng ký kết hôn hợp pháp tại Việt Nam. Trước tháng 7/2025 việc kết hôn có yếu tố nước ngoài phải lên UBND cấp quận/huyện — nay theo mô hình chính quyền 2 cấp, anh chị nộp hồ sơ ở cơ quan nào và thuộc chuyên môn Bộ nào?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND phường Xuân Hòa, TP. Hồ Chí Minh (nơi cư trú của công dân Việt Nam — chuyên môn Bộ Tư pháp)',
      escalationPath: [
        'Chồng người Singapore chuẩn bị giấy xác nhận đủ điều kiện kết hôn (đã hợp pháp hóa lãnh sự và dịch công chứng sang tiếng Việt) và giấy khám sức khỏe tâm thần',
        'Nộp hồ sơ đăng ký kết hôn có yếu tố nước ngoài tại UBND phường Xuân Hòa (thẩm quyền mới cấp xã từ 01/07/2025)',
        'Sau khi thẩm tra hồ sơ (trong 15 ngày), cả hai vợ chồng có mặt ký Sổ hộ tịch và nhận Giấy chứng nhận kết hôn',
      ],
      documents: [
        'Tờ khai đăng ký kết hôn, CCCD của chị Thư và hộ chiếu của chồng Singapore',
        'Giấy khám sức khỏe xác nhận không mắc bệnh tâm thần của cả hai bên',
        'Giấy xác nhận tình trạng hôn nhân của cả hai (giấy nước ngoài phải hợp pháp hóa lãnh sự)',
      ],
      explanation:
        'Đăng ký kết hôn có yếu tố nước ngoài là thủ tục hộ tịch thuộc ngành Bộ Tư pháp. Từ 01/07/2025 khi xóa bỏ cấp huyện, thẩm quyền đăng ký hộ tịch có yếu tố nước ngoài đã được phân cấp về UBND cấp xã nơi công dân Việt Nam cư trú!',
      lawNote2025:
        'Theo phân cấp mô hình chính quyền 2 cấp từ 01/07/2025 (NĐ 120/2025/NĐ-CP), UBND xã/phường tiếp nhận thẩm quyền đăng ký kết hôn, khai sinh có yếu tố nước ngoài từ UBND cấp huyện cũ.',
    },
    customWrongReactions: {
      BNG: {
        npcMood: 'laughing',
        dialogue:
          'Chuyên viên Cục Lãnh sự mỉm cười: "Tụi mình chỉ dán tem hợp pháp hóa lãnh sự giấy tờ của chú rể Singapore thôi chị ơi! Còn người tổ chức đăng ký và ký Giấy chứng nhận kết hôn cho anh chị ở Việt Nam là UBND phường (chuyên môn Bộ Tư pháp) nhé!"',
        badgeTitle: 'Xin Bộ Ngoại Giao Đứng Ra Làm Chủ Hôn',
        punchlineTip: 'Đăng ký kết hôn có yếu tố nước ngoài tại VN do UBND cấp xã (ngành Bộ Tư pháp) thực hiện từ 01/07/2025!',
        effectType: 'confetti-oops',
      },
    },
    tags: ['kết hôn nước ngoài', 'hộ tịch', 'cập nhật 2025'],
  },
  {
    id: 55,
    code: 'HS-055',
    chapter: 2,
    title: 'Vợ chồng người bác ruột muốn đăng ký giám hộ cho cháu mồ côi cả cha lẫn mẹ',
    difficulty: 'basic',
    isLocationSensitive: true,
    persona: {
      name: 'Chú Trần Văn Dũng',
      age: 47,
      job: 'Thợ cơ khí gò hàn',
      avatar: '🤝',
      hometown: 'Xã Kiến An, TP. Hải Phòng',
      currentResidence: 'Xã Kiến An, TP. Hải Phòng',
    },
    situation:
      'Em trai và em dâu chú Dũng không may qua đời vì tai nạn giao thông, để lại bé gái 10 tuổi. Vợ chồng chú Dũng đứng ra đón cháu về nuôi nấng, nay cần làm thủ tục đăng ký giám hộ hợp pháp để thay mặt cháu làm giấy tờ đi học và quản lý tài sản thừa kế cho cháu thì nộp hồ sơ ở đâu?',
    primaryAgencies: ['BTP'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'UBND xã Kiến An (nơi cư trú của người được giám hộ hoặc người giám hộ — Công chức Tư pháp - Hộ tịch)',
      escalationPath: [
        'Họp các người thân thích trong gia đình lập văn bản cử chú Dũng làm người giám hộ (hoặc chứng minh giám hộ đương nhiên theo quy định)',
        'Nộp hồ sơ đăng ký giám hộ tại UBND xã Kiến An nơi cư trú của cháu bé hoặc chú Dũng',
        'UBND xã ghi vào Sổ hộ tịch và cấp Trích lục đăng ký giám hộ trong vòng 3 ngày làm việc',
      ],
      documents: [
        'Tờ khai đăng ký giám hộ theo mẫu',
        'Văn bản cử người giám hộ (hoặc giấy tờ chứng minh quan hệ bác — cháu, khai tử của bố mẹ bé)',
        'CCCD của chú Dũng và Giấy khai sinh của cháu gái',
      ],
      explanation:
        'Đăng ký giám hộ (và chấm dứt giám hộ) là thủ tục hộ tịch thuộc lĩnh vực quản lý của Bộ Tư pháp, giải quyết ngay tại UBND xã/phường nơi cư trú của người được giám hộ hoặc người giám hộ.',
    },
    tags: ['giám hộ', 'trẻ mồ côi', 'hộ tịch'],
  },
  {
    id: 56,
    code: 'HS-056',
    chapter: 2,
    title: 'Kết hôn với người Pháp tại Việt Nam rồi mang Giấy kết hôn sang Paris dùng',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Hoàng Quỳnh Trang',
      age: 29,
      job: 'Kiến trúc sư nội thất',
      avatar: '🗼',
      hometown: 'Phường Ba Đình, TP. Hà Nội',
      currentResidence: 'Phường Ba Đình, TP. Hà Nội',
    },
    situation:
      'Chị Trang chuẩn bị đăng ký kết hôn tại Hà Nội với chồng quốc tịch Pháp, sau đó hai vợ chồng sang Paris sinh sống nên bắt buộc phải mang Giấy chứng nhận kết hôn của Việt Nam đi dán tem Chứng nhận lãnh sự để phía Pháp công nhận và cấp visa đoàn tụ gia đình. Quy trình trọn gói này đi qua 2 Bộ nào?',
    primaryAgencies: ['BTP', 'BNG'],
    routing: {
      level: 'XA',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Bước 1: Đăng ký kết hôn có yếu tố nước ngoài tại UBND phường Ba Đình (chuyên môn Bộ Tư pháp) → Bước 2: Chứng nhận lãnh sự Giấy kết hôn tại Cục Lãnh sự (Bộ Ngoại giao)',
      escalationPath: [
        'Nộp hồ sơ và nhận bản chính Giấy chứng nhận kết hôn tại UBND phường Ba Đình (thẩm quyền cấp xã từ 01/07/2025 theo chuyên môn Bộ Tư pháp)',
        'Mang bản gốc Giấy chứng nhận kết hôn tới Cục Lãnh sự — Bộ Ngoại giao (40 Trần Phú, Hà Nội) để làm thủ tục Chứng nhận lãnh sự',
        'Dịch công chứng sang tiếng Pháp và hoàn tất bước ghi chú kết hôn tại Đại sứ quán Pháp',
      ],
      documents: [
        'Hồ sơ đăng ký kết hôn có yếu tố nước ngoài (cho bước UBND phường — BTP)',
        'Bản gốc Giấy chứng nhận kết hôn và tờ khai chứng nhận lãnh sự LS/HPH-2012/TK (cho bước Cục Lãnh sự — BNG)',
      ],
      explanation:
        'Sự kết hợp 2 bước bắt buộc cho giấy tờ hộ tịch mang ra nước ngoài: (1) Đăng ký và cấp Giấy chứng nhận kết hôn thuộc chuyên môn Bộ Tư pháp (UBND phường từ 01/07/2025); (2) Chứng nhận lãnh sự để giấy tờ đó có giá trị sử dụng tại nước ngoài thuộc thẩm quyền Bộ Ngoại giao.',
      lawNote2025:
        'Từ 01/07/2025, đăng ký kết hôn có yếu tố nước ngoài chuyển từ UBND cấp huyện về UBND cấp xã (chuyên môn Bộ Tư pháp), sau đó chứng nhận lãnh sự tại Bộ Ngoại giao.',
    },
    tags: ['liên ngành', 'kết hôn nước ngoài', 'chứng nhận lãnh sự', 'cập nhật 2025'],
  },
  {
    id: 57,
    code: 'HS-057',
    chapter: 2,
    title: 'Làm thủ tục liên thông Khai sinh và Nhập hộ khẩu thường trú cho bé sơ sinh',
    difficulty: 'multi',
    isLocationSensitive: true,
    persona: {
      name: 'Anh Nguyễn Duy Khánh',
      age: 30,
      job: 'Kỹ sư cầu đường',
      avatar: '🍼',
      hometown: 'Phường Hải Châu, TP. Đà Nẵng',
      currentResidence: 'Phường Hải Châu, TP. Đà Nẵng',
    },
    situation:
      'Vợ anh Khánh vừa sinh con gái đầu lòng. Anh muốn nộp 1 lần duy nhất hồ sơ điện tử liên thông trên Cổng DVCQG để vừa làm Giấy khai sinh, vừa nhập đăng ký thường trú cho bé vào căn nhà của hai vợ chồng mà không phải đi lại nhiều lần. Phía sau cú bấm nút này có 2 cơ quan cốt lõi nào phối hợp xử lý hồ sơ?',
    primaryAgencies: ['BTP', 'BCA'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Nộp 1 tờ khai điện tử liên thông trên Cổng DVCQG → Hệ thống tự chuyển sang UBND phường Hải Châu (Khai sinh — Bộ Tư pháp) VÀ Công an phường Hải Châu (Đăng ký thường trú — Bộ Công an)',
      escalationPath: [
        'Đăng nhập Cổng DVCQG bằng VNeID, chọn Dịch vụ công liên thông "Đăng ký khai sinh — Đăng ký thường trú — Cấp thẻ BHYT cho trẻ dưới 6 tuổi"',
        'UBND phường Hải Châu (chuyên môn Bộ Tư pháp) duyệt cấp Giấy khai sinh điện tử trước',
        'Hệ thống tự động đẩy dữ liệu sang Công an phường Hải Châu (Bộ Công an) để đăng ký thường trú cho bé vào hộ gia đình của bố mẹ',
      ],
      documents: [
        'Giấy chứng sinh điện tử hoặc bản chụp Giấy chứng sinh từ bệnh viện',
        'Tài khoản VNeID mức 2 và xác nhận đồng ý của chủ hộ (nếu bố/mẹ không phải chủ hộ)',
      ],
      explanation:
        'Quy trình liên thông khi bé chào đời kết nối trực tiếp 2 ngành: Bộ Tư pháp (UBND xã/phường cấp Giấy khai sinh) và Bộ Công an (Công an xã/phường cấp mã định danh cá nhân & đăng ký thường trú cho bé).',
    },
    tags: ['liên ngành', 'liên thông khai sinh', 'thường trú cho bé'],
  },
  {
    id: 58,
    code: 'HS-058',
    chapter: 2,
    title: 'Bố về hưu qua đời: vừa đăng ký khai tử vừa làm hồ sơ nhận trợ cấp mai táng BHXH',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Nguyễn Thị Kim Liên',
      age: 43,
      job: 'Giáo viên THCS',
      avatar: '🕊️',
      hometown: 'Phường Thanh Hóa, Tỉnh Thanh Hóa',
      currentResidence: 'Phường Thanh Hóa, Tỉnh Thanh Hóa',
    },
    situation:
      'Bố chị Liên là cán bộ về hưu đang hưởng lương hưu hàng tháng vừa qua đời tại nhà. Chị muốn làm thủ tục liên thông để vừa đăng ký khai tử cho bố, vừa giải quyết chế độ trợ cấp mai táng phí và tử tuất từ quỹ Bảo hiểm xã hội. Theo bộ máy mới từ 2025, 2 cơ quan xử lý 2 phần việc này thuộc 2 Bộ nào?',
    primaryAgencies: ['BTP', 'BTC'],
    routing: {
      level: 'ONLINE_TW',
      locationRule: 'TAM_TRU_OR_THUONG_TRU',
      firstStop: 'Nộp dịch vụ công liên thông trên Cổng DVCQG → UBND phường Thanh Hóa (Đăng ký khai tử — Bộ Tư pháp) VÀ Cơ quan BHXH khu vực (Chi trả mai táng phí/tử tuất — trực thuộc Bộ Tài chính từ 2025)',
      escalationPath: [
        'Đăng nhập Cổng DVCQG nộp nhóm thủ tục liên thông "Đăng ký khai tử — Xóa đăng ký thường trú — Giải quyết mai táng phí, tử tuất"',
        'UBND phường Thanh Hóa (chuyên môn Bộ Tư pháp) cấp Trích lục khai tử điện tử',
        'Dữ liệu tự động chuyển sang Bảo hiểm xã hội Việt Nam (trực thuộc Bộ Tài chính) để thẩm định và chuyển tiền trợ cấp mai táng (10 lần mức lương cơ sở) về tài khoản thân nhân',
      ],
      documents: [
        'Giấy báo tử hoặc xác nhận qua đời tại nhà',
        'Mã số BHXH/sổ hưu của người đã mất và số tài khoản ngân hàng của thân nhân đứng đơn',
      ],
      explanation:
        'Cập nhật cực hay của năm 2025! Thủ tục liên thông hậu sự kết nối giữa Bộ Tư pháp (UBND cấp xã đăng ký khai tử) và Bộ Tài chính (vì từ tháng 3/2025, Bảo hiểm xã hội Việt Nam đã chính thức chuyển về trực thuộc Bộ Tài chính!).',
      lawNote2025:
        'Theo NĐ 29/2025/NĐ-CP và QĐ 391/QĐ-BTC, Bảo hiểm xã hội Việt Nam chính thức là đơn vị trực thuộc Bộ Tài chính — giải quyết chế độ hưu trí, mai táng phí, tử tuất.',
    },
    tags: ['liên ngành', 'khai tử', 'mai táng phí', 'BHXH', 'cập nhật 2025'],
  },
  {
    id: 59,
    code: 'HS-059',
    chapter: 2,
    title: 'Phát hiện bé gái bị mẹ kế nhốt đánh tàn nhẫn: giải cứu khẩn cấp và đưa vào diện bảo vệ trẻ em',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Anh Đặng Minh Hiếu',
      age: 37,
      job: 'Bảo vệ chung cư mini',
      avatar: '🛡️',
      hometown: 'Phường Hoàng Mai, TP. Hà Nội',
      currentResidence: 'Phường Hoàng Mai, TP. Hà Nội',
    },
    situation:
      'Nghe tiếng kêu cứu thất thanh từ căn hộ tầng 3, anh Hiếu qua khe cửa thấy bé gái 7 tuổi bị mẹ kế trói tay đánh chảy máu mặt, cửa khóa ngoài không ai vào được. Để vừa phá cửa giải cứu ngay lập tức, xử lý hình sự kẻ bạo hành, vừa kích hoạt cơ chế bảo vệ khẩn cấp, hỗ trợ tâm lý và bố trí nơi tạm lánh an toàn cho bé qua Tổng đài 111, cần phối hợp 2 Bộ nào theo cơ cấu 2025?',
    primaryAgencies: ['BCA', 'BYT'],
    routing: {
      level: 'XA',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Gọi khẩn cấp 113 / Công an phường Hoàng Mai (giải cứu & điều tra hình sự — Bộ Công an) ĐỒNG THỜI gọi Tổng đài 111 / Sở Y tế (bảo vệ trẻ em & bố trí tạm lánh — Bộ Y tế)',
      escalationPath: [
        'Gọi 113 và Công an phường Hoàng Mai đến ngay lập tức giải cứu cháu bé, tạm giữ người có hành vi hành hung và trưng cầu giám định thương tích',
        'Đồng thời gọi Tổng đài Quốc gia Bảo vệ Trẻ em 111 (thuộc Bộ Y tế) kết nối UBND phường và Trung tâm Công tác xã hội',
        'Cháu bé được cấp cứu, chăm sóc tâm lý và bố trí nơi chăm sóc thay thế an toàn tách khỏi người gây bạo hành',
      ],
      documents: [
        'Báo tin khẩn cấp ngay lập tức qua 113 và 111 (không chờ chuẩn bị giấy tờ)',
        'Trích xuất camera hành lang và lời khai nhân chứng tại chung cư',
      ],
      explanation:
        'Ca bạo hành trẻ em nguy cấp đòi hỏi phối hợp song song: Bộ Công an (113 / Công an phường) trực tiếp giải cứu khẩn cấp và điều tra xử lý tội hành hạ người khác; còn Bộ Y tế (Tổng đài 111, Sở Y tế & hệ thống bảo trợ xã hội nhận chuyển giao năm 2025) chịu trách nhiệm can thiệp bảo vệ, chữa trị và sắp xếp nơi tạm lánh an toàn cho trẻ.',
      lawNote2025:
        'Từ 2025, mảng Bảo vệ trẻ em và Tổng đài 111 chuyển từ Bộ LĐ-TB&XH cũ sang Bộ Y tế, phối hợp chặt chẽ với Bộ Công an trong các ca xâm hại/bạo hành trẻ em.',
    },
    tags: ['liên ngành', 'bạo hành trẻ em', '113', 'Tổng đài 111', 'cập nhật 2025'],
  },
  {
    id: 60,
    code: 'HS-060',
    chapter: 2,
    title: 'Mẹ đơn thân hộ nghèo bị nhà chồng cũ kiện giành con: vừa ra Tòa vừa xin luật sư miễn phí',
    difficulty: 'multi',
    is2025Update: true,
    isLocationSensitive: true,
    persona: {
      name: 'Chị Lò Thị May',
      age: 26,
      job: 'Công nhân nhặt hạt điều thời vụ',
      avatar: '👩‍👧',
      hometown: 'Xã Mộc Châu, Tỉnh Sơn La',
      currentResidence: 'Xã Mộc Châu, Tỉnh Sơn La',
    },
    situation:
      'Chị May là người dân tộc Thái thuộc hộ nghèo, một mình tần tảo nuôi con gái 4 tuổi sau ly hôn. Nay gia đình chồng cũ giàu có bỗng đâm đơn kiện đòi tước quyền nuôi con của chị. Chị May vừa phải tham gia tố tụng bảo vệ quyền nuôi con, vừa muốn xin Nhà nước cử luật sư bảo vệ MIỄN PHÍ thì cần liên hệ 2 cơ quan nào?',
    primaryAgencies: ['TAND', 'BTP'],
    routing: {
      level: 'TOA_AN',
      locationRule: 'NOI_XAY_RA',
      firstStop: 'Tham gia giải quyết vụ án tại TAND khu vực tại Sơn La (Tòa án nhân dân) VÀ nộp đơn xin cử luật sư miễn phí tại Trung tâm Trợ giúp pháp lý nhà nước tỉnh Sơn La (Sở Tư pháp — Bộ Tư pháp)',
      escalationPath: [
        'Ngay khi nhận thông báo thụ lý vụ án từ TAND khu vực, chị May mang sổ hộ nghèo/CCCD đến Trung tâm Trợ giúp pháp lý nhà nước tỉnh Sơn La (hoặc nhờ UBND xã gửi chuyển tiếp)',
        'Trung tâm Trợ giúp pháp lý (thuộc Sở Tư pháp — Bộ Tư pháp) cử ngay Trợ giúp viên pháp lý/Luật sư bảo vệ miễn phí 100%',
        'Luật sư trợ giúp pháp lý đồng hành cùng chị May nộp bản tự khai, chứng cứ chăm sóc con tốt và trực tiếp tranh tụng tại TAND khu vực',
      ],
      documents: [
        'Thông báo thụ lý vụ án của TAND khu vực và Bản án ly hôn cũ',
        'Giấy chứng nhận hộ nghèo, CCCD và Đơn yêu cầu trợ giúp pháp lý miễn phí',
      ],
      explanation:
        'Hai cơ quan độc lập nhưng hỗ trợ nhau chặt chẽ: Tòa án nhân dân khu vực (TAND) là cơ quan xét xử phân định quyền nuôi con; còn Trung tâm Trợ giúp pháp lý nhà nước thuộc Sở Tư pháp (Bộ Tư pháp) là nơi cử luật sư/trợ giúp viên pháp lý bảo vệ hoàn toàn miễn phí cho hộ nghèo.',
      lawNote2025:
        'Từ 01/07/2025, tranh chấp nuôi con do TAND khu vực xét xử; quyền yêu cầu trợ giúp pháp lý miễn phí của hộ nghèo/người DTTS vùng khó khăn do hệ thống Sở Tư pháp (Bộ Tư pháp) bảo đảm.',
    },
    tags: ['liên ngành', 'giành quyền nuôi con', 'trợ giúp pháp lý', 'TAND khu vực', 'cập nhật 2025'],
  },
];
