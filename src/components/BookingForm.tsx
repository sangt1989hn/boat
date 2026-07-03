import React, { useState, useEffect } from 'react';
import { ActiveView, BookingState } from '../types';
import { BOATS, ADDONS, SERVICE_PACKAGES } from '../data';
import { Calendar, User, Briefcase, Plus, Check, CheckCircle2, ChevronRight, ChevronLeft, ArrowLeft } from 'lucide-react';

interface BookingFormProps {
  lang: 'vi' | 'en';
  preselectedBoatId: string | null;
  setView: (v: ActiveView) => void;
  setSelectBoatId: (id: string | null) => void;
}

export default function BookingForm({
  lang,
  preselectedBoatId,
  setView,
  setSelectBoatId,
}: BookingFormProps) {
  // Set default departure date (+7 days)
  const getDefaultDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  };

  const [booking, setBooking] = useState<BookingState>({
    step: 0,
    boatId: preselectedBoatId || BOATS[0].id,
    date: getDefaultDate(),
    time: '09:00',
    guests: 6,
    occasion: 'Tiệc riêng',
    pkgIndex: 0,
    selectedAddons: [],
    name: '',
    phone: '',
    email: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Sync boat state if URL/parent props changed
  useEffect(() => {
    if (preselectedBoatId) {
      setBooking((prev) => ({ ...prev, boatId: preselectedBoatId }));
    }
  }, [preselectedBoatId]);

  const activeBoat = BOATS.find((b) => b.id === booking.boatId) || BOATS[0];

  const handleFieldChange = (key: keyof BookingState, value: any) => {
    setBooking((prev) => ({ ...prev, [key]: value }));
  };

  const toggleAddon = (id: string) => {
    setBooking((prev) => {
      const contains = prev.selectedAddons.includes(id);
      return {
        ...prev,
        selectedAddons: contains
          ? prev.selectedAddons.filter((x) => x !== id)
          : [...prev.selectedAddons, id],
      };
    });
  };

  // Pricing calculations
  const calculateTotal = () => {
    const pkgMult = SERVICE_PACKAGES[booking.pkgIndex].mult;
    const basePrice = activeBoat.price * pkgMult;
    const addonsCost = booking.selectedAddons.reduce((sum, currentId) => {
      const addonObj = ADDONS.find((a) => a.id === currentId);
      return sum + (addonObj ? addonObj.price : 0);
    }, 0);
    return Math.round((basePrice + addonsCost) * 10) / 10;
  };

  const getPriceFormat = (v: number) => {
    if (lang === 'en') {
      return v >= 1 ? `${v % 1 === 0 ? v : v.toFixed(1)}M₫` : `${(v * 1000).toFixed(0)}k₫`;
    }
    const n = v * 1000000;
    return `${n.toLocaleString('vi-VN')}đ`;
  };

  // Date formatter
  const formatDepartureDate = () => {
    if (!booking.date) return '—';
    try {
      const d = new Date(`${booking.date}T00:00`);
      return d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'vi-VN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }) + ` · ${booking.time}`;
    } catch {
      return booking.date;
    }
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking.name.trim() || !booking.phone.trim()) {
      alert(
        lang === 'vi'
          ? 'Vui lòng điền họ tên và số điện thoại liên hệ để nhận báo giá.'
          : 'Please enter your name and contact phone number to receive the quote.'
      );
      return;
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const occasions = [
    { vi: 'Resort & Khách sạn sầm uất', en: 'Resort & Hotels' },
    { vi: 'Nhà hàng / F&B ẩm thực ven sông', en: 'Riverside Restaurant / Bar' },
    { vi: 'Doanh nghiệp Nuôi hải sản vịnh', en: 'Aquaculture Enterprise' },
    { vi: 'Chủ đầu tư BĐS ven thủy', en: 'Waterfront Real Estate' },
    { vi: 'Cảnh quan tản bộ công cộng', en: 'Public Walkways & Parks' },
  ];

  // Map ph to SVG background
  const imagesPH = [
    '/assets/ph-ocean-deep.svg',
    '/assets/ph-ocean-mist.svg',
    '/assets/ph-sand.svg',
    '/assets/ph-dusk.svg',
  ];

  if (submitted) {
    return (
      <section className="section page-top bg-[var(--paper)] text-[var(--ink)] pt-[140px] pb-24">
        <div className="wrap max-w-[650px] mx-auto text-center font-sans">
          <div className="w-[84px] h-[84px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] grid place-items-center mx-auto mb-8 animate-bounce-short">
            <Check onClick={() => setView('home')} size={38} strokeWidth={2.5} />
          </div>
          <h2 className="title-h1 text-balance mb-6">
            {lang === 'vi' ? 'Đã nhận yêu cầu tư vấn dự án!' : 'Project Consultation Confirmed!'}
          </h2>
          <p className="text-[16px] leading-relaxed text-[var(--ink-soft)] mb-8">
            {lang === 'vi'
              ? `Cảm ơn ông/bà ${booking.name}. Bạn vừa gửi cấu hình giải pháp công trình nổi "${activeBoat.name}" ứng dụng cho phân khúc "${booking.occasion}" dự kiến bàn giao vào ${formatDepartureDate()}. Đội ngũ kỹ sư dự án cấp cao của Giang Marine sẽ trực tiếp liên hệ lại qua điện thoại ${booking.phone} hoặc gửi phác thảo thiết kế sơ bộ 2D qua Email ${booking.email} trong vòng 2 giờ làm việc để chốt phương án thực địa. Dự toán kinh phí cơ cấu khoảng ${getPriceFormat(calculateTotal())}.`
              : `Thank you, ${booking.name}. Your specifications for the floating structure "${activeBoat.name}" under sector "${booking.occasion}" has been successfully submitted. Our lead engineering consultant will contact you at ${booking.phone} or email your customized 2D CAD blueprint draft to ${booking.email} within 2 business hours. Indicative investment estimate: ${getPriceFormat(calculateTotal())}.`}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              onClick={() => {
                setSelectBoatId(null);
                setView('fleet');
              }}
              className="btn px-8 cursor-pointer bg-[var(--accent)] text-[var(--accent-ink)]"
            >
              {lang === 'vi' ? 'Xem các giải pháp khác' : 'Explore choices'}
            </button>
            <button
              onClick={() => {
                setSelectBoatId(null);
                setView('home');
              }}
              className="btn ghost px-8 cursor-pointer text-[var(--ink)] border-[var(--line)]"
            >
              {lang === 'vi' ? 'Về trang chủ' : 'Back to Home'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-top tight bg-[var(--paper)] text-[var(--ink)] pt-[140px] pb-24 font-sans">
      <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)]">
        {/* Breadcrumb */}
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
          <span className="text-[var(--ink-soft)] font-medium">
            {lang === 'vi' ? 'Lập hồ sơ cấu hình dự án' : 'Project Solutions Planner'}
          </span>
        </div>

        {/* Header Title */}
        <div className="max-w-[600px] mb-10 text-left">
          <span className="kicker">
            {lang === 'vi' ? 'Nhận dự toán công trình B2B chính xác' : 'Request instant custom blueprint proposal'}
          </span>
          <h1 className="title-h1 mt-4 text-[28px] md:text-[38px] leading-tight">
            {lang === 'vi' ? 'Cấu hình giải pháp nổi & Dự toán' : 'Configure Your Floating Solution'}
          </h1>
        </div>

        {/* Wizard Multi-Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12 items-start mt-8">
          
          {/* Main Form Area (Left) */}
          <div className="bg-[var(--paper-2)] border border-[var(--line)] rounded-lg p-6 md:p-8 shadow-sm">
            
            {/* Step Indicators */}
            <div className="book-steps flex gap-4 md:gap-8 mb-8 border-b border-[var(--line-soft)] pb-6 flex-wrap">
              <button
                onClick={() => handleFieldChange('step', 0)}
                className={`bs flex items-center gap-3 font-semibold text-[13px] outline-none ${
                    booking.step === 0 ? 'text-[var(--ink)]' : 'text-[var(--ink-mute)]'
                }`}
              >
                <span
                  className={`bn w-7 h-7 rounded-full flex items-center justify-center border text-[12px] font-sans transition-all ${
                    booking.step === 0
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                      : booking.step > 0
                      ? 'bg-[var(--ink)] border-[var(--ink)] text-white'
                      : 'border-[var(--line)]'
                  }`}
                >
                  1
                </span>
                {lang === 'vi' ? 'Thông số ban đầu' : 'Project Specs'}
              </button>

              <button
                onClick={() => handleFieldChange('step', 1)}
                className={`bs flex items-center gap-3 font-semibold text-[13px] outline-none ${
                  booking.step === 1 ? 'text-[var(--ink)]' : 'text-[var(--ink-mute)]'
                }`}
              >
                <span
                  className={`bn w-7 h-7 rounded-full flex items-center justify-center border text-[12px] font-sans transition-all ${
                    booking.step === 1
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                      : booking.step > 1
                      ? 'bg-[var(--ink)] border-[var(--ink)] text-white'
                      : 'border-[var(--line)]'
                  }`}
                >
                  2
                </span>
                {lang === 'vi' ? 'Mô-đun gia cố' : 'Reinforcements'}
              </button>

              <button
                onClick={() => handleFieldChange('step', 2)}
                className={`bs flex items-center gap-3 font-semibold text-[13px] outline-none ${
                  booking.step === 2 ? 'text-[var(--ink)]' : 'text-[var(--ink-mute)]'
                }`}
              >
                <span
                  className={`bn w-7 h-7 rounded-full flex items-center justify-center border text-[12px] font-sans transition-all ${
                    booking.step === 2
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--line)]'
                  }`}
                >
                  3
                </span>
                {lang === 'vi' ? 'Thông tin đầu tư' : 'Inquirer Profile'}
              </button>
            </div>

            {/* Step 1 Content: Project Spec Info */}
            {booking.step === 0 && (
              <div className="fgrid grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Select vessel / structure */}
                <div className="fld full md:col-span-2 flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Chọn loại công trình nổi / Cấu trúc móng' : 'Select Floating Structure / Base Deck'}
                  </label>
                  <select
                    value={booking.boatId}
                    onChange={(e) => handleFieldChange('boatId', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  >
                    {BOATS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} — {lang === 'vi' ? b.loc.vi : b.loc.en} ({getPriceFormat(b.price)} {lang === 'vi' ? b.unit.vi : b.unit.en})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pickup/Installation location */}
                <div className="fld flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Địa bàn lắp đặt khuyến nghị' : 'Recommended Install Zone'}
                  </label>
                  <input
                    type="text"
                    value={lang === 'vi' ? activeBoat.loc.vi : activeBoat.loc.en}
                    disabled
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper-2)] text-[var(--ink-soft)] cursor-not-allowed font-medium"
                  />
                </div>

                {/* Scope size / scale modules */}
                <div className="fld flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Số phân đoạn đầu tư / Quy mô (m2)' : 'Proposed Units / Size scale (sqm)'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={booking.guests}
                    onChange={(e) => handleFieldChange('guests', parseInt(e.target.value) || 1)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  />
                </div>

                {/* Target starting date */}
                <div className="fld flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Thời gian mong muốn khởi công' : 'Expected Handover Target'}
                  </label>
                  <input
                    type="date"
                    value={booking.date}
                    onChange={(e) => handleFieldChange('date', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  />
                </div>

                {/* Target starting time session */}
                <div className="fld flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Giờ đón tiếp khảo sát thực địa' : 'Preferred Survey Consultation Time'}
                  </label>
                  <input
                    type="time"
                    value={booking.time}
                    onChange={(e) => handleFieldChange('time', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  />
                </div>

                {/* Occasion button choices */}
                <div className="fld full md:col-span-2 flex flex-col gap-2 mt-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)] mb-1">
                    {lang === 'vi' ? 'Đối tượng công trình / Lĩnh vực ứng dụng' : 'Target Market Segment / Application'}
                  </label>
                  <div className="choice flex flex-wrap gap-[10px]">
                    {occasions.map((o) => {
                      const value = o.vi;
                      const isSelected = booking.occasion === value;
                      return (
                        <button
                          key={o.vi}
                          type="button"
                          onClick={() => handleFieldChange('occasion', value)}
                          className={`px-4 py-[11px] border rounded transition-colors text-[13.5px] font-semibold cursor-pointer ${
                            isSelected
                              ? 'bg-[var(--accent)] bg-opacity-20 border-[var(--accent)] text-[var(--ink)]'
                              : 'bg-[var(--paper-2)] border-[var(--line)] hover:border-[var(--ink-soft)] text-[var(--ink-soft)]'
                          }`}
                        >
                          {lang === 'vi' ? o.vi : o.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 Content: Fabrication Grade & Reinforcements */}
            {booking.step === 1 && (
              <div className="flex flex-col gap-8">
                
                {/* Service Package selection */}
                <div className="fld flex flex-col gap-3">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Tiêu chuẩn Cơ khí & Công nghệ đóng Module' : 'Structural Fabrication Class'}
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {SERVICE_PACKAGES.map((pkg, idx) => {
                      const isSelected = booking.pkgIndex === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleFieldChange('pkgIndex', idx)}
                          className={`p-4 border rounded text-left transition-all flex flex-col gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-[var(--accent)] bg-opacity-20 border-[var(--accent)] text-[var(--ink)] shadow-sm'
                              : 'bg-[var(--paper-2)] border-[var(--line)] hover:border-[var(--ink-soft)]'
                          }`}
                        >
                          <span className="font-bold text-[14.5px] text-[var(--accent-deep)] flex items-center justify-between w-full leading-snug">
                            {pkg.name[lang]}
                            {isSelected && <Check size={16} />}
                          </span>
                          <span className="text-[11px] uppercase tracking-wider text-[var(--ink-mute)] font-semibold leading-none">
                            {idx === 0
                              ? `X1.0 ${lang === 'vi' ? 'Tiêu chuẩn' : 'Base Rate'}`
                              : `X${pkg.mult} ${lang === 'vi' ? 'Hệ số' : 'Multiplier'}`}
                          </span>
                          <span className="text-[12px] text-[var(--ink-soft)] leading-normal mt-1 block">
                            {pkg.desc[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Addon Choice list */}
                <div className="fld flex flex-col gap-3">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Mô-đun và công nghệ gia cố tùy chọn (không bắt buộc)' : 'Advanced Engineering Upgrades (Optional)'}
                  </label>
                  
                  <div className="flex flex-col gap-2">
                    {ADDONS.map((a) => {
                      const isSelected = booking.selectedAddons.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => toggleAddon(a.id)}
                          className={`p-4 border rounded text-left transition-colors flex items-center justify-between cursor-pointer w-full leading-none font-sans ${
                            isSelected
                              ? 'bg-[var(--accent)] bg-opacity-15 border-[var(--accent)] text-[var(--ink)]'
                              : 'bg-[var(--paper-2)] border-[var(--line)] hover:border-[var(--ink-soft)]'
                          }`}
                        >
                          <span className="font-semibold text-[14px]">
                            {lang === 'vi' ? a.vi : a.en}
                          </span>
                          <span className="text-[13.5px] font-bold text-[var(--accent-deep)] flex items-center gap-[10px]">
                            + {getPriceFormat(a.price)}
                            <span className={`w-5 h-5 rounded-full border border-[var(--line)] flex items-center justify-center transition-colors ${
                              isSelected ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]' : 'bg-transparent'
                            }`}>
                              {isSelected && <Check size={12} strokeWidth={3} />}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 Content: Inquirer contact verification */}
            {booking.step === 2 && (
              <div className="fgrid grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full name */}
                <div className="fld flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Họ và tên người đại diện' : 'Representative Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'vi' ? 'Nguyễn Văn A' : 'Your first & last name'}
                    value={booking.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  />
                </div>

                {/* Telephone */}
                <div className="fld flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Số điện thoại của doanh nghiệp / cá nhân' : 'Phone Number'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="09xx xxx xxx"
                    value={booking.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  />
                </div>

                {/* Email address */}
                <div className="fld full md:col-span-2 flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Địa chỉ Email doanh nghiệp / liên hệ' : 'Corporate Email Address'}
                  </label>
                  <input
                    type="email"
                    placeholder="you@corporate.com"
                    value={booking.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)]"
                  />
                </div>

                {/* Notes and extra requirements */}
                <div className="fld full md:col-span-2 flex flex-col gap-2">
                  <label className="text-[12.5px] uppercase font-semibold tracking-wider text-[var(--ink-mute)]">
                    {lang === 'vi' ? 'Yêu cầu riêng về địa chất, độ bồi lắng & luồng lạch bờ bãi' : 'Hydrographic & Geological Technical Details'}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={
                      lang === 'vi'
                        ? 'Hãy mô tả chi tiết độ dốc sông bè, vận tốc dòng chảy, độ bồi lắng, nguy cơ sạt lở hoặc yêu cầu đặc biệt về pháp lý bến bãi...'
                        : 'Please describe sediment rates, tide fluctuations, riverbed profiles, waterfront width or specific regulatory permits needed...'
                    }
                    value={booking.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    className="field font-sans w-full p-3 border border-[var(--line)] rounded bg-[var(--paper)] resize-none"
                  />
                </div>
              </div>
            )}

            {/* Stepper Wizard Actions */}
            <div className="flex gap-4 items-center justify-start mt-8 pt-6 border-t border-[var(--line-soft)]">
              {booking.step > 0 && (
                <button
                  type="button"
                  onClick={() => handleFieldChange('step', booking.step - 1)}
                  className="btn ghost flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  <ChevronLeft size={16} />
                  {lang === 'vi' ? 'Quay lại' : 'Back'}
                </button>
              )}
              
              {booking.step < 2 ? (
                <button
                  type="button"
                  onClick={() => handleFieldChange('step', booking.step + 1)}
                  className="btn flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  {lang === 'vi' ? 'Tiếp tục' : 'Continue'}
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="btn flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  {lang === 'vi' ? 'Gửi yêu cầu Khảo sát & Tư vấn' : 'Submit Consultation Request'}
                  <CheckSquareIcon />
                </button>
              )}
            </div>
          </div>

          {/* Estimates sticky Sidebar Summary Panel (Right) */}
          <div className="summary bg-[var(--paper-2)] border border-[var(--line)] rounded-lg p-6 lg:p-8 shadow-md sticky top-[100px] flex flex-col">
            <div
              className="w-full h-[140px] rounded mb-5 bg-cover bg-center bg-gray-100"
              style={{ backgroundImage: `url(${imagesPH[activeBoat.ph]})` }}
            />
            <h3 className="title-h3 mb-1 text-[22px]">{activeBoat.name}</h3>
            <div className="text-[12px] uppercase font-bold tracking-wider text-[var(--accent-deep)] mb-6">
              {lang === 'vi' ? activeBoat.loc.vi : activeBoat.loc.en}
            </div>

            {/* Date line item */}
            <div className="srow flex justify-between items-center py-3 border-b border-[var(--line-soft)] text-[14px]">
              <span className="text-[var(--ink-mute)] font-medium">
                {lang === 'vi' ? 'Tiến độ mong muốn' : 'Target Timeline'}
              </span>
              <span className="font-semibold text-right max-w-[18ch] truncate">
                {formatDepartureDate()}
              </span>
            </div>

            {/* Guests count */}
            <div className="srow flex justify-between items-center py-3 border-b border-[var(--line-soft)] text-[14px]">
              <span className="text-[var(--ink-mute)] font-medium">
                {lang === 'vi' ? 'Quy mô cấu kiện (m2)' : 'Design Scale (sqm)'}
              </span>
              <span className="font-semibold">{booking.guests}</span>
            </div>

            {/* Occasion indicator */}
            <div className="srow flex justify-between items-center py-3 border-b border-[var(--line-soft)] text-[14px]">
              <span className="text-[var(--ink-mute)] font-medium">
                {lang === 'vi' ? 'Phân khúc ứng dụng' : 'Target Segment'}
              </span>
              <span className="font-semibold truncate max-w-[18ch]">
                {booking.occasion}
              </span>
            </div>

            {/* Selected Service Package tier */}
            <div className="srow flex justify-between items-center py-3 border-b border-[var(--line-soft)] text-[14px]">
              <span className="text-[var(--ink-mute)] font-medium">
                {lang === 'vi' ? 'Tiêu chuẩn vật liệu' : 'Material Class'}
              </span>
              <span className="font-semibold">
                {SERVICE_PACKAGES[booking.pkgIndex].name[lang]}
              </span>
            </div>

            {/* Selected Addons indicators */}
            {booking.selectedAddons.length > 0 && (
              <div className="srow flex justify-between items-center py-3 border-b border-[var(--line-soft)] text-[14px]">
                <span className="text-[var(--ink-mute)] font-medium">
                  {lang === 'vi' ? 'Mô-đun phụ trợ thêm' : 'Upgrades Added'}
                </span>
                <span className="font-semibold text-[13.5px] text-[var(--accent-deep)]">
                  {booking.selectedAddons.length} {lang === 'vi' ? 'hạng mục' : 'modules'}
                </span>
              </div>
            )}

            {/* Dynamic totals summary */}
            <div className="srow total flex justify-between items-end pt-6 mt-4">
              <span className="text-[15px] font-sans font-semibold tracking-wider text-[var(--ink-soft)] uppercase text-left self-end pb-1 inline-block">
                {lang === 'vi' ? 'Báo giá sơ bộ' : 'Est. Investment'}
              </span>
              <span className="text-right flex flex-col">
                <span className="font-display font-medium text-[32px] md:text-[38px] leading-none text-[var(--ink)] block">
                  {getPriceFormat(calculateTotal())}
                </span>
                <span className="text-[12px] text-[var(--ink-mute)] mt-1 block">
                  {lang === 'vi' ? 'Đã bao gồm thiết kế sơ bộ 2D CAD' : 'Includes primary 2D layout drafting'}
                </span>
              </span>
            </div>

            <p className="text-[12px] leading-relaxed text-[var(--ink-mute)] text-center mt-6 pt-4 border-t border-[var(--line-soft)] italic">
              {lang === 'vi'
                ? '*Báo giá chính thức sẽ được chốt sau khi nhân viên khảo sát luồng lạch địa chất trực tiếp. Giang Marine bảo hành kết cấu khung gầm 10 năm.'
                : '*Indicative estimate. Exact proposal is locked post site-survey. Giang Marine provides 10-year chassis frame warranty.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Icon helper components
function CheckSquareIcon() {
  return (
    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  );
}
