import React from 'react';
import { HeroPreset, ActiveView } from '../types';

interface HeroProps {
  lang: 'vi' | 'en';
  heroLayout: HeroPreset;
  setView: (v: ActiveView) => void;
}

export default function Hero({ lang, heroLayout, setView }: HeroProps) {
  const handleFeaturedClick = () => {
    setView('fleet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuoteClick = () => {
    setView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`hero relative transition-all duration-500 overflow-hidden`}>
      {/* 1. Background Media Plate & Scrim for bleed Layout */}
      {heroLayout === 'bleed' && (
        <>
          <div className="hero-media absolute inset-0 z-0 bg-cover bg-center bg-[url('/assets/ph-ocean-deep.svg')]" />
          <div className="hero-scrim absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(8,18,24,0.34)] via-[rgba(8,18,24,0.12)] to-[rgba(8,18,24,0.66)]" />
        </>
      )}

      {/* 2. Split Editorial Layout Media Left Side/Right Side structure */}
      {heroLayout === 'split' && (
        <div className="hero-media hidden md:block absolute right-0 top-0 bottom-0 w-[46%] z-0 bg-cover bg-center bg-[url('/assets/ph-ocean-deep.svg')]" />
      )}

      {/* Content wrapper */}
      <div
        className={`hero-inner relative z-10 w-full max-w-[var(--maxw)] mx-auto px-[var(--gut)] flex items-center ${
          heroLayout === 'bleed'
            ? 'min-h-[100svh] text-[var(--on-dark)] pt-[140px] pb-[80px]'
            : heroLayout === 'split'
            ? 'min-h-[100svh] text-[var(--ink)] pt-[140px] md:pt-[100px] pb-[80px]'
            : 'pt-[160px] pb-[40px] text-[var(--ink)] text-center flex-col justify-center'
        }`}
      >
        <div
          className={`${
            heroLayout === 'center'
              ? 'max-w-[800px] mx-auto'
              : heroLayout === 'split'
              ? 'max-w-[580px] mr-auto'
              : 'max-w-[760px]'
          } flex flex-col justify-center`}
        >
          {/* Subheader kicker with styled line */}
          <span className={`kicker ${heroLayout === 'center' ? 'center justify-center self-center' : ''} mb-6`}>
            {lang === 'vi' ? 'Giải pháp công trình nổi sinh thái & mạ nhôm hàng hải' : 'Professional Eco-designed Floating Structures & Engineering'}
          </span>

          {/* Main heading */}
          <h1 className="h-hero mb-6 text-balance">
            {lang === 'vi' ? (
              <span>
                Kiến tạo không gian nổi,<br />
                <span className="serif-i text-[var(--accent)] font-normal">giải pháp nước tương lai.</span>
              </span>
            ) : (
              <span>
                Pioneering the float,<br />
                <span className="serif-i text-[var(--accent)] font-normal">engineering future shores.</span>
              </span>
            )}
          </h1>

          {/* Sologan details description */}
          <p className="lede mb-10 text-[18px] md:text-[20px] max-w-[50ch] font-light leading-relaxed mx-auto md:mx-0">
            {lang === 'vi'
              ? 'Tư vấn, thiết kế, đóng kiểm định và vận chuyển đồng bộ: Bến cặp tàu cao cấp, bungalow và bể bơi nổi cho resort, sàn đệm nhà hàng nổi và bè thủy sản HDPE công nghệ cao.'
              : 'End-to-end design, manufacture, and registration support: Marine-grade aluminum docks, modular resort bungalows, floating infinity pools, restaurant platforms, and high-tech aquaculture cages.'}
          </p>

          {/* Buttons interactions */}
          <div className={`hero-cta flex flex-wrap gap-4 ${heroLayout === 'center' ? 'justify-center' : ''}`}>
            <button onClick={handleFeaturedClick} className="btn lg cursor-pointer font-sans bg-[var(--accent)] text-[var(--accent-ink)] hover:scale-[1.02]">
              {lang === 'vi' ? 'Xem các dòng sản phẩm' : 'Discover Solutions'} <span className="ar ml-1">→</span>
            </button>
            <button
              onClick={handleQuoteClick}
              className={`btn lg ghost cursor-pointer font-sans ${
                heroLayout === 'bleed'
                  ? 'text-[var(--on-dark)] border-[rgba(244,238,226,0.32)] hover:border-[var(--on-dark)]'
                  : 'text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]'
              }`}
            >
              {lang === 'vi' ? 'Yêu cầu tư vấn B2B' : 'Get Developer Quote'}
            </button>
          </div>

          {/* Stats Bar (Hidden on center layout, stylized on split or bleed) */}
          {heroLayout !== 'center' && (
            <div
              className={`hero-meta grid grid-cols-3 gap-6 mt-12 pt-8 border-t ${
                heroLayout === 'bleed' ? 'border-[rgba(244,238,226,0.22)]' : 'border-[var(--line)]'
              }`}
            >
              <div className="hm flex flex-col gap-1 text-left">
                <b className="font-display font-medium text-[28px] md:text-[34px] text-[var(--accent)] leading-none">100%</b>
                <span className="text-[11px] font-sans font-semibold tracking-wider opacity-70 uppercase">
                  {lang === 'vi' ? 'Hợp kim nhôm hàng hải' : 'Marine-grade alloy'}
                </span>
              </div>
              <div className="hm flex flex-col gap-1 text-left">
                <b className="font-display font-medium text-[28px] md:text-[34px] text-[var(--accent)] leading-none">24+</b>
                <span className="text-[11px] font-sans font-semibold tracking-wider opacity-70 uppercase">
                  {lang === 'vi' ? 'Resort & Đại dự án' : 'Resorts & Megaprojects'}
                </span>
              </div>
              <div className="hm flex flex-col gap-1 text-left">
                <b className="font-display font-medium text-[28px] md:text-[34px] text-[var(--accent)] leading-none">12 Năm</b>
                <span className="text-[11px] font-sans font-semibold tracking-wider opacity-70 uppercase">
                  {lang === 'vi' ? 'Thâm niên hàng hải' : 'Engineering experience'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Center Minimalist Layout - inline image container */}
      {heroLayout === 'center' && (
        <div className="wrap max-w-[var(--maxw)] mx-auto px-[var(--gut)] pb-[90px]">
          <div className="hero-media relative w-full h-[360px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl bg-cover bg-center bg-[url('/assets/ph-ocean-deep.svg')]" />
        </div>
      )}

      {/* Bounce scroll hint */}
      {heroLayout === 'bleed' && (
        <div className="hero-scroll pointer-events-none hidden md:flex">
          <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase">
            {lang === 'vi' ? 'Cuộn tiếp' : 'Scroll down'}
          </span>
          <span className="line w-[1px] h-10 bg-current"></span>
        </div>
      )}
    </header>
  );
}
