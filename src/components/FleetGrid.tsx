import React, { useState, useEffect } from 'react';
import { ActiveView, Boat, BoatType } from '../types';
import { BOATS, THEMES } from '../data';
import { Anchor, Users, Compass, Eye, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface FleetGridProps {
  lang: 'vi' | 'en';
  preSelectedCategory?: string | null;
  setView: (v: ActiveView) => void;
  setSelectBoatId: (id: string | null) => void;
}

export default function FleetGrid({
  lang,
  preSelectedCategory,
  setView,
  setSelectBoatId,
}: FleetGridProps) {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [capacityFilter, setCapacityFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('feat');

  // Load category filter from parameters
  useEffect(() => {
    if (preSelectedCategory) {
      setSelectedType(preSelectedCategory);
    }
  }, [preSelectedCategory]);

  const categories = [
    { id: 'all', label: { vi: 'Tất cả giải pháp', en: 'All Solutions' } },
    { id: 'dock', label: { vi: 'Bến nổi & Lối phao', en: 'Docks & Walkways' } },
    { id: 'resort', label: { vi: 'Resort Villa & Bể bơi', en: 'Resort Bungalows' } },
    { id: 'restaurant', label: { vi: 'Nhà hàng nổi', en: 'Waterfront Restos' } },
    { id: 'farming', label: { vi: 'Bè nuôi thủy hải sản', en: 'Smart Aquaculture' } },
    { id: 'developer', label: { vi: 'Phân khu BĐS ven thủy', en: 'Waterfront Projects' } },
  ];

  const getPriceFormat = (v: number) => {
    if (lang === 'en') {
      return v >= 1 ? `${v % 1 === 0 ? v : v.toFixed(1)}M₫` : `${(v * 1000).toFixed(0)}k₫`;
    }
    const n = v * 1000000;
    return `${n.toLocaleString('vi-VN')}đ`;
  };

  // Filter listings
  const filteredBoats = BOATS.filter((b) => {
    const typeMatch = selectedType === 'all' || b.type === selectedType;
    
    let capMatch = true;
    if (capacityFilter === 8) {
      capMatch = b.price < 500;
    } else if (capacityFilter === 20) {
      capMatch = b.price >= 500 && b.price <= 2000;
    } else if (capacityFilter === 100) {
      capMatch = b.price > 2000;
    }

    return typeMatch && capMatch;
  });

  // Sort listings
  const sortedBoats = [...filteredBoats].sort((a, b) => {
    if (sortBy === 'low') return a.price - b.price;
    if (sortBy === 'high') return b.price - a.price;
    if (sortBy === 'cap') return b.cap - a.cap;
    
    // Featured indices order
    const featOrder = [
      'modern-dock-hd',
      'resort-villa-60',
      'resort-pool-deck',
      'chef-restaurant',
      'smart-fish-cage',
      'waterfront-plaza',
      'wooden-boardwalk',
      'cafe-barge',
      'farming-housing',
      'beach-expander'
    ];
    const idxA = featOrder.indexOf(a.id);
    const idxB = featOrder.indexOf(b.id);
    return (idxA !== -1 ? idxA : 99) - (idxB !== -1 ? idxB : 99);
  });

  // PH backgrounds mapping
  const imagesPH = [
    '/assets/ph-ocean-deep.svg',
    '/assets/ph-ocean-mist.svg',
    '/assets/ph-sand.svg',
    '/assets/ph-dusk.svg',
  ];

  return (
    <div className="font-sans">
      {/* Filters Toolbar */}
      <div className="filter flex flex-wrap gap-[10px] items-center p-4 bg-[var(--paper-2)] border border-[var(--line)] rounded-md mb-[22px]">
        {/* Type Filter Chips */}
        <div className="flex flex-wrap gap-2 mr-auto mb-2 md:mb-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedType(cat.id)}
              className={`fchip cursor-pointer py-2 px-4 rounded-full border border-[var(--line)] transition-all text-[13px] font-semibold font-sans leading-none hover:border-[var(--ink-soft)] ${
                selectedType === cat.id
                  ? 'bg-[var(--ink)] border-[var(--ink)] text-[var(--on-dark)]'
                  : 'text-[var(--ink-soft)]'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Capacity Dropdown option select */}
        <div className="fsel relative flex items-center gap-2 mb-2 sm:mb-0">
          <label className="sr-only">Seating limits</label>
          <select
            value={capacityFilter}
            onChange={(e) => setCapacityFilter(parseInt(e.target.value))}
            className="appearance-none font-sans font-semibold text-[13px] py-2 pl-4 pr-8 border border-[var(--line)] rounded-full bg-transparent text-[var(--ink-soft)] outline-none cursor-pointer hover:border-[var(--ink-soft)]"
          >
            <option value={0}>{lang === 'vi' ? 'Suất đầu tư: tất cả' : 'Budget Segment: Any'}</option>
            <option value={8}>{lang === 'vi' ? 'Dưới 500M₫' : 'Under 500M₫'}</option>
            <option value={20}>{lang === 'vi' ? '500M₫ - 2 Tỷ ₫' : '500M - 2B₫'}</option>
            <option value={100}>{lang === 'vi' ? 'Trên 2 Tỷ ₫ (Vĩ mô)' : 'Over 2B₫ (Large-scale)'}</option>
          </select>
          <span className="pointer-events-none absolute right-[14px] top-1/2 transform -translate-y-1/2 text-[10px] opacity-60">▾</span>
        </div>

        {/* Sorting Dropdown option select */}
        <div className="fsel relative flex items-center gap-2">
          <label className="sr-only">Lease order sorts</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none font-sans font-semibold text-[13px] py-2 pl-4 pr-8 border border-[var(--line)] rounded-full bg-transparent text-[var(--ink-soft)] outline-none cursor-pointer hover:border-[var(--ink-soft)]"
          >
            <option value="feat">{lang === 'vi' ? 'Ưu tiên đặc sắc' : 'Featured First'}</option>
            <option value="low">{lang === 'vi' ? 'Đầu tư thấp → cao' : 'Budget: Low to High'}</option>
            <option value="high">{lang === 'vi' ? 'Đầu tư cao → thấp' : 'Budget: High to Low'}</option>
            <option value="cap">{lang === 'vi' ? 'Trọng tải sử dụng lớn' : 'Largest Scale'}</option>
          </select>
          <span className="pointer-events-none absolute right-[14px] top-1/2 transform -translate-y-1/2 text-[10px] opacity-60">▾</span>
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex justify-between items-center mb-6 pl-1 font-sans">
        <span className="result-count text-[13.5px] text-[var(--ink-mute)]">
          <b className="text-[var(--ink)] font-bold">{sortedBoats.length}</b>{' '}
          {lang === 'vi' ? 'thiết kế phù hợp' : 'solutions matching parameters'}
        </span>
      </div>

      {/* Grid listing */}
      {sortedBoats.length > 0 ? (
        <div className="fleet-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in">
          {sortedBoats.map((b) => (
            <div
              key={b.id}
              onClick={() => {
                setSelectBoatId(b.id);
                setView('detail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="boat flex flex-col hover:translate-y-[-6px] hover:shadow-2xl transition-all duration-300 rounded border border-[var(--line-soft)] bg-[var(--paper-2)] overflow-hidden cursor-pointer"
            >
              {/* Media banner */}
              <div
                className="w-full aspect-[4/3] bg-cover bg-center relative"
                style={{ backgroundImage: `url(${imagesPH[b.ph]})` }}
              >
                {b.tag && b.tag[lang] && (
                  <span className="boat-tag absolute top-[14px] left-[14px] bg-[var(--paper-2)] text-[var(--ink)] text-[10px] font-bold tracking-[0.08em] px-[11px] py-[6px] rounded-full uppercase">
                    {b.tag[lang]}
                  </span>
                )}
              </div>

              {/* Specification layout info block */}
              <div className="p-5 flex flex-col gap-[13px] flex-grow">
                <span className="text-[11.5px] uppercase tracking-wider font-semibold text-[var(--accent-deep)] block">
                  {lang === 'vi' ? b.type === 'dock' ? 'Bến & Cầu phao' : b.type === 'resort' ? 'Resort Bungalow & Bể bơi' : b.type === 'restaurant' ? 'Nhà hàng nổi' : b.type === 'farming' ? 'Bè nuôi thủy hải sản' : 'Quy hoạch BĐS nước' : b.type} ·{' '}
                  {lang === 'vi' ? b.loc.vi : b.loc.en}
                </span>

                <h3 className="title-h3 text-[20px] leading-snug text-[var(--ink)]">{b.name}</h3>

                <div className="boat-specs flex flex-col gap-1 text-[13.5px] text-[var(--ink-soft)] mt-1">
                  <span className="flex items-center gap-[6px]">
                    <UsersIcon />
                    {lang === 'vi' ? 'Khả năng chịu tải: ' : 'Load weight: '} {b.cap} {lang === 'vi' ? b.type === 'farming' || b.type === 'dock' ? 'tấn tải' : 'khách đồng thời' : b.type === 'farming' || b.type === 'dock' ? 'ton payload' : 'max capacity'}
                  </span>
                  <span className="flex items-center gap-[6px]">
                    <LengthIcon />
                    {b.len}
                  </span>
                  <span className="flex items-center gap-[6px]">
                    <LayoutIcon />
                    {b.cabin}
                  </span>
                </div>

                {/* Card footer details pricing */}
                <div className="boat-foot pt-4 border-t border-[rgba(0,0,0,0.06)] mt-auto flex items-end justify-between gap-4">
                  <div className="boat-price flex flex-col text-left">
                    <b className="font-display font-medium text-[24px] text-[var(--ink)] leading-none">
                      {getPriceFormat(b.price)}
                    </b>
                    <span className="text-[12px] text-[var(--ink-mute)] mt-[3px]">
                      {lang === 'vi' ? 'suất từ' : 'est starting at'} {lang === 'vi' ? b.unit.vi : b.unit.en}
                    </span>
                  </div>

                  <span className="link-arrow font-sans font-semibold text-[13px] text-[var(--accent-deep)] flex items-center gap-1">
                    {lang === 'vi' ? 'Chi tiết' : 'Details'} →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state text-center py-20 font-sans">
          <h2 className="title-h2 mb-2">
            {lang === 'vi' ? 'Không có thiết kế phù hợp lọc chọn' : 'No matching solutions found'}
          </h2>
          <p className="text-[14.5px] text-[var(--ink-mute)] max-w-[40ch] mx-auto mt-2">
            {lang === 'vi'
              ? 'Hãy điều chỉnh hoặc mở rộng bộ lọc phân khúc kinh phí để duyệt nhiều giải pháp công trình nổi sinh thái.'
              : 'Try easing the budget filtration criteria or project sizes classification.'}
          </p>
        </div>
      )}
    </div>
  );
}

// Inline Icon Helpers
function UsersIcon() {
  return (
    <svg className="w-4 h-4 text-[var(--ink-mute)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c0-3 2.6-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 14c2 .4 3.5 2 3.5 4.4" />
    </svg>
  );
}

function LengthIcon() {
  return (
    <svg className="w-4 h-4 text-[var(--ink-mute)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 12h18M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3" />
    </svg>
  );
}

function LayoutIcon() {
  return (
    <svg className="w-4 h-4 text-[var(--ink-mute)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 18v2M21 18v2M6 10V8a1 1 0 0 1 1-1h3v3" />
    </svg>
  );
}
