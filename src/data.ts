import { Boat, AddonOption } from './types';

export const BOATS: Boat[] = [
  {
    id: 'modern-dock-hd',
    type: 'dock',
    ph: 0,
    loc: { vi: 'Hạ Long · Nha Trang · Sài Gòn', en: 'Ha Long · Nha Trang · Saigon' },
    name: 'Bến du thuyền hợp kim nhôm Marine Dock Pro',
    tag: { vi: 'Giải pháp bến xuất sắc', en: 'Elite Marina Dock' },
    cap: 45, // Capacity in tons or passenger counts
    len: 'Mô-đun ghép vô hạn',
    cabin: 'Hợp kim nhôm 5083',
    speed: 'Sức chống bão cấp 12',
    price: 320, // 320 million VND per unit / project module
    unit: { vi: '/ mô-đun sàn 6m', en: '/ 6m modular deck' },
    desc: {
      vi: 'Bến cặp nổi tiêu chuẩn quốc tế cho resort & bến bãi du lịch hàng hải. Kết cấu nhôm chống ăn mòn nước biển, phủ gỗ Composite chịu lực cao.',
      en: 'International standard floating pontoons for luxury resorts & coastal marinas. Corrosive-free alloy frame lined with high-test composite woods.'
    }
  },
  {
    id: 'wooden-boardwalk',
    type: 'dock',
    ph: 1,
    loc: { vi: 'Cần Thơ · Ninh Bình · Sông Hồng', en: 'Mekong River delta · Ninh Binh' },
    name: 'Cầu phao dạo bộ sinh thái Eco Boardwalk',
    tag: { vi: 'Thân thiện môi trường', en: 'Eco-Friendly' },
    cap: 120,
    len: 'Chiều rộng 1.8m - 3m',
    cabin: 'Gỗ chò chỉ / Sồi biến tính',
    speed: 'Chống thủy triều cực trị 4.5m',
    price: 110,
    unit: { vi: '/ 10 mét dài hoàn thiện', en: '/ 10 linear meters' },
    desc: {
      vi: 'Hệ thống cầu hành lang nổi phục vụ du khách tản bộ ngắm cảnh ven sông hồ, bãi sình lầy sinh thái. Phao liên kết khép kín mềm mại nương theo con nước.',
      en: 'Elegant floating waterfront promenade for tourist walkways across rivers, lakes and wetlands. Adapts seamlessly to extreme tidal shifts.'
    }
  },
  {
    id: 'resort-villa-60',
    type: 'resort',
    ph: 2,
    loc: { vi: 'Phú Quốc · Vịnh Lan Hạ', en: 'Phu Quoc Island · Lan Ha Bay' },
    name: 'Biệt thự nổi sinh thái Luxury Resort Key 60',
    tag: { vi: 'Bán chạy nhất', en: 'Best Suite' },
    cap: 6,
    len: 'Diện tích sàn 60m²',
    cabin: 'Khung thép nhẹ mạ kẽm',
    speed: 'Phao bê tông xốp siêu nhẹ',
    price: 1250,
    unit: { vi: '/ bàn giao trọn gói thô', en: '/ turnkey structure structure' },
    desc: {
      vi: 'Chìa khóa mở rộng phòng ngủ độc đáo tách rời trên mặt nước cho Resort 5 sao. Hệ thống lọc ngầm nước thải vi sinh an toàn môi trường khắt khe.',
      en: 'Premium floating bungalow suite key for luxury coastal and lake resorts. Includes integrated eco-friendly bio-digester sewage filtration.'
    }
  },
  {
    id: 'resort-pool-deck',
    type: 'resort',
    ph: 3,
    loc: { vi: 'Nha Trang · Mũi Né', en: 'Nha Trang · Mui Ne Beach' },
    name: 'Hồ bơi bãi tắm nổi vô cực Resort Sea Pool',
    tag: { vi: 'Đổi mới bãi biển', en: 'Beach Expansion' },
    cap: 40,
    len: 'Kích thước hồ: 15m x 8m',
    cabin: 'Bán thành phẩm ghép sợi thủy tinh',
    speed: 'Neo định vị giảm chấn thủy lực',
    price: 820,
    unit: { vi: '/ tổ hợp sàn & bể lọc', en: '/ full active pool deck' },
    desc: {
      vi: 'Giải pháp hồ bơi lọc nước mặn nổi bập bềnh giúp resort tạo bãi tắm an toàn khỏi sứa, sạt lở cát nghẹt dòng chảy, tạo bento võng biển đẳng cấp.',
      en: 'Innovative salt-water floating pool with safe nets protecting swimmers from jellyfish and strong rip undertows for high-end hotel shores.'
    }
  },
  {
    id: 'chef-restaurant',
    type: 'restaurant',
    ph: 0,
    loc: { vi: 'Vũng Tàu · Sông Sài Gòn · Sầm Sơn', en: 'Vung Tau · Saigon River · Sam Son' },
    name: 'Sàn dịch vụ - Nhà hàng ẩm thực nổi Waterfront Chef',
    tag: { vi: 'Dành cho nhà hàng', en: 'Restaurant Grade' },
    cap: 180,
    len: 'Quy mô từ 150m² - 500m²',
    cabin: 'Kết cấu dầm I chịu tải nặng',
    speed: 'Hệ phao hộp thép chống lật',
    price: 1950,
    unit: { vi: '/ thiết kế & nền móng sàn', en: '/ custom deck foundation' },
    desc: {
      vi: 'Sàn dịch vụ ẩm thực nổi vững chãi không rung mỏi, tạo không gian thưởng thức hải sản tươi ngắm trọn sông biển. Cách âm khoang bếp và khu sảnh.',
      en: 'Heavy-payload non-vibrating floating restaurant platform. Accommodates multi-level dining spaces, custom kitchen pipes, and luxury seafood tanks.'
    }
  },
  {
    id: 'cafe-barge',
    type: 'restaurant',
    ph: 1,
    loc: { vi: 'Đại Lộ Sông Sài Gòn · Bến Tre', en: 'Saigon Waterfront · Ben Tre Central' },
    name: 'Bạt bơi nổi Coffee & Lounge Barge Pop-up',
    tag: { vi: 'Mô hình xu hướng', en: 'Trending concept' },
    cap: 50,
    len: 'Diện tích 75m² + mui vòm',
    cabin: 'Khung mui lợp lá nhân tạo / Tefl',
    speed: 'Độ nổi phao đơn vượt tải 200%',
    price: 480,
    unit: { vi: '/ module sàn chuyển giao', en: '/ fully fabricated barge' },
    desc: {
      vi: 'Tàu bè nổi kết hợp mái che cánh diều bay bổng dành cho quán cà phê check-in hoặc bar sông ngắm hoàng hôn đô thị, tối ưu hóa dải sảnh nước nhàn rỗi.',
      en: 'Chic canopy covered floating lounge barge for trendy waterfront cafes, activating unused shoreline rights-of-way cleanly and beautifully.'
    }
  },
  {
    id: 'smart-fish-cage',
    type: 'farming',
    ph: 2,
    loc: { vi: 'Quảng Ninh · Phú Yên · Kiên Giang', en: 'Quang Ninh · Phu Yen · Kien Giang' },
    name: 'Hệ thống lồng nuôi biển thông minh HDPE Smart Cage',
    tag: { vi: 'Thủy sản công nghệ cao', en: 'Smart Aquaculture' },
    cap: 12, // Tons of harvest capacity
    len: 'Ống phao xoay tròn Phi 250 - 315',
    cabin: 'HDPE dẻo nhập khẩu chuyên dụng',
    speed: 'Chống bão đại dương cấp 12',
    price: 78,
    unit: { vi: '/ cụm 4 lồng nuôi biển', en: '/ multi-cage round grid' },
    desc: {
      vi: 'Mô hình bè lớn của các doanh nghiệp bám biển vươn xa khơi câu cá ngừ, mú, ngọc trai. Tích hợp cảm biến nguồn nước, cho ăn tự động từ năng lượng trời.',
      en: 'High-strength circular offshore HDPE cage grid for deep-sea fish, lobster and pearl oyster farming. Equipped with water sensors and solar feeders.'
    }
  },
  {
    id: 'farming-housing',
    type: 'farming',
    ph: 3,
    loc: { vi: 'Vịnh Vân Phong · Trường Sa', en: 'Van Phong Bay · Spratly Archipelagos' },
    name: 'Trạm điều hành nổi nuôi trồng & Nhà bè bảo vệ',
    tag: { vi: 'An toàn biển bền vững', en: 'Maritime Security' },
    cap: 8,
    len: 'Khổ nhà 30m² + sàn thao tác',
    cabin: 'Composite nguyên tấm chống ăn mòn xô lệch',
    speed: 'Sóng lừng 3m vẫn cân bằng tốt',
    price: 210,
    unit: { vi: '/ trạm lắp đặt hoàn chỉnh', en: '/ fully equipped outpost' },
    desc: {
      vi: 'Phòng trú bão dông, ghi chép nhật ký, bảo quản thức ăn kết hợp phòng quan trắc môi trường biển cho ngư dân và kỹ sư nông nghiệp nuôi khép kín.',
      en: 'Robust maritime composite station serving as secure guard outposts, feed storage storage, and hydrographic water testing laboratories.'
    }
  },
  {
    id: 'waterfront-plaza',
    type: 'developer',
    ph: 0,
    loc: { vi: 'Vành đai bđs Nha Trang · Lan Hạ · Phú Quốc', en: 'Waterfront Real-Estate projects' },
    name: 'Tổ hợp quảng trường nổi trung tâm & Bến thủy phi cơ',
    tag: { vi: 'Quy hoạch đại dự án', en: 'Megaproject Special' },
    cap: 500,
    len: 'Quy mô ghép bờ biển từ 1000m²',
    cabin: 'Bê tông cốt sợi thủy tinh tính năng cao',
    speed: 'Trường thâm niên trên nước >50 năm',
    price: 3800,
    unit: { vi: '/ dự án quy hoạch vùng đệm', en: '/ customized marina cluster' },
    desc: {
      vi: 'Công trình kiến trúc điểm nhấn hoành tráng cho chủ đầu tư bất động sản: Sân khấu nghệ thuật nổi, bến đậu trực thăng/thủy phi cơ, bể bơi sinh thái lớn.',
      en: 'Iconic water development landmark. Serves as central waterfront plazas, seaplane/helicopter terminals, seaside stage venues, and luxury yacht clubs.'
    }
  },
  {
    id: 'beach-expander',
    type: 'developer',
    ph: 1,
    loc: { vi: 'Bờ biển sạt lở · Khu nghỉ dưỡng ven vịnh', en: 'Coastal Erosion Zones · Bay resorts' },
    name: 'Đê chắn sóng nổi kết hợp bãi tắm san hô nổi',
    tag: { vi: 'Bền vững sinh thái', en: 'Coastal Protection' },
    cap: 250,
    len: 'Chiều rộng đê 3m, liên kết dài',
    cabin: 'Bê tông tỷ trọng nhẹ lõi polystyrene',
    speed: 'Triệt tiêu lực sóng giương 70%',
    price: 1350,
    unit: { vi: '/ 50m dài đê neo sâu vĩnh cửu', en: '/ 50-meter heavy breakwater' },
    desc: {
      vi: 'Hệ thống đê nổi giảm sóng từ xa bảo vệ bờ cát resort khỏi xói mòn dông bão mà không ngăn dòng biển chảy tự nhiên, tích hợp phao neo phục vụ tắm snorkeling.',
      en: 'Breakwater pontoons reducing incoming swell height by 70% to prevent beach erosion while acting as a gorgeous floating deck path for snorkeling.'
    }
  }
];

export const ADDONS: AddonOption[] = [
  { id: 'design', price: 18, vi: 'Khảo sát dòng chảy & Thiết kế 3D Kiến trúc', en: 'Bathymetric Survey & 3D Architectural Blueprint' },
  { id: 'permit', price: 25, vi: 'Hỗ trợ cấp phép môi trường & Đăng kiểm kết cấu nổi', en: 'Maritime Authority Permits & Eco Compliance Support' },
  { id: 'anchor', price: 35, vi: 'Hệ thống neo cọc vĩnh cửu chống bão cấp 12', en: 'Heavy-Duty Marine Pile Anchoring & Storm Mooring Set' },
  { id: 'sewage', price: 42, vi: 'Trạm tự hoại vi sinh xử lý nước thải khép kín', en: 'Closed-loop Eco Bio-Reactor Wastewater Treatment' },
  { id: 'solar', price: 28, vi: 'Hộp nguồn hybrid điện mặt trời kèm ác quy lithium', en: 'Independent Off-grid Solar Panel & Lithium Storage Unit' }
];

export const SERVICE_PACKAGES = [
  { 
    name: { vi: 'Cung cấp kết cấu thô', en: 'Structure & Shell Hardware' }, 
    mult: 1.0, 
    desc: { vi: 'Sản xuất mô-đun phao và dầm chịu lực tại nhà máy, bàn giao tại bến cảng gần nhất.', en: 'Manufacture of floating structures/pontoons at yard, ex-work delivery.' } 
  },
  { 
    name: { vi: 'Thi công lắp đặt Trọn gói', en: 'Turnkey Construction & Anchoring' }, 
    mult: 1.25, 
    desc: { vi: 'Vận chuyển tận bến, thợ lặn đóng cọc định vị neo bão chuyên nghiệp, kiểm định tải vững chãi.', en: 'Full delivery, underwater dive anchoring, marine safety rigging and load-bearing verification.' } 
  },
  { 
    name: { vi: 'Quy hoạch Toàn diện & Đồng hành', en: 'Prestige Dev & Operations Support' }, 
    mult: 1.45, 
    desc: { vi: 'Hỗ trợ bản vẽ pháp lý, bồi đắp bãi tắm tự nhiên cát đẹp, bảo hành kết cấu 5 năm.', en: 'Architectural zoning layouts, environmental filings, coastal protection plans and a 5-year warranty.' } 
  }
];

export const THEMES = [
  { id: 'midnight', name: 'Midnight & Brass', ink: '#0C1E27', accent: '#B68A4E', paper: '#F7F2E9' },
  { id: 'ocean', name: 'Ocean & Sand', ink: '#0F343A', accent: '#C87F4A', paper: '#F4F0E7' },
  { id: 'slate', name: 'Slate & Sky', ink: '#1A2A33', accent: '#4686A8', paper: '#F1F3F3' },
  { id: 'noir', name: 'Noir & Gold', ink: '#121212', accent: '#D4AF37', paper: '#EFEBE4' }
] as const;

export const HEROS = [
  { id: 'bleed', name: { vi: 'Tràn viền', en: 'Full-bleed' } },
  { id: 'split', name: { vi: 'Chia đôi', en: 'Split editorial' } },
  { id: 'center', name: { vi: 'Tập trung', en: 'Centered' } }
] as const;

export const FONTS = [
  { id: 'cormorant', name: 'Cormorant' },
  { id: 'marcellus', name: 'Marcellus' }
] as const;
