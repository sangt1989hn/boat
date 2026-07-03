import React, { useState } from 'react';
import { ThemePreset, HeroPreset, FontPreset } from '../types';
import { THEMES, HEROS, FONTS } from '../data';
import { Sliders, X } from 'lucide-react';

interface DesignStudioProps {
  lang: 'vi' | 'en';
  theme: ThemePreset;
  setTheme: (t: ThemePreset) => void;
  hero: HeroPreset;
  setHero: (h: HeroPreset) => void;
  font: FontPreset;
  setFont: (f: FontPreset) => void;
}

export default function DesignStudio({
  lang,
  theme,
  setTheme,
  hero,
  setHero,
  font,
  setFont,
}: DesignStudioProps) {
  const [open, setOpen] = useState(false);

  // Update root attributes dynamically
  const handleThemeChange = (id: ThemePreset) => {
    setTheme(id);
    document.documentElement.setAttribute('data-theme', id);
    localStorage.setItem('gb-theme', id);
  };

  const handleHeroChange = (id: HeroPreset) => {
    setHero(id);
    document.documentElement.setAttribute('data-hero', id);
    localStorage.setItem('gb-hero', id);
  };

  const handleFontChange = (id: FontPreset) => {
    setFont(id);
    document.documentElement.setAttribute('data-font', id);
    localStorage.setItem('gb-font', id);
  };

  return (
    <div className="gb-tweaks font-sans">
      <button
        onClick={() => setOpen(!open)}
        className="gb-tw-fab text-white hover:scale-105"
        title="Design Studio Controls"
        aria-label="Open design controls"
      >
        <Sliders size={20} />
      </button>

      {open && (
        <div className="gb-tw-body animate-slide-up-custom border border-[var(--line)] bg-[var(--paper-2)] rounded-lg shadow-2xl p-5 w-[300px]">
          {/* Header */}
          <div className="gb-tw-head flex justify-between items-center mb-5 pb-2 border-b border-[var(--line-soft)]">
            <span className="font-display font-medium text-[20px]">
              Design <em className="text-[var(--accent-deep)] serif-i not-italic">studio</em>
            </span>
            <button
              onClick={() => setOpen(false)}
              className="gb-tw-x hover:text-[var(--ink)] transition-colors text-[24px] outline-none"
              aria-label="Close design studio"
            >
              <X size={18} />
            </button>
          </div>

          {/* Section 1: Themes Color Palette */}
          <div className="gb-tw-sec mb-5">
            <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-mute)] block mb-3">
              {lang === 'vi' ? 'Bảng màu / Palette' : 'Color Theme'}
            </label>
            <div className="gb-tw-themes grid grid-cols-2 gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleThemeChange(t.id as ThemePreset)}
                  className={`gb-sw flex flex-col gap-2 p-[10px] border rounded-lg bg-transparent text-left cursor-pointer transition-all ${
                    theme === t.id
                      ? 'border-[var(--accent)] shadow-[0_0_0_1px_var(--accent)] bg-opacity-10'
                      : 'border-[var(--line)] hover:border-[var(--ink-soft)]'
                  }`}
                >
                  <span className="sw-chips flex gap-1">
                    <i className="w-4 h-4 rounded-full block border border-[rgba(0,0,0,0.08)]" style={{ backgroundColor: t.ink }} />
                    <i className="w-4 h-4 rounded-full block border border-[rgba(0,0,0,0.08)]" style={{ backgroundColor: t.accent }} />
                    <i className="w-4 h-4 rounded-full block border border-[rgba(0,0,0,0.08)]" style={{ backgroundColor: t.paper }} />
                  </span>
                  <span className="sw-name text-[11px] font-semibold text-[var(--ink-soft)] font-sans">
                    {t.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Home Hero layouts */}
          <div className="gb-tw-sec mb-5">
            <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-mute)] block mb-3">
              {lang === 'vi' ? 'Bố cục Hero / Cover Design' : 'Cover Hero Layout'}
            </label>
            <div className="gb-tw-row flex gap-2 flex-wrap">
              {HEROS.map((h) => (
                <button
                  key={h.id}
                  onClick={() => handleHeroChange(h.id as HeroPreset)}
                  className={`gb-pill cursor-pointer font-sans px-3 py-[6px] border rounded-full text-[12px] font-semibold transition-all ${
                    hero === h.id
                      ? 'bg-[var(--ink)] text-[var(--on-dark)] border-[var(--ink)]'
                      : 'border-[var(--line)] hover:border-[var(--ink-soft)] text-[var(--ink-soft)]'
                  }`}
                >
                  {h.name[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Fonts Toggles */}
          <div className="gb-tw-sec mb-4">
            <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-mute)] block mb-3">
              {lang === 'vi' ? 'Phông chữ tiêu đề / display font' : 'Display Typeface'}
            </label>
            <div className="gb-tw-row flex gap-2 flex-wrap">
              {FONTS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => handleFontChange(f.id as FontPreset)}
                  className={`gb-pill cursor-pointer font-sans px-3 py-[6px] border rounded-full text-[12px] font-semibold transition-all ${
                    font === f.id
                      ? 'bg-[var(--ink)] text-[var(--on-dark)] border-[var(--ink)]'
                      : 'border-[var(--line)] hover:border-[var(--ink-soft)] text-[var(--ink-soft)]'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Subtitle notes */}
          <p className="gb-tw-note text-[11px] text-[var(--ink-mute)] mt-3 leading-relaxed">
            {lang === 'vi'
              ? 'Tùy chỉnh phong cách thiết kế theo thời gian thực để gửi demo cho thương hiệu của bạn.'
              : 'Customize style configurations in real time to suit your signature brand profile.'}
          </p>
        </div>
      )}
    </div>
  );
}
