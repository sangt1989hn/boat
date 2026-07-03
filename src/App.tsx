import React, { useState, useEffect } from 'react';
import { ActiveView, ThemePreset, HeroPreset, FontPreset } from './types';
import { BOATS } from './data';
import { Check } from 'lucide-react';

// Modular Custom Components
import Header from './components/Header';
import Footer from './components/Footer';
import DesignStudio from './components/DesignStudio';
import Hero from './components/Hero';
import FleetGrid from './components/FleetGrid';
import BoatDetail from './components/BoatDetail';
import BookingForm from './components/BookingForm';

export default function App() {
  // Global State Managers
  const [lang, setLang] = useState<'vi' | 'en'>('vi');
  const [theme, setTheme] = useState<ThemePreset>('midnight');
  const [heroLayout, setHeroLayout] = useState<HeroPreset>('bleed');
  const [font, setFont] = useState<FontPreset>('cormorant');

  // Active View State Routing
  const [activeView, setView] = useState<ActiveView>('home');
  const [selectedBoatId, setSelectedBoatId] = useState<string | null>(null);
  const [preselectedBoatId, setPreselectedBoatId] = useState<string | null>(null);

  // Initialize design configurations from client side LocalStorage
  useEffect(() => {
    const cachedTheme = localStorage.getItem('gb-theme') as ThemePreset;
    const cachedHero = localStorage.getItem('gb-hero') as HeroPreset;
    const cachedFont = localStorage.getItem('gb-font') as FontPreset;
    const cachedLang = localStorage.getItem('gb-lang') as 'vi' | 'en';

    if (cachedTheme) {
      setTheme(cachedTheme);
      document.documentElement.setAttribute('data-theme', cachedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'midnight');
    }

    if (cachedHero) {
      setHeroLayout(cachedHero);
      document.documentElement.setAttribute('data-hero', cachedHero);
    } else {
      document.documentElement.setAttribute('data-hero', 'bleed');
    }

    if (cachedFont) {
      setFont(cachedFont);
      document.documentElement.setAttribute('data-font', cachedFont);
    } else {
      document.documentElement.setAttribute('data-font', 'cormorant');
    }

    if (cachedLang) {
      setLang(cachedLang);
      document.documentElement.setAttribute('lang', cachedLang);
    } else {
      document.documentElement.setAttribute('lang', 'vi');
    }
  }, []);

  // Format currencies correctly
  const getPriceFormat = (v: number) => {
    if (lang === 'en') {
      return v >= 1 ? `${v % 1 === 0 ? v : v.toFixed(1)}M₫` : `${(v * 1000).toFixed(0)}k₫`;
    }
    const n = v * 1000000;
    return `${n.toLocaleString('vi-VN')}đ`;
  };

  // Navigations or footer triggers mapping back to listings filters
  const handleFeaturedCardClick = (id: string) => {
    setSelectedBoatId(id);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePricePackageRedirect = (type: string) => {
    setView('fleet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter out top 6 high-contrast boats for homepage sliders
  const featuredBoats = BOATS.filter((b) =>
    ['modern-dock-hd', 'wooden-boardwalk', 'resort-villa-60', 'resort-pool-deck', 'chef-restaurant', 'beach-expander'].includes(b.id)
  );

  const imagesPH = [
    '/assets/ph-ocean-deep.svg',
    '/assets/ph-ocean-mist.svg',
    '/assets/ph-sand.svg',
    '/assets/ph-dusk.svg',
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
      
      {/* 1. Header Toolbar */}
      <Header
        lang={lang}
        setLang={setLang}
        activeView={activeView}
        setView={setView}
        setSelectBoatId={setSelectedBoatId}
      />

      {/* 2. Main Body App Layout States */}
      <main className="flex-grow">
        
        {/* VIEW A: HOMEPAGE SCREEN */}
        {activeView === 'home' && (
          <div className="animate-fade-in">
            {/* Elegant configurable Hero banner */}
            <Hero lang={lang} heroLayout={heroLayout} setView={setView} />

            {/* SERVICES SUMMARY SLATE */}
            <section className="section bg-[var(--paper)] text-[var(--ink)] dark:bg-[var(--ink)] py-16 md:py-24">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans">
                <div className="eyebrow-row flex justify-between items-baseline flex-wrap gap-6 mb-12">
                  <div className="max-w-[450px]">
                    <span className="kicker">
                      {lang === 'vi' ? 'Giải pháp chuyên dụng' : 'Specialized Floating Solutions'}
                    </span>
                    <h2 className="title-h2 mt-4 text-[26px] md:text-[36px]">
                      {lang === 'vi' ? 'Giải pháp không gian nổi toàn diện' : 'Comprehensive structures for water surfaces'}
                    </h2>
                  </div>
                  <p className="description text-[15px] md:text-[17px] text-[var(--ink-soft)] font-light max-w-[42ch]">
                    {lang === 'vi'
                      ? 'Nâng tầm dải bờ sảnh nước nhàn rỗi cho Resort, Khách sạn bờ biển, Nhà hàng ven sông bằng kết cấu hợp kim nhôm và phao bê tông tính năng cao.'
                      : 'Unlocking unused shorelines for B2B Resorts, Coastal Hotels, and Waterfront Restaurants with marine alloy and advanced concrete hulls.'}
                  </p>
                </div>

                {/* 5 Service Tiers Bento Block Grid */}
                <div className="svc-grid grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[var(--line)] border border-[var(--line)] overflow-hidden rounded">
                  
                  {/* Service 1 */}
                  <div className="svc bg-[var(--paper-2)] p-8 flex flex-col justify-between hover:bg-[var(--ink)] hover:text-[var(--on-dark)] group transition-all duration-300 min-h-[220px]">
                    <div className="flex justify-between items-start">
                      <span className="text-[12px] font-sans font-bold tracking-widest text-[var(--ink-mute)] group-hover:text-[var(--on-dark-mute)]">01</span>
                      <svg className="w-8 h-8 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="title-h3 text-[22px] font-medium leading-none mb-2">
                        {lang === 'vi' ? 'Bến & Cầu cảng nổi' : 'Marina Alloy Docks'}
                      </h3>
                      <p className="text-[13.5px] text-[var(--ink-soft)] group-hover:text-[var(--on-dark-mute)] leading-relaxed m-0 font-light">
                        {lang === 'vi'
                          ? 'Bến cặp tàu tiêu chuẩn hợp kim nhôm hàng hải chống rỉ sét dứt điểm sóng bão đại dương.'
                          : 'Heavy-payload marine alloy boat berths and finger piers built to stay corrosive-free.'}
                      </p>
                    </div>
                  </div>

                  {/* Service 2 */}
                  <div className="svc bg-[var(--paper-2)] p-8 flex flex-col justify-between hover:bg-[var(--ink)] hover:text-[var(--on-dark)] group transition-all duration-300 min-h-[220px]">
                    <div className="flex justify-between items-start">
                      <span className="text-[12px] font-sans font-bold tracking-widest text-[var(--ink-mute)] group-hover:text-[var(--on-dark-mute)]">02</span>
                      <svg className="w-8 h-8 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="title-h3 text-[22px] font-medium leading-none mb-2">
                        {lang === 'vi' ? 'Resort Bungalow nước' : 'Floating Resort Bungalows'}
                      </h3>
                      <p className="text-[13.5px] text-[var(--ink-soft)] group-hover:text-[var(--on-dark-mute)] leading-relaxed m-0 font-light">
                        {lang === 'vi'
                          ? 'Mở rộng quỹ phòng nghỉ dưỡng đẳng cấp mộc mạc trên nước, tích hợp tự hoại sinh học.'
                          : 'Premium timber-framed guest villas floating on sea or lake surfaces, fully eco-compliant.'}
                      </p>
                    </div>
                  </div>

                  {/* Service 3 */}
                  <div className="svc bg-[var(--paper-2)] p-8 flex flex-col justify-between hover:bg-[var(--ink)] hover:text-[var(--on-dark)] group transition-all duration-300 min-h-[220px]">
                    <div className="flex justify-between items-start">
                      <span className="text-[12px] font-sans font-bold tracking-widest text-[var(--ink-mute)] group-hover:text-[var(--on-dark-mute)]">03</span>
                      <svg className="w-8 h-8 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="title-h3 text-[22px] font-medium leading-none mb-2">
                        {lang === 'vi' ? 'Nhà hàng & F&B nổi' : 'Floating Restaurants'}
                      </h3>
                      <p className="text-[13.5px] text-[var(--ink-soft)] group-hover:text-[var(--on-dark-mute)] leading-relaxed m-0 font-light">
                        {lang === 'vi'
                          ? 'Sàn chịu lực tải siêu nặng I-Beam, vững chãi không rung cho sảnh tiệc, bếp và bể hải sản bơi.'
                          : 'Heavy-payload structural foundations supporting large dining areas, commercial kitchen setups and tanks.'}
                      </p>
                    </div>
                  </div>

                  {/* Service 4 */}
                  <div className="svc bg-[var(--paper-2)] p-8 flex flex-col justify-between hover:bg-[var(--ink)] hover:text-[var(--on-dark)] group transition-all duration-300 min-h-[220px]">
                    <div className="flex justify-between items-start">
                      <span className="text-[12px] font-sans font-bold tracking-widest text-[var(--ink-mute)] group-hover:text-[var(--on-dark-mute)]">04</span>
                      <svg className="w-8 h-8 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="title-h3 text-[22px] font-medium leading-none mb-2">
                        {lang === 'vi' ? 'Bè lồng nuôi thủy sản HDPE' : 'HDPE Aqua Smart Cages'}
                      </h3>
                      <p className="text-[13.5px] text-[var(--ink-soft)] group-hover:text-[var(--on-dark-mute)] leading-relaxed m-0 font-light">
                        {lang === 'vi'
                          ? 'Cụm lồng xoay HDPE đàn hồi tốt dẻo chịu sóng lừng khơi xa cho DN thủy sản.'
                          : 'Resilient and highly flexible marine HDPE cages for advanced modern offshore aquaculture.'}
                      </p>
                    </div>
                  </div>

                  {/* Service 5 */}
                  <div className="svc bg-[var(--paper-2)] p-8 flex flex-col justify-between hover:bg-[var(--ink)] hover:text-[var(--on-dark)] group transition-all duration-300 min-h-[220px]">
                    <div className="flex justify-between items-start">
                      <span className="text-[12px] font-sans font-bold tracking-widest text-[var(--ink-mute)] group-hover:text-[var(--on-dark-mute)]">05</span>
                      <svg className="w-8 h-8 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="title-h3 text-[22px] font-medium leading-none mb-2">
                        {lang === 'vi' ? 'Đê ngăn sóng & Quảng trường' : 'Breakwater & Plazas'}
                      </h3>
                      <p className="text-[13.5px] text-[var(--ink-soft)] group-hover:text-[var(--on-dark-mute)] leading-relaxed m-0 font-light">
                        {lang === 'vi'
                          ? 'Đập nổi triệt tiêu 70% sóng vỡ bờ bảo vệ Resort, kết hợp sảnh tản bộ sang trọng.'
                          : 'Innovative breakwater systems reducing incoming swells to protect beaches & eco walkways.'}
                      </p>
                    </div>
                  </div>

                  {/* Service 6: CTA Link to Fleet page list */}
                  <div
                    onClick={() => {
                      setView('fleet');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="svc p-8 cursor-pointer bg-[var(--ink)] text-[var(--on-dark)] flex flex-col justify-between hover:brightness-110 transition-all duration-300"
                  >
                    <span className="kicker center text-[var(--accent)]">
                      {lang === 'vi' ? 'XEM HOÀN TOÀN CÔNG TRÌNH NỔI' : 'BROWSE WATER SOLUTIONS'}
                    </span>
                    <div>
                      <h3 className="title-h3 text-[24px] text-white font-medium leading-tight">
                        {lang === 'vi'
                          ? 'Duyệt mười dòng sản phẩm nổi bật'
                          : 'Learn specs of ten specialized structures'}
                      </h3>
                      <span className="text-[var(--accent)] font-semibold text-[13.5px] mt-4 inline-flex items-center gap-2">
                        {lang === 'vi' ? 'Tiến vào catalogue' : 'Launch list catalog'} →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CURATED FEATURED BOATS LAYOUT */}
            <section className="section bg-[var(--paper-2)] py-16 md:py-24 border-y border-[var(--line-soft)]">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans">
                <div className="eyebrow-row flex justify-between items-baseline flex-wrap gap-4 mb-10">
                  <div>
                    <span className="kicker">
                      {lang === 'vi' ? 'Tuyển chọn đặc sắc' : 'Vessels in Highlight'}
                    </span>
                    <h2 className="title-h2 mt-4">
                      {lang === 'vi' ? 'Những chiếc đang được yêu thích' : 'Popular luxury charters in demand'}
                    </h2>
                  </div>
                  <button
                    onClick={() => setView('fleet')}
                    className="link-arrow cursor-pointer font-sans text-[var(--accent-deep)]"
                  >
                    {lang === 'vi' ? 'Xem toàn bộ phong phú' : 'Browse whole collection'} →
                  </button>
                </div>

                {/* Grid 6 Featured Boats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {featuredBoats.map((b) => (
                    <div
                      key={b.id}
                      onClick={() => handleFeaturedCardClick(b.id)}
                      className="boat hover:translate-y-[-6px] hover:shadow-2xl transition-all duration-300 rounded border border-[var(--line-soft)] bg-[var(--paper-2)] overflow-hidden cursor-pointer flex flex-col"
                    >
                      <div
                        className="w-full aspect-[4/3] bg-cover bg-center"
                        style={{ backgroundImage: `url(${imagesPH[b.ph]})` }}
                      >
                        {b.tag && b.tag[lang] && (
                          <span className="boat-tag absolute top-3 left-3 bg-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-full uppercase scale-90">
                            {b.tag[lang]}
                          </span>
                        )}
                      </div>
                      <div className="p-5 flex flex-col gap-3 flex-grow text-left font-sans">
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-[var(--accent-deep)]">
                          {lang === 'vi' ? b.type === 'dock' ? 'Bến bãi nổi' : b.type === 'resort' ? 'Villas Resort nổi' : b.type === 'restaurant' ? 'Nhà hàng nổi' : b.type === 'farming' ? 'Bè nuôi thủy sản' : 'BĐS ven thủy' : b.type} ·{' '}
                          {lang === 'vi' ? b.loc.vi : b.loc.en}
                        </span>
                        <h3 className="title-h3 text-[19px] py-1 text-[var(--ink)] font-display">{b.name}</h3>
                        <div className="text-[13px] text-[var(--ink-soft)]">
                          {lang === 'vi' ? b.type === 'farming' || b.type === 'dock' ? `${b.cap} tấn tải trọng` : `Sức chở ${b.cap} khách tối đa` : `Capacity ${b.cap}`} · {b.len} · {b.cabin}
                        </div>
                        <div className="pt-3 border-t border-[rgba(0,0,0,0.06)] mt-auto flex items-baseline justify-between gap-2">
                          <div>
                            <span className="text-[21px] font-display font-medium text-[var(--ink)]">
                              {getPriceFormat(b.price)}
                            </span>
                            <span className="text-[11px] text-[var(--ink-mute)] block mt-[-2px]">
                              {lang === 'vi' ? 'từ' : 'from'} {lang === 'vi' ? b.unit.vi : b.unit.en}
                            </span>
                          </div>
                          <span className="text-[var(--accent-deep)] font-semibold text-[13px] inline-flex items-center gap-1">
                            {lang === 'vi' ? 'Chi tiết' : 'Details'} →
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* COMPANY CREDENTIALS / HISTORY */}
            <section id="about" className="section bg-[var(--ink)] text-[var(--on-dark)] py-20">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="flex flex-col gap-4">
                    <span className="kicker">
                      {lang === 'vi' ? 'Tôn chỉ Giang Marine' : 'ENGINEERING PHILOSOPHY'}
                    </span>
                    <h2 className="title-h1 text-white text-balance leading-tight">
                      {lang === 'vi' ? 'Kiến tạo kết cấu nổi bền vững hơn nửa thế kỷ trên làn nước.' : 'Engineering structures designed to stand for over half a century.'}
                    </h2>
                  </div>
                  <p className="lede text-[16px] md:text-[18px] text-[var(--on-dark-mute)] leading-relaxed font-light pl-0 md:pl-6 border-l-0 md:border-l border-[rgba(244,238,226,0.16)]">
                    {lang === 'vi'
                      ? 'Khởi hành từ khát vọng giải quyết bài toán sạt lở bờ bãi, ngập lụt xói mòn và nước biển dâng, Giang Marine cung cấp giải pháp hợp kim nhôm hàng hải 5083 nhập khẩu và dầm bê tông cốt sợi thủy tinh vĩnh cửu, tối ưu hóa thương mại dải mặt nước tĩnh.'
                      : 'Solving coastal erosion and sea level rise, Giang Marine provides marine-grade alloy 5083 floating frames and high-performance fiber reinforced concrete hulls, unlocking true commercial potentials of waterfront profiles.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-[rgba(244,238,226,0.1)] text-left">
                  <div>
                    <h3 className="font-display text-[42px] font-medium text-[var(--accent)]">12</h3>
                    <p className="text-[12.5px] tracking-wider text-[var(--on-dark-mute)] uppercase font-semibold mt-1">
                      {lang === 'vi' ? 'Năm thâm niên' : 'Years Experience'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-[42px] font-medium text-[var(--accent)]">50+</h3>
                    <p className="text-[12.5px] tracking-wider text-[var(--on-dark-mute)] uppercase font-semibold mt-1">
                      {lang === 'vi' ? 'Công trình bàn giao' : 'Completed structures'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-[42px] font-medium text-[var(--accent)]">10 Năm</h3>
                    <p className="text-[12.5px] tracking-wider text-[var(--on-dark-mute)] uppercase font-semibold mt-1">
                      {lang === 'vi' ? 'Bảo hành khung gầm' : 'Chassis Warranty'}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-[42px] font-medium text-[var(--accent)]">100%</h3>
                    <p className="text-[12.5px] tracking-wider text-[var(--on-dark-mute)] uppercase font-semibold mt-1">
                      {lang === 'vi' ? 'Hợp kim nhôm 5083' : 'Marine Alloy 5083'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* LOCATION DESTINATIONS GRID */}
            <section id="destinations" className="section bg-[var(--paper)] text-[var(--ink)] py-16 md:py-24">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans">
                <div className="eyebrow-row flex justify-between items-baseline flex-wrap gap-4 mb-10">
                  <div className="max-w-[450px]">
                    <span className="kicker">
                      {lang === 'vi' ? 'Quần đảo kỳ quan' : 'Charter Destinations'}
                    </span>
                    <h2 className="title-h2 mt-4 text-[26px] md:text-[36px]">
                      {lang === 'vi' ? 'Sáu vùng biển vịnh say đắm lòng người' : 'Moored points on your customized routes'}
                    </h2>
                  </div>
                  <button
                    onClick={() => setView('fleet')}
                    className="link-arrow cursor-pointer font-sans text-[var(--accent-deep)]"
                  >
                    {lang === 'vi' ? 'Xem các bến du thuyền' : 'Check moor terminals'} →
                  </button>
                </div>

                {/* Bento Grid Gallery for Locations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Dest 1 */}
                  <div
                    onClick={() => setView('fleet')}
                    className="group relative cursor-pointer aspect-[3/4] rounded overflow-hidden shadow-sm"
                  >
                    <div className="absolute inset-0 bg-cover bg-center bg-[url('/assets/ph-ocean-deep.svg')] group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,30,39,0.85)] via-[rgba(12,30,39,0.2)] to-transparent z-10" />
                    <div className="absolute bottom-5 left-5 z-20 text-white text-left">
                      <span className="text-[11px] tracking-wider uppercase opacity-80 block mb-1">
                        {lang === 'vi' ? 'Quảng Ninh' : 'Wonder Of World'}
                      </span>
                      <b className="title-h3 text-[22px] font-medium leading-none block">
                        Hạ Long · Vịnh Lan Hạ
                      </b>
                    </div>
                  </div>

                  {/* Dest 2 */}
                  <div
                    onClick={() => setView('fleet')}
                    className="group relative cursor-pointer aspect-[3/4] rounded overflow-hidden shadow-sm"
                  >
                    <div className="absolute inset-0 bg-cover bg-center bg-[url('/assets/ph-dusk.svg')] group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,30,39,0.85)] via-[rgba(12,30,39,0.2)] to-transparent z-10" />
                    <div className="absolute bottom-5 left-5 z-20 text-white text-left">
                      <span className="text-[11px] tracking-wider uppercase opacity-80 block mb-1">
                        {lang === 'vi' ? 'Sài Gòn' : 'Riverfront Lounge'}
                      </span>
                      <b className="title-h3 text-[22px] font-medium leading-none block">
                        Sông Sài Gòn · Đống Đa
                      </b>
                    </div>
                  </div>

                  {/* Dest 3 */}
                  <div
                    onClick={() => setView('fleet')}
                    className="group relative cursor-pointer aspect-[3/4] rounded overflow-hidden shadow-sm md:col-span-2 md:aspect-auto"
                  >
                    <div className="absolute inset-0 bg-cover bg-center bg-[url('/assets/ph-ocean-mist.svg')] group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,30,39,0.85)] via-[rgba(12,30,39,0.2)] to-transparent z-10" />
                    <div className="absolute bottom-5 left-5 z-20 text-white text-left">
                      <span className="text-[11px] tracking-wider uppercase opacity-80 block mb-1">
                        {lang === 'vi' ? 'Nha Trang · Khánh Hòa' : 'Pristine Scuba Coral'}
                      </span>
                      <b className="title-h3 text-[22px] font-medium leading-none block">
                        Hòn Tằm · Vịnh Vân Phong
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* HOW IT WORKS PROCESS STEPS */}
            <section className="section bg-[var(--sand)] text-[var(--ink)] py-16 md:py-20 border-y border-[var(--line-soft)]">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans">
                <span className="kicker justify-center mx-auto text-center center block mb-3">
                  {lang === 'vi' ? 'Bàn giao chìa khóa nước' : 'B2B COOPERATION WORKFLOW'}
                </span>
                <h2 className="title-h2 text-center text-[26px] md:text-[34px] mb-12">
                  {lang === 'vi' ? 'Hiện thực hóa không gian nổi trong 4 bước' : 'Bring your water project online in 4 steps'}
                </h2>

                <div className="steps grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="step flex flex-col items-start text-left">
                    <span className="num font-display text-[54px] font-medium text-[var(--accent)] leading-none mb-3 block">01</span>
                    <h3 className="title-h3 text-[19px] font-bold leading-normal mb-2">{lang === 'vi' ? 'Khảo sát thực địa' : 'Hydrographic Site Survey'}</h3>
                    <p className="text-[14px] text-[var(--ink-soft)] font-light leading-relaxed m-0">{lang === 'vi' ? 'Đo đạc trắc địa dòng chảy, tốc độ nước và biên độ dao động thủy triều cực trị.' : 'Engineers inspect current speeds, bathymetry profile, and extreme tidal shift waves.'}</p>
                  </div>
                  <div className="step flex flex-col items-start text-left">
                    <span className="num font-display text-[54px] font-medium text-[var(--accent)] leading-none mb-3 block">02</span>
                    <h3 className="title-h3 text-[19px] font-bold leading-normal mb-2">{lang === 'vi' ? 'Thiết kế & Tính lực nổi' : 'Buoyancy & Load Design'}</h3>
                    <p className="text-[14px] text-[var(--ink-soft)] font-light leading-relaxed m-0">{lang === 'vi' ? 'Mô phỏng 3D phân bổ tải tĩnh/động trọng tải nổi theo mét vuông khắt khe.' : 'Calculate dynamic/static load indexes and blueprint the modular marine aluminum frames.'}</p>
                  </div>
                  <div className="step flex flex-col items-start text-left">
                    <span className="num font-display text-[54px] font-medium text-[var(--accent)] leading-none mb-3 block">03</span>
                    <h3 className="title-h3 text-[19px] font-bold leading-normal mb-2">{lang === 'vi' ? 'Gia công chế tạo' : 'Modular Fabrication'}</h3>
                    <p className="text-[14px] text-[var(--ink-soft)] font-light leading-relaxed m-0">{lang === 'vi' ? 'Lắp ghép liên kết dầm, hàn hợp kim 5083 và đổ phao EPS khép kín tại nhà xưởng.' : 'Manufacture of high-integrity alloy weldments and concrete-wrapped flotation in-shop.'}</p>
                  </div>
                  <div className="step flex flex-col items-start text-left">
                    <span className="num font-display text-[54px] font-medium text-[var(--accent)] leading-none mb-3 block">04</span>
                    <h3 className="title-h3 text-[19px] font-bold leading-normal mb-2">{lang === 'vi' ? 'Neo cọc & Bàn giao' : 'Anchoring & Commission'}</h3>
                    <p className="text-[14px] text-[var(--ink-soft)] font-light leading-relaxed m-0">{lang === 'vi' ? 'Thợ lặn kỹ thuật đóng neo gia cố đáy sâu chống bão cấp 12, lắp dải dốc dạo bộ ven bờ.' : 'Marine divers rig heavy piles and self-adjusting swell dumpers. Full handover certified.'}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* PRICING INDICATIVE PACKAGES */}
            <section id="packages" className="section bg-[var(--paper)] text-[var(--ink)] py-16 md:py-24">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans">
                <div className="eyebrow-row flex justify-between items-baseline flex-wrap gap-4 mb-12">
                  <div className="max-w-[450px]">
                    <span className="kicker">
                      {lang === 'vi' ? 'Hạng mục đầu tư sơ bộ' : 'INDICATIVE PROJECT SCALABILITY'}
                    </span>
                    <h2 className="title-h2 mt-4 text-[26px] md:text-[36px]">
                      {lang === 'vi' ? 'Bản phân khúc đầu tư xây dựng' : 'Custom architectural & fabrication packages'}
                    </h2>
                  </div>
                  <p className="text-[14.5px] text-[var(--ink-mute)] font-medium leading-relaxed max-w-[38ch] text-left">
                    {lang === 'vi'
                      ? '*Mức đầu tư định hướng sơ bộ. Đơn giá chính xác được chốt sau khi khảo sát trắc địa thực tế.'
                      : '*Indicative budget guide. Precise quotes are locked upon site bathymetry and current profiling checks.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  {/* Card 1 */}
                  <div className="pkg bg-[var(--paper-2)] border border-[var(--line)] rounded p-8 flex flex-col gap-6 justify-between shadow-sm">
                    <div className="flex flex-col gap-3">
                      <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                        {lang === 'vi' ? 'Thiết kế & Giải pháp 3D' : 'Technical & 3D Drafting'}
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-medium text-[40px] leading-none text-[var(--ink)]">
                          15M₫
                        </span>
                        <span className="text-[13.5px] text-[var(--ink-mute)] font-semibold font-sans">
                          {lang === 'vi' ? '/ dự án' : '/ design'}
                        </span>
                      </div>
                      <p className="text-[13.5px] text-[var(--ink-soft)] font-light leading-relaxed m-0">
                        {lang === 'vi'
                          ? 'Bao gồm đo đạc lòng mặt nước, tính toán phân bổ tải trọng nổi và dựng phối cảnh 3D Resort/F&B.'
                          : 'Hydrographic surveying, buoyancy loading simulations, and photorealistic 3D rendering concepts.'}
                      </p>
                    </div>
                    <ul className="list-none m-0 p-0 flex flex-col gap-3">
                      <li className="text-[13.5px] text-[var(--ink-soft)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Bàn giao bản vẽ CAD 2D/3D đầy đủ' : 'Full CAD engineering models'}
                      </li>
                      <li className="text-[13.5px] text-[var(--ink-soft)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Thuyết minh lực nổi chi tiết' : 'Buoyancy load-bearing profiles'}
                      </li>
                      <li className="text-[13.5px] text-[var(--ink-soft)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Hỗ trợ bản vẽ xin phép cấp nước' : 'Environmental planning drawings'}
                      </li>
                    </ul>
                    <button
                      onClick={() => handlePricePackageRedirect('dock')}
                      className="btn ghost text-[13px] font-bold cursor-pointer font-sans text-center justify-center w-full mt-4"
                    >
                      {lang === 'vi' ? 'Xem quy chuẩn thiết kế' : 'Browse Design Rules'}
                    </button>
                  </div>

                  {/* Card 2: Featured Event */}
                  <div className="pkg bg-[var(--ink)] border border-[var(--ink)] text-[var(--on-dark)] rounded p-8 flex flex-col gap-6 justify-between shadow-lg relative">
                    <div className="absolute top-4 right-4 bg-[var(--accent)] text-[var(--accent-ink)] text-[9px] font-bold tracking-[0.1em] uppercase px-3 py-1 rounded-full">
                      {lang === 'vi' ? 'ĐẶC SẮC' : 'FEATURED BASE'}
                    </div>
                    <div className="flex flex-col gap-3">
                      <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--accent)]">
                        {lang === 'vi' ? 'Sản xuất thô & Chuyển giao' : 'Modular Fabrication'}
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-medium text-[40px] leading-none text-white">
                          280M₫
                        </span>
                        <span className="text-[13.5px] text-[var(--on-dark-mute)] font-semibold font-sans">
                          {lang === 'vi' ? '/ sảnh móng' : '/ starting module'}
                        </span>
                      </div>
                      <p className="text-[13.5px] text-[var(--on-dark-mute)] font-light leading-relaxed m-0">
                        {lang === 'vi'
                          ? 'Hàn gia công mô-đun dầm nhôm hàng hải 5083 chịu mặn, đổ phao đúc nguyên khối chống va đập.'
                          : 'In-shop frame weldments with alloy 5083, heavy-duty flotation blocks and composite wood siding.'}
                      </p>
                    </div>
                    <ul className="list-none m-0 p-0 flex flex-col gap-3">
                      <li className="text-[13.5px] text-[var(--on-dark-mute)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Dầm chống ăn mòn dứt điểm bão biển' : '100% seawater alloy structures'}
                      </li>
                      <li className="text-[13.5px] text-[var(--on-dark-mute)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Đầu tư phao bê tông cốt sợi thủy tinh' : 'Concrete-wrapped float blocks'}
                      </li>
                      <li className="text-[13.5px] text-[var(--on-dark-mute)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Sà lan vận chuyển trực tiếp tận bến' : 'Barge transit direct to project site'}
                      </li>
                    </ul>
                    <button
                      onClick={() => {
                        setView('booking');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="btn text-[13px] font-bold cursor-pointer font-sans text-center justify-center bg-[var(--accent)] text-[var(--accent-ink)] w-full mt-4"
                    >
                      {lang === 'vi' ? 'Yêu cầu báo giá chế tạo' : 'Get Fabrication Quote'}
                    </button>
                  </div>

                  {/* Card 3 */}
                  <div className="pkg bg-[var(--paper-2)] border border-[var(--line)] rounded p-8 flex flex-col gap-6 justify-between shadow-sm">
                    <div className="flex flex-col gap-3">
                      <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                        {lang === 'vi' ? 'Thi công đóng cọc & Neo bão' : 'Turnkey Mooring & Anchoring'}
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-medium text-[40px] leading-none text-[var(--ink)]">
                          520M₫
                        </span>
                        <span className="text-[13.5px] text-[var(--ink-mute)] font-semibold font-sans">
                          {lang === 'vi' ? '/ công trình' : '/ turnkey set'}
                        </span>
                      </div>
                      <p className="text-[13.5px] text-[var(--ink-soft)] font-light leading-relaxed m-0">
                        {lang === 'vi'
                          ? 'Đội thợ thi công đóng neo cọc sâu, liên kết chuỗi xích neo biển giảm dao động thủy triều rủi ro.'
                          : 'Deep underwater steel pile driving, active heavy-chain rigging, and dynamic swell absorbers installation.'}
                      </p>
                    </div>
                    <ul className="list-none m-0 p-0 flex flex-col gap-3">
                      <li className="text-[13.5px] text-[var(--ink-soft)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Hệ neo cắm cọc thép bọc HDPE vĩnh cửu' : 'Heavy steel guide piles anchored'}
                      </li>
                      <li className="text-[13.5px] text-[var(--ink-soft)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Giang Marine bảo hành kết cấu 10 năm' : '10-Year chassis structural warranty'}
                      </li>
                      <li className="text-[13.5px] text-[var(--ink-soft)] flex items-center gap-2">
                        <Check size={14} className="text-[var(--accent)]" /> {lang === 'vi' ? 'Kiểm nghiệm tải trọng an toàn bão lũ' : 'Storm safety and extreme tide clearances'}
                      </li>
                    </ul>
                    <button
                      onClick={() => handlePricePackageRedirect('floating')}
                      className="btn ghost text-[13px] font-bold cursor-pointer font-sans text-center justify-center w-full mt-4"
                    >
                      {lang === 'vi' ? 'Xem dự án thực tế' : 'Check Realized Projects'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* REVIEWS SLATE FEEDBACKS */}
            <section className="section bg-[var(--paper-2)] border-t border-[var(--line-soft)] py-16 md:py-24">
              <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] font-sans">
                <div className="mb-12 text-center max-w-[500px] mx-auto">
                  <span className="kicker justify-center center block mb-3">
                    {lang === 'vi' ? 'Khách hàng chia sẻ' : 'DISTINGUISHED CLIENT STORIES'}
                  </span>
                  <h2 className="title-h2 text-[26px] md:text-[34px]">
                    {lang === 'vi' ? 'Phản hồi từ những thương hiệu lớn' : 'Credentials and satisfaction from guests'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  {/* Rev 1 */}
                  <div className="bg-[var(--paper)] border border-[var(--line-soft)] p-6 md:p-8 rounded flex flex-col justify-between gap-6">
                    <span className="text-[var(--accent)] font-serif text-[24px]">★★★★★</span>
                    <q className="text-[18px] text-[var(--ink)] font-display italic font-medium leading-relaxed block">
                      {lang === 'vi'
                        ? '“Tổ chức sinh nhật kỷ niệm 60 tuổi cho mẹ tôi tại Élite 60 sông Sài Gòn thật sự chu đáo. Đội ngũ Giang Boat phụ vụ rượu vang trắng khui mồi hải sản tuyệt phẩm.”'
                        : '“Organizing my mothers 60th birthday aboard the Elite 60 in Saigon river was flawless. Excellent hosts and white wine pairing boards.”'}
                    </q>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--accent)] bg-opacity-20 flex items-center justify-center text-[var(--accent-deep)] font-semibold text-[13px]">
                        ML
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-bold text-[14px]">Trần Mỹ Linh</span>
                        <span className="text-[11.5px] text-[var(--ink-mute)]">Sài Gòn · Đống Đa</span>
                      </div>
                    </div>
                  </div>

                  {/* Rev 2 */}
                  <div className="bg-[var(--paper)] border border-[var(--line-soft)] p-6 md:p-8 rounded flex flex-col justify-between gap-6">
                    <span className="text-[var(--accent)] font-serif text-[24px]">★★★★★</span>
                    <q className="text-[18px] text-[var(--ink)] font-display italic font-medium leading-relaxed block">
                      {lang === 'vi'
                        ? '“Hai đêm lưu trú tại nhà nổi Sea Pearl giữa lòng vịnh Bái Tử Long là những ngày bình yên quý giá nhất. Khói lam chiều bồng bềnh, câu mực ngắm vách đá.”'
                        : '“Two days mooring on Sea Pearl Floating Villa in Bai Tu Long bay was a paradise dream. Squid hunting and limestone cliffs viewpoints.”'}
                    </q>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--accent)] bg-opacity-20 flex items-center justify-center text-[var(--accent-deep)] font-semibold text-[13px]">
                        JS
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-bold text-[14px]">Mr. James & Sarah</span>
                        <span className="text-[11.5px] text-[var(--ink-mute)]">United Kingdom (Expat)</span>
                      </div>
                    </div>
                  </div>

                  {/* Rev 3 */}
                  <div className="bg-[var(--paper)] border border-[var(--line-soft)] p-6 md:p-8 rounded flex flex-col justify-between gap-6">
                    <span className="text-[var(--accent)] font-serif text-[24px]">★★★★★</span>
                    <q className="text-[18px] text-[var(--ink)] font-display italic font-medium leading-relaxed block">
                      {lang === 'vi'
                        ? '“Buổi Team Building 50 người của chi nhánh FPT Software diễn ra trọn vẹn an toàn trên Celeste 80. Các khâu hồ sơ an toàn sông bến hải đội cấp phép chuẩn nọ.”'
                        : '“A 50-person corporate summit event on Celeste 80 river dock was handled with utter professionalism. Truly premium service.”'}
                    </q>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--accent)] bg-opacity-20 flex items-center justify-center text-[var(--accent-deep)] font-semibold text-[13px]">
                        QB
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-bold text-[14px]">Nguyễn Quốc Bảo</span>
                        <span className="text-[11.5px] text-[var(--ink-mute)]">FPT Software Dev lead</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CALL TO ACTION BOTTOM INVITATION SLATE */}
            <section className="section bg-[var(--accent)] text-[var(--accent-ink)] py-16 md:py-20 text-center">
              <div className="wrap max-w-[800px] mx-auto px-[var(--gut)] font-sans">
                <span className="kicker justify-center center block text-[var(--accent-ink)] opacity-80 mb-3 font-semibold text-[11px]">
                  {lang === 'vi' ? 'Bạn đã sẵn sàng để dạo khơi?' : 'YACHT AVAILABILITY DOCK RESERVED'}
                </span>
                <h2 className="title-h1 text-[28px] md:text-[44px] tracking-tight leading-tight mb-8">
                  {lang === 'vi'
                    ? 'Kể cho chúng tôi nghe về chuyến đi hoàn mộc mơ của bạn.'
                    : 'Tell us about the luxurious day you have in mind.'}
                </h2>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  <button
                    onClick={() => {
                      setView('booking');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn lg solid-ink cursor-pointer hover:scale-[1.02]"
                  >
                    {lang === 'vi' ? 'Tạo ước tính báo giá ngay' : 'Reserve & get quotation'}
                  </button>
                  <a
                    href="tel:0333339595"
                    className="btn lg ghost cursor-pointer text-[var(--accent-ink)] border-[rgba(12,30,39,0.3)] hover:border-[var(--accent-ink)] hover:bg-[rgba(12,30,39,0.04)]"
                  >
                    {lang === 'vi' ? 'Gọi VIP: 0333 339 595' : 'Call Dispatch office'}
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW B: FLEET ARCHIVE LISTINGS SCREEN */}
        {activeView === 'fleet' && (
          <section className="section page-top tight bg-[var(--paper)] text-[var(--ink)] pt-[140px] pb-24">
            <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)]">
              {/* Breadcrumbs */}
              <div className="breadcrumb flex items-center gap-2 text-[13px] text-[var(--ink-mute)] mb-[22px] font-sans">
                <button
                  onClick={() => {
                    setView('home');
                    setSelectedBoatId(null);
                  }}
                  className="hover:text-[var(--ink)] cursor-pointer outline-none"
                >
                  {lang === 'vi' ? 'Trang chủ' : 'Home'}
                </button>
                <span className="sep opacity-50">/</span>
                <span className="text-[var(--ink-soft)] font-medium">
                  {lang === 'vi' ? 'Đội tàu tuyển chọn' : 'Selected Fleet'}
                </span>
              </div>

              {/* Title Section */}
              <div className="eyebrow-row flex justify-between items-baseline flex-wrap gap-4 mb-2">
                <div className="max-w-[480px]">
                  <span className="kicker">
                    {lang === 'vi' ? 'Tuyển chọn chất lượng' : 'THE LUXURY COLLECTION'}
                  </span>
                  <h1 className="title-h1 mt-4 text-[32px] md:text-[46px]">
                    {lang === 'vi' ? 'Chọn con thuyền của bạn' : 'Choose your private vessel'}
                  </h1>
                </div>
                <p className="description text-[15px] md:text-[17px] text-[var(--ink-soft)] font-light max-w-[34ch] text-left">
                  {lang === 'vi'
                    ? 'Du thuyền buồm phong cách Đông Dương phong nhã, hay ca nô PPC Đức lướt sóng nhanh gọn lẹ.'
                    : 'A select catalog of premium catamarans, luxury river speedboats, and timber villas.'}
                </p>
              </div>

              {/* Active list grid filter catalogue */}
              <FleetGrid
                lang={lang}
                setView={setView}
                setSelectBoatId={setSelectedBoatId}
              />
            </div>
          </section>
        )}

        {/* VIEW C: VESSEL DETAIL PAGE */}
        {activeView === 'detail' && selectedBoatId && (
          <div className="animate-fade-in">
            <BoatDetail
              lang={lang}
              boatId={selectedBoatId}
              setView={setView}
              setSelectBoatId={setSelectedBoatId}
              setPreselectedBoatId={setPreselectedBoatId}
            />
          </div>
        )}

        {/* VIEW D: MULTI-STEP BOOKING WIZARD FORM */}
        {activeView === 'booking' && (
          <div className="animate-fade-in">
            <BookingForm
              lang={lang}
              preselectedBoatId={preselectedBoatId}
              setView={setView}
              setSelectBoatId={setSelectedBoatId}
            />
          </div>
        )}
      </main>

      {/* 3. Global Decorative Design Custom Studio, Footer, and Floating FABs */}
      <Footer
        lang={lang}
        setView={setView}
        setSelectBoatId={setSelectedBoatId}
      />

      {/* Design tweaking Equalizer gear button */}
      <DesignStudio
        lang={lang}
        theme={theme}
        setTheme={setTheme}
        hero={heroLayout}
        setHero={setHeroLayout}
        font={font}
        setFont={setFont}
      />

      {/* Right bottom corner floating phone actions */}
      <div className="fab flex flex-col gap-[10px] items-end z-30">
        <a
          href="https://zalo.me/0333339595"
          target="_blank"
          rel="noopener noreferrer"
          className="chat w-12 h-12 rounded-full cursor-pointer bg-[var(--ink)] text-[var(--on-dark)] hover:scale-110 shadow-lg grid place-items-center group"
          aria-label="Direct Zalo chat support link"
        >
          <span className="lbl absolute right-16 scale-90 text-[11.5px] font-sans font-semibold tracking-wider uppercase opacity-0 group-hover:opacity-100 bg-[var(--ink)] text-white px-3 py-1 rounded">
            Zalo chat
          </span>
          <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </a>
        <a
          href="tel:0333339595"
          className="call w-12 h-12 rounded-full cursor-pointer bg-[var(--accent)] text-[var(--accent-ink)] hover:scale-110 shadow-lg grid place-items-center group"
          aria-label="Direct support Call link"
        >
          <span className="lbl absolute right-16 scale-90 text-[11.5px] font-sans font-semibold tracking-wider uppercase opacity-0 group-hover:opacity-100 bg-[var(--ink)] text-white px-3 py-1 rounded">
            {lang === 'vi' ? 'Gọi 0333 339 595' : 'Call Marina coordinator'}
          </span>
          <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
