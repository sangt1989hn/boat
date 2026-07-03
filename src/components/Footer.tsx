import React from 'react';
import { ActiveView } from '../types';

interface FooterProps {
  lang: 'vi' | 'en';
  setView: (v: ActiveView) => void;
  setSelectBoatId: (id: string | null) => void;
}

export default function Footer({ lang, setView, setSelectBoatId }: FooterProps) {
  const handleLogoClick = () => {
    setView('home');
    setSelectBoatId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFleetLink = (type?: string) => {
    setView('fleet');
    setSelectBoatId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer bg-[var(--ink)] text-[var(--on-dark)] py-16 md:py-24 border-t border-[rgba(244,238,226,0.1)] font-sans">
      <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)]">
        <div className="foot-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 pb-12 border-b border-[rgba(244,238,226,0.14)]">
          
          {/* Column 1: Brand */}
          <div className="md:pr-4 flex flex-col gap-4 font-sans">
            <button
              onClick={handleLogoClick}
              className="brand hover:opacity-85 text-[var(--on-dark)] mb-2 inline-flex items-center gap-[11px] outline-none text-left cursor-pointer"
            >
              <svg className="mark w-[34px] h-[34px] stroke-current" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18.5" strokeWidth="1.3" />
                <path
                  d="M8 23c2.2 1.6 4 1.6 6 0s3.8-1.6 6 0 3.8 1.6 6 0"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path d="M20 7l5 11H15l5-11Z" strokeWidth="1.3" strokeLinejoin="round" />
              </svg>
              <span className="font-display font-medium text-[24px]">Giang Marine</span>
            </button>
            <p className="text-[var(--on-dark-mute)] max-width-[34ch] text-[14px] leading-relaxed">
              {lang === 'vi'
                ? 'Nhà phát triển tiên phong các công cụ & cấu trúc nổi hợp kim chuyên dụng cho Resort, Nhà hàng ven sông, BĐS du lịch và Thủy sản nước mặn.'
                : 'Pioneering marine-grade alloy floating structures for high-profile Resorts, Waterfront restaurants, Aquaculture, and Coastal Real Estate.'}
            </p>
          </div>

          {/* Column 2: Fleet Types links */}
          <div>
            <h4 className="text-[12px] tracking-[0.18em] uppercase text-[var(--accent)] font-bold mb-6 font-sans">
              {lang === 'vi' ? 'GIẢI PHÁP NỔI' : 'FLOATING SOLUTIONS'}
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col gap-3 text-[14px] font-sans">
              <li>
                <button onClick={() => handleFleetLink('dock')} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left outline-none">
                  {lang === 'vi' ? 'Bến thuyền du thuyền (Alloy)' : 'Alloy Marina Docks'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink('resort')} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left outline-none">
                  {lang === 'vi' ? 'Biệt thự nổi Resort 5 sao' : '5-Star Resort Villas'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink('restaurant')} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left outline-none">
                  {lang === 'vi' ? 'Nhà hàng nổi cao cấp' : 'Waterfront Floating F&B'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink('farming')} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left outline-none">
                  {lang === 'vi' ? 'Bè nuôi thủy sản kháng biển' : 'High-Resilience Fish Cages'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink('developer')} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left outline-none">
                  {lang === 'vi' ? 'Hành lang BĐS du lịch nổi' : 'Promenade Walkways & Parks'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Destinations */}
          <div>
            <h4 className="text-[12px] tracking-[0.18em] uppercase text-[var(--accent)] font-bold mb-6 font-sans">
              {lang === 'vi' ? 'VÙNG BAO PHỦ DỰ ÁN' : 'PROJECT IN STATIONS'}
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col gap-3 text-[14px] font-sans">
              <li>
                <button onClick={() => handleFleetLink()} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left">
                  {lang === 'vi' ? 'Vịnh Hạ Long · Cát Bà' : 'Ha Long · Cat Ba Island'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink()} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left">
                  {lang === 'vi' ? 'Vùng sông ngòi TP.HCM · Miền Tây' : 'Mekong River & Saigon Estuary'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink()} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left">
                  {lang === 'vi' ? 'Khánh Hòa · Đầm Nha Trang' : 'Nha Trang Bay · Khanh Hoa'}
                </button>
              </li>
              <li>
                <button onClick={() => handleFleetLink()} className="text-[var(--on-dark-mute)] hover:text-white transition-colors cursor-pointer text-left">
                  {lang === 'vi' ? 'Thềm sinh thái Phú Quốc' : 'Phu Quoc Marine Sanctuary'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Address Contact */}
          <div>
            <h4 className="text-[12px] tracking-[0.18em] uppercase text-[var(--accent)] font-bold mb-6 font-sans">
              {lang === 'vi' ? 'TƯ VẤN DỰ ÁN B2B' : 'B2B CONSULTATION'}
            </h4>
            <ul className="list-none m-0 p-0 flex flex-col gap-3 text-[14px] font-sans">
              <li>
                <a href="tel:0333339595" className="text-[var(--on-dark-mute)] hover:text-white transition-colors font-semibold">
                  Hotline: 0333 339 595
                </a>
              </li>
              <li>
                <a href="mailto:hello@giangmarine.vn" className="text-[var(--on-dark-mute)] hover:text-white transition-colors">
                  b2b@giangmarine.vn
                </a>
              </li>
              <li className="text-[var(--on-dark-mute)]">
                {lang === 'vi' ? 'Bến Bạch Đằng, Quận 1, TP.HCM' : 'Bach Dang Wharf, District 1, HCMC'}
              </li>
              <li>
                <a href="https://zalo.me/0333339595" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                  Zalo Kỹ Sư Công Trình
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom bar details */}
        <div className="foot-bottom flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-[12.5px] text-[var(--on-dark-mute)]">
          <span>
            © 2026 Giang Marine. {lang === 'vi' ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}
          </span>
          <span>
            {lang === 'vi'
              ? 'Nhà thầu thiết bị & công trình nước hàng đầu Việt Nam'
              : 'Leading Vietnam Water Structural Contractor · Premium Quality'}
          </span>
        </div>
      </div>
    </footer>
  );
}
