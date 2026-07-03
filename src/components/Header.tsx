import React, { useState } from 'react';
import { ActiveView } from '../types';
import { Menu, X, Anchor } from 'lucide-react';

interface HeaderProps {
  lang: 'vi' | 'en';
  setLang: (l: 'vi' | 'en') => void;
  activeView: ActiveView;
  setView: (v: ActiveView) => void;
  setSelectBoatId: (id: string | null) => void;
}

export default function Header({ lang, setLang, activeView, setView, setSelectBoatId }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: { vi: 'Trang chủ', en: 'Home' } },
    { id: 'fleet', label: { vi: 'Giải pháp nổi', en: 'Floating Solutions' } },
    { id: 'packages', label: { vi: 'Phân khúc dịch vụ', en: 'Segments' } },
    { id: 'about', label: { vi: 'Về chúng tôi', en: 'AboutUs' } },
  ];

  const handleNavClick = (viewId: string) => {
    setMobileOpen(false);
    if (viewId === 'home') {
      setView('home');
      setSelectBoatId(null);
    } else if (viewId === 'fleet') {
      setView('fleet');
      setSelectBoatId(null);
    } else if (viewId === 'packages') {
      setView('home');
      setSelectBoatId(null);
      setTimeout(() => {
        document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (viewId === 'about') {
      setView('home');
      setSelectBoatId(null);
      setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <>
      <nav id="navbar" className="nav solid transition-all duration-300">
        <button
          onClick={() => {
            setView('home');
            setSelectBoatId(null);
          }}
          className="brand hover:opacity-85 transition-opacity flex items-center gap-[11px] outline-none"
        >
          <svg className="mark w-[34px] h-[34px] stroke-current" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18.5" strokeWidth="1.3" />
            {/* Custom structural floating dock / pontoon styling representation */}
            <path d="M6 25h28M6 29h28M12 11h16v14H12z" strokeWidth="1.3" />
            <path d="M16 11v14M24 11v14" strokeWidth="1" />
          </svg>
          <span className="font-display font-medium text-[23px] tracking-tight">Giang Marine</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-[30px] text-[14.5px] font-medium">
          {navItems.map((item) => {
            const isActive =
              (item.id === 'home' && activeView === 'home') ||
              (item.id === 'fleet' && activeView === 'fleet');
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative opacity-92 hover:opacity-100 transition-opacity pb-[2px] cursor-pointer outline-none font-sans ${
                  isActive ? 'text-[var(--accent)] font-semibold' : ''
                }`}
              >
                {item.label[lang]}
                <span
                  className={`absolute left-0 bottom-[-4px] h-[1.5px] bg-current transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Navigation Rigth Side */}
        <div className="flex items-center gap-[16px]">
          {/* Custom Language selector */}
          <span className="lang-toggle flex items-center">
            <button
              onClick={() => setLang('vi')}
              className={`${lang === 'vi' ? 'on text-white bg-[var(--ink)]' : 'opacity-60'} hover:opacity-90`}
            >
              VI
            </button>
            <button
              onClick={() => setLang('en')}
              className={`${lang === 'en' ? 'on text-white bg-[var(--ink)]' : 'opacity-60'} hover:opacity-90`}
            >
              EN
            </button>
          </span>

          {/* Book button */}
          <button
            onClick={() => {
              setView('booking');
              setSelectBoatId(null);
            }}
            className="btn sm hidden sm:inline-flex cursor-pointer text-center"
          >
            {lang === 'vi' ? 'Nhận báo giá' : 'Request Quote'}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden border-none bg-none cursor-pointer text-current outline-none"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[60px] bg-[var(--paper)] z-40 md:hidden flex flex-col justify-start pt-12 items-center gap-6 px-6 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="font-display text-[28px] font-medium py-3 border-b border-[var(--line-soft)] w-full text-center hover:text-[var(--accent)] transition-colors"
            >
              {item.label[lang]}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              setView('booking');
            }}
            className="btn lg w-full justify-center mt-6"
          >
            {lang === 'vi' ? 'Yêu cầu tư vấn B2B' : 'B2B Consultation'}
          </button>
        </div>
      )}
    </>
  );
}
