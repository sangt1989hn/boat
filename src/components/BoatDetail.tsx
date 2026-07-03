import React, { useState } from 'react';
import { ActiveView, Boat, BoatType } from '../types';
import { BOATS, SERVICE_PACKAGES } from '../data';
import { Anchor, Users, Compass, ShieldCheck, Check, CornerDownRight, ArrowRight } from 'lucide-react';

interface BoatDetailProps {
  lang: 'vi' | 'en';
  boatId: string;
  setView: (v: ActiveView) => void;
  setSelectBoatId: (id: string | null) => void;
  setPreselectedBoatId: (id: string | null) => void;
}

export default function BoatDetail({
  lang,
  boatId,
  setView,
  setSelectBoatId,
  setPreselectedBoatId,
}: BoatDetailProps) {
  const [selectedPkgIdx, setSelectedPkgIdx] = useState(0);

  const boat = BOATS.find((b) => b.id === boatId) || BOATS[0];

  // Map ph indices logically to look like a premium gallery
  const imagesPH = [
    '/assets/ph-ocean-deep.svg',
    '/assets/ph-ocean-mist.svg',
    '/assets/ph-sand.svg',
    '/assets/ph-dusk.svg',
  ];

  const galleryImages = [
    imagesPH[boat.ph],
    imagesPH[(boat.ph + 1) % 4],
    imagesPH[(boat.ph + 2) % 4],
  ];

  const handleBookingRedirect = () => {
    setPreselectedBoatId(boat.id);
    setView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPriceFormat = (v: number) => {
    if (lang === 'en') {
      return v >= 1 ? `${v % 1 === 0 ? v : v.toFixed(1)}M₫` : `${(v * 1000).toFixed(0)}k₫`;
    }
    const n = v * 1000000;
    return `${n.toLocaleString('vi-VN')}đ`;
  };

  // Amenities list mapping based on type
  const commonAmenities = [
    { vi: 'Khung mạ hợp kim Al-Mg chống ăn mòn muối biển', en: 'Marine-grade Al-Mg anti-corrosion frame alloy' },
    { vi: 'Phao nổi nhựa nguyên sinh HDPE chịu va đập bão gió', en: 'Heavy-duty HDPE virgin float pontoons' },
    { vi: 'Sàn lát gỗ nhựa ngoài trời (WPC) chống trơn trượt', en: 'Anti-slip Wood-Plastic Composite (WPC) decking' },
    { vi: 'Hệ thống neo định vị thông minh tự điều chỉnh thủy triều', en: 'Dynamic mooring system self-adjusting to tide' },
  ];

  const amenitiesByType: Record<BoatType, { vi: string; en: string }[]> = {
    dock: [
      { vi: 'Hộp dịch vụ cung cấp nước ngọt và điện ngầm sàn', en: 'Integrated under-deck power & fresh water pedestals' },
      { vi: 'Hệ thống đệm và lu lô cao su giảm chấn mạn tàu', en: 'Heavy rubber fenders & roller bumpers guides' },
      { vi: 'Đèn LED dẫn hướng năng lượng mặt trời cảm ứng', en: 'Smart solar-powered LED pathway guidance markers' },
      { vi: 'Kết cấu dạng module ghép nối linh hoạt tháo rời', en: 'Fully modular linkable modules for easy extensions' },
    ],
    resort: [
      { vi: 'Phòng vệ sinh tự hoại vi sinh chống ô nhiễm môi trường', en: 'Integrated eco-friendly bio-digester sewage filtration' },
      { vi: 'Cách âm cách nhiệt vách tường vật liệu EPS chống cháy', en: 'Fire-safe thermal & acoustic EPS insulated walls' },
      { vi: 'Sàn tắm nắng ngoài trời bọc gỗ composite sinh thái', en: 'WPC outer pool sun decks with stainless swim ladder' },
      { vi: 'Vách kính cường lực Panorama ngắm cảnh trọn vẹn', en: 'Panoramic tempered full glass panels for wide ocean view' },
    ],
    restaurant: [
      { vi: 'Sàn gia cố chịu được dầm I tải lượng cực cao', en: 'Reinforced heavy-load structural I-beams foundation' },
      { vi: 'Bể trữ hải sản tươi sống lọc nước biển tự nhiên', en: 'Built-in circulating marine-water holding tanks' },
      { vi: 'Kiến trúc mái bạt PVDF thẩm mỹ chịu gió bão áp lực', en: 'Premium aerodynamic PVDF tension membrane canopy' },
      { vi: 'Kết cấu dải neo chống tròng trành, chống lắc sóng', en: 'Multi-point dynamic hydraulic anti-sway stabilizer kits' },
    ],
    farming: [
      { vi: 'Lưới dệt sợi nilon phủ nhựa HDPE chống hà bám', en: 'Anti-fouling nylon nets with HDPE premium coating' },
      { vi: 'Nhà bè di động tích hợp hệ pin năng lượng mặt trời', en: 'Floating keeper house with integrated solar backup' },
      { vi: 'Hệ thống cảnh báo định vị GPS luồng nuôi từ xa', en: 'GPS tracking system with remote telemetry warnings' },
      { vi: 'Kết cấu khung bè chống chịu lực sóng biển cấp 12', en: 'Heavy cage structure resilient up to Category 12 storm' },
    ],
    developer: [
      { vi: 'Đầy đủ hồ sơ quy hoạch, chứng nhận kiểm định quốc tế', en: 'Complete masterplanning layout & structural certification' },
      { vi: 'Dải hành lang công viên nổi tích hợp thảm cỏ cảnh quan', en: 'Wide tree-accented floating parks & boardwalk strips' },
      { vi: 'Mô-đun hấp thụ lọc nước sinh học chống rêu xanh', en: 'Sponge bio-filtration aquatic floating wetland units' },
      { vi: 'Phao tiêu chỉ giới năng lượng mặt trời bao quanh khu vịnh', en: 'Integrated harbor safety marker buoys for waterfront zones' },
    ],
  };

  const currentAmenities = [...commonAmenities, ...(amenitiesByType[boat.type] || [])];

  const inclusives = [
    { vi: 'Khảo sát đo đạc địa hình đáy biển bằng Sonar', en: 'Sonar bathymetric profiling & site survey' },
    { vi: 'Bản vẽ kỹ thuật CAD 2D/3D & phối cảnh 4K', en: '2D/3D CAD engineering & 4K photorealistic renders' },
    { vi: 'Vận chuyển toàn quốc bằng tàu lai dắt chuyên dùng', en: 'Tugboat towage & shipping to designated coastal sites' },
    { vi: 'Bảo hành kết cấu khung hợp kim mạ lên tới 10 năm', en: 'Structural warranty on alloy frames up to 10 years' },
  ];

  // Similar items (same category first, then up to 3)
  const getSimilarBoats = () => {
    const list = BOATS.filter((x) => x.id !== boat.id && x.type === boat.type);
    BOATS.forEach((x) => {
      if (x.id !== boat.id && !list.includes(x) && list.length < 3) {
        list.push(x);
      }
    });
    return list.slice(0, 3);
  };

  const basePrice = boat.price * SERVICE_PACKAGES[selectedPkgIdx].mult;
  const estimatedTotal = Math.round(basePrice * 10) / 10;

  return (
    <section className="section page-top tight bg-[var(--paper)] text-[var(--ink)] pt-[140px] pb-24 font-sans">
      <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)]">
        
        {/* Breadcrumb navigation */}
        <div className="breadcrumb flex items-center gap-2 text-[13px] text-[var(--ink-mute)] mb-[22px] font-sans">
          <button
            onClick={() => {
              setView('home');
              setSelectBoatId(null);
            }}
            className="hover:text-[var(--ink)] cursor-pointer outline-none"
          >
            {lang === 'vi' ? 'Trang chủ' : 'Home'}
          </button>
          <span className="sep opacity-50">/</span>
          <button
            onClick={() => {
              setView('fleet');
              setSelectBoatId(null);
            }}
            className="hover:text-[var(--ink)] cursor-pointer outline-none"
          >
            {lang === 'vi' ? 'Giải pháp nổi' : 'Solutions'}
          </button>
          <span className="sep opacity-50">/</span>
          <span className="text-[var(--ink-soft)] font-medium">{boat.name}</span>
        </div>

        {/* Dynamic Image Galleries block layout */}
        <div className="gallery grid grid-cols-1 md:grid-cols-3 gap-3 h-auto md:h-[450px]">
          <div
            className="plate md:col-span-2 h-[260px] md:h-full relative overflow-hidden rounded bg-cover bg-center"
            style={{ backgroundImage: `url(${galleryImages[0]})` }}
          >
            <span className="cap absolute left-4 bottom-4 bg-[rgba(12,30,39,0.7)] text-white px-3 py-1 text-[11px] tracking-widest uppercase rounded">
              {boat.name}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3 h-[120px] md:h-full">
            <div
              className="plate h-full relative overflow-hidden rounded bg-cover bg-center"
              style={{ backgroundImage: `url(${galleryImages[1]})` }}
            />
            <div
              className="plate h-full relative overflow-hidden rounded bg-cover bg-center"
              style={{ backgroundImage: `url(${galleryImages[2]})` }}
            />
          </div>
        </div>

        {/* Inner page split columns */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12 mt-12 items-start">
          
          {/* Detailed Content columns (Left side) */}
          <div className="flex flex-col">
            <div className="dt-head flex flex-col justify-start items-start gap-1 pb-6 border-b border-[var(--line-soft)] font-sans">
              <span className="text-[12px] uppercase font-bold tracking-[0.16em] text-[var(--accent-deep)]">
                {lang === 'vi' ? 'THÔNG SỐ KỸ THUẬT & KIỂM ĐỊNH' : 'STRUCTURE TECHNICAL SHEET'}
              </span>
              <h1 className="title-h1 mt-2 text-[30px] md:text-[38px] leading-tight text-[var(--ink)] font-display">{boat.name}</h1>
              <span className="text-[14px] text-[var(--ink-mute)] font-medium mt-1">
                {lang === 'vi' ? 'Phân khu lắp đặt chuyên dụng: ' : 'Ideal Installation Sites: '}
                <b>{lang === 'vi' ? boat.loc.vi : boat.loc.en}</b>
              </span>
            </div>

            <p className="text-[16px] leading-relaxed font-light text-[var(--ink-soft)] mt-6 pr-4">
              {lang === 'vi' ? boat.desc.vi : boat.desc.en}
            </p>

            {/* Vessel key-specs sheet table */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-1 border border-[var(--line)] bg-[var(--line)] rounded overflow-hidden mt-8 text-left font-sans">
              <div className="bg-[var(--paper-2)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--ink-mute)] font-semibold block">
                  {lang === 'vi' ? 'Sức tải / Quy mô' : 'Nominal Capacity'}
                </span>
                <b className="font-display font-medium text-[20px] md:text-[22px] text-[var(--ink)] block mt-1">
                  {boat.cap} {lang === 'vi' ? boat.type === 'farming' || boat.type === 'dock' ? 'tấn tải' : 'khách tối đa' : boat.type === 'farming' || boat.type === 'dock' ? 'ton load' : 'max capacity'}
                </b>
              </div>
              <div className="bg-[var(--paper-2)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--ink-mute)] font-semibold block">
                  {lang === 'vi' ? 'Chiều rộng / Diện sàn' : 'Sizing Specs'}
                </span>
                <b className="font-display font-medium text-[18px] md:text-[20px] text-[var(--ink)] block mt-1 leading-snug">
                  {boat.len}
                </b>
              </div>
              <div className="bg-[var(--paper-2)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--ink-mute)] font-semibold block">
                  {lang === 'vi' ? 'Vật liệu cơ bản' : 'Primary Material'}
                </span>
                <b className="font-display font-medium text-[18px] md:text-[20px] text-[var(--ink)] block mt-1 leading-snug">
                  {boat.cabin}
                </b>
              </div>
              <div className="bg-[var(--paper-2)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--ink-mute)] font-semibold block">
                  {lang === 'vi' ? 'Kháng biển ổn định' : 'Mooring Stability'}
                </span>
                <b className="font-display font-medium text-[16px] md:text-[18px] text-[var(--accent-deep)] block mt-1 leading-snug">
                  {boat.speed}
                </b>
              </div>
            </div>

            {/* Section: Amenities */}
            <h2 className="title-h3 text-[22px] mt-12 mb-4">
              {lang === 'vi' ? 'Hệ thống vật lý đi kèm' : 'Engineering Modules Included'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 pb-6 border-b border-[var(--line-soft)]">
              {currentAmenities.map((am, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-[rgba(0,0,0,0.04)] items-start">
                  <span className="text-[var(--accent)] mt-1 flex-shrink-0">
                    <Check size={16} strokeWidth={2.5} />
                  </span>
                  <span className="text-[14.5px] font-sans font-medium text-[var(--ink-soft)] line-clamp-2">
                    {lang === 'vi' ? am.vi : am.en}
                  </span>
                </div>
              ))}
            </div>

            {/* Section: Inclusive lists */}
            <h2 className="title-h3 text-[22px] mt-10 mb-4">
              {lang === 'vi' ? 'Trọn gói bao gồm' : 'Inclusions & Services Included'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 mb-8">
              {inclusives.map((inc, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-[rgba(0,0,0,0.04)] items-start">
                  <span className="text-[var(--accent)] mt-1 flex-shrink-0">
                    <Check size={16} strokeWidth={2.5} />
                  </span>
                  <span className="text-[14.5px] font-sans font-medium text-[var(--ink-soft)]">
                    {lang === 'vi' ? inc.vi : inc.en}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick quote calculator panel (Right side) */}
          <div className="bg-[var(--paper-2)] border border-[var(--line)] rounded-lg p-6 md:p-8 shadow-md sticky top-[100px] flex flex-col font-sans">
            <span className="text-[11px] uppercase font-bold tracking-wider text-[var(--ink-mute)]">
              {lang === 'vi' ? 'SUẤT ĐẦU TƯ SẢN XUẤT THAM KHẢO' : 'ESTIMATED INVESTMENT BUDGET'}
            </span>
            
            <div className="price flex items-baseline gap-2 mt-2 pb-4 border-b border-[var(--line-soft)]">
              <b className="font-display font-medium text-[38px] leading-none text-[var(--ink)]">
                {getPriceFormat(boat.price)}
              </b>
              <span className="text-[13px] text-[var(--ink-mute)] font-sans font-semibold">
                {lang === 'vi' ? boat.unit.vi : boat.unit.en}
              </span>
            </div>

            {/* Cater choice dropdown */}
            <div className="flex flex-col gap-2 mt-6">
              <label className="text-[12px] uppercase font-bold tracking-wider text-[var(--ink-mute)]">
                {lang === 'vi' ? 'Lựa chọn cấp quy mô công trình' : 'Choose Installation Scale'}
              </label>
              <select
                value={selectedPkgIdx}
                onChange={(e) => setSelectedPkgIdx(parseInt(e.target.value))}
                className="w-full p-3 border border-[var(--line)] rounded-md font-semibold text-[14px] bg-[var(--paper)] text-[var(--ink)] font-sans outline-none focus:border-[var(--accent)]"
              >
                <option value={0}>{lang === 'vi' ? 'Quy mô Cơ bản - Tiêu chuẩn cơ khí' : 'Basic Scale - Engineering standard'}</option>
                <option value={1}>{lang === 'vi' ? 'Quy mô Phát triển - Phủ nhựa thẩm mỹ cao' : 'Developer Grade - High aesthetic finish'}</option>
                <option value={2}>{lang === 'vi' ? 'Quy mô Tổ hợp (VIP) - Bàn giao chìa khóa trao tay' : 'Epic Premium Turnkey - Full smart utilities'}</option>
              </select>
            </div>

            {/* Calculated estimate info list */}
            <div className="bg-[var(--paper)] rounded p-4 flex flex-col gap-2 mt-6">
              <div className="flex justify-between items-center text-[13.5px]">
                <span className="text-[var(--ink-soft)] font-medium">
                  {lang === 'vi' ? 'Hệ số độ hoàn thiện' : 'Structural Multiplier'}
                </span>
                <span className="font-bold text-[var(--accent-deep)]">
                  {selectedPkgIdx === 0 ? 'X1.0' : selectedPkgIdx === 1 ? 'X1.25' : 'X1.7'}
                </span>
              </div>
              <div className="flex justify-between items-center text-[15px] pt-2 border-t border-[rgba(0,0,0,0.06)]">
                <span className="font-semibold text-[var(--ink)]">
                  {lang === 'vi' ? 'Ước lượng kinh phí' : 'Indicative Proposal'}
                </span>
                <span className="font-display font-medium text-[26px] text-[var(--ink)] leading-none">
                  {getPriceFormat(estimatedTotal)}
                </span>
              </div>
            </div>

            <button
              onClick={handleBookingRedirect}
              className="btn lg w-full justify-center mt-6 cursor-pointer font-sans"
            >
              {lang === 'vi' ? 'Yêu cầu tư vấn & Khảo sát sạt lở' : 'Request Technical Consultation'}
            </button>
            
            <p className="text-[11.5px] leading-relaxed text-[var(--ink-mute)] text-center mt-4">
              {lang === 'vi'
                ? 'Bao gồm chi phí thiết kế sơ bộ 2D · Phản hồi báo giá trong vòng 24 giờ'
                : 'Includes primary 2D layout drafting · Active proposal in 24 hours'}
            </p>
          </div>
        </div>

        {/* Section: Similar Fleet recommendation suggestions */}
        <div className="border-t border-[var(--line)] pt-16 mt-20 mb-8 max-w-[var(--maxw)] font-sans mx-auto h-auto">
          <div className="eyebrow-row flex justify-between items-baseline flex-wrap gap-4 mb-10">
            <div>
              <span className="kicker">
                {lang === 'vi' ? 'Đề xuất giải pháp bổ sung' : 'COMPLEMENTARY FLOATING SEGMENTS'}
              </span>
              <h2 className="title-h2 mt-4 text-[26px] md:text-[32px] text-[var(--ink)]">
                {lang === 'vi' ? 'Giải pháp nổi liên quan' : 'Related Marine Solutions'}
              </h2>
            </div>
            <button
              onClick={() => {
                setView('fleet');
                setSelectBoatId(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="link-arrow cursor-pointer font-sans text-[var(--accent-deep)] font-semibold"
            >
              {lang === 'vi' ? 'Tất cả giải pháp nổi' : 'Browse all structures'} <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getSimilarBoats().map((b) => (
              <div
                key={b.id}
                onClick={() => {
                  setSelectBoatId(b.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="boat hover:translate-y-[-6px] hover:shadow-2xl transition-all duration-300 rounded border border-[var(--line-soft)] bg-[var(--paper-2)] overflow-hidden cursor-pointer flex flex-col"
              >
                <div
                  className="w-full aspect-[4/3] bg-cover bg-center"
                  style={{ backgroundImage: `url(${imagesPH[b.ph]})` }}
                />
                <div className="p-5 flex flex-col gap-2 flex-grow">
                  <span className="text-[10px] tracking-wider uppercase font-bold text-[var(--accent-deep)]">
                    {lang === 'vi' ? b.loc.vi : b.loc.en}
                  </span>
                  <h3 className="title-h3 text-[19px] py-1 text-[var(--ink)]">{b.name}</h3>
                  <div className="text-[13px] text-[var(--ink-soft)]">
                    {lang === 'vi' ? b.type === 'dock' ? 'Bến nổi' : b.type === 'resort' ? 'Resort' : b.type === 'restaurant' ? 'Nhà hàng nổi' : b.type === 'farming' ? 'Bè nuôi thủy sản' : 'BĐS nước' : b.type} · {b.cabin}
                  </div>
                  <div className="pt-3 border-t border-[rgba(0,0,0,0.06)] mt-auto flex items-baseline justify-between">
                    <div>
                      <span className="text-[21px] font-display font-medium text-[var(--ink)]">
                        {getPriceFormat(b.price)}
                      </span>
                      <span className="text-[11px] text-[var(--ink-mute)] block mt-[-2px]">
                        {lang === 'vi' ? 'từ' : 'from'} {lang === 'vi' ? b.unit.vi : b.unit.en}
                      </span>
                    </div>
                    <span className="text-[var(--accent-deep)] font-semibold text-[13px] inline-flex items-center gap-1">
                      {lang === 'vi' ? 'Xem thêm' : 'View'} <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
