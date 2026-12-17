import React from 'react';
import { visiMisiData } from '../data/visiMisi';
import Reveal from './Reveal';

export default function VisiMisi() {
  const items = visiMisiData.misi.items;
  const total = items.length;

  // Layout helper to arrange cards cleanly like the reference design
  // (e.g. 5 items: 3 on top row, 2 on bottom row; 7 items: 3 on row 1, 3 on row 2, 1 centered on row 3)
  const getColSpan = (idx) => {
    if (total === 5) {
      return idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
    }
    if (total === 7) {
      if (idx === 6) return 'lg:col-span-2 lg:col-start-3 md:col-span-2';
      return 'lg:col-span-2';
    }
    return 'lg:col-span-2';
  };

  return (
    <section
      id="tentang-kami"
      className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 max-w-6xl mx-auto scroll-mt-14"
      aria-labelledby="visi-misi-heading"
    >
      {/* Section Header with Staggered Reveal */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <Reveal delay={0}>
          <h2
            id="visi-misi-heading"
            className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2 sm:mb-3"
          >
            {visiMisiData.title}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {visiMisiData.subtitle}
          </p>
        </Reveal>
      </div>

      <div className="space-y-8 sm:space-y-10">
        {/* 1. VISI DI ATAS (Header Visi di luar/atas border kartu sama seperti Misi) */}
        <div>
          {/* Header Visi */}
          <Reveal delay={250}>
            <div className="text-center mb-4 sm:mb-6">
              <span className="text-xs sm:text-sm font-extrabold tracking-widest text-brand-cyan uppercase">
                {visiMisiData.visi.title}
              </span>
              <div className="w-8 h-0.5 bg-brand-cyan/70 rounded-full mx-auto mt-1.5" />
            </div>
          </Reveal>

          {/* Kartu Visi */}
          <Reveal delay={300} className="w-full">
            <div className="w-full bg-transparent hover:bg-white/[0.02] border border-white/15 hover:border-brand-cyan/40 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg hover:shadow-sky-500/10 backdrop-blur-sm transition-all duration-300 text-center">
              {/* Visi Content */}
              <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed md:leading-loose text-slate-100 italic max-w-3xl mx-auto">
                “{visiMisiData.visi.content}”
              </p>
            </div>
          </Reveal>
        </div>

        {/* 2. MISI DI BAWAH (Grid kartu terstruktur profesional) */}
        <div>
          {/* Header Misi */}
          <Reveal delay={350}>
            <div className="text-center mb-6 sm:mb-8">
              <span className="text-xs sm:text-sm font-extrabold tracking-widest text-brand-cyan uppercase">
                {visiMisiData.misi.title}
              </span>
              <div className="w-8 h-0.5 bg-brand-cyan/70 rounded-full mx-auto mt-1.5" />
            </div>
          </Reveal>

          {/* Grid Kartu Misi */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
            {items.map((item, idx) => (
              <Reveal
                key={item.number}
                delay={400 + idx * 75}
                className={getColSpan(idx)}
              >
                <div className="h-full bg-transparent hover:bg-white/[0.03] border border-white/15 hover:border-brand-cyan/50 rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-300 shadow-md hover:shadow-sky-500/10 backdrop-blur-sm flex flex-col justify-between">
                  {/* Top line: Judul miring di kiri, nomor di kanan */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                    <span className="text-sm sm:text-base font-bold italic text-brand-cyan tracking-wide">
                      {item.title}
                    </span>
                    <span className="text-sm sm:text-base font-bold italic font-mono text-brand-cyan">
                      {item.number}
                    </span>
                  </div>

                  {/* Body text */}
                  <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
