import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation } from "swiper/modules";
import { Users, ChevronLeft, ChevronRight } from "lucide-react";
import { divisiList } from "../data/divisi";
import Reveal from "./Reveal";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

export default function DivisiCarousel({ activeIndex, onSelectDivisi }) {
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    if (swiperInstance && swiperInstance.realIndex !== activeIndex) {
      swiperInstance.slideToLoop(activeIndex);
    }
  }, [activeIndex, swiperInstance]);

  return (
    <section
      id="struktur"
      className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 max-w-6xl mx-auto scroll-mt-14"
      aria-labelledby="struktur-heading"
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
        <Reveal delay={0}>
          <h2
            id="struktur-heading"
            className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2 sm:mb-3"
          >
            Struktur Organisasi
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
            Susunan Struktur kepengurusan HIMAFORTIC Periode 2026.
          </p>
        </Reveal>
      </div>

      {/* Swiper Coverflow Carousel (Infinite Loop Circular) */}
      <Reveal delay={300} className="relative w-full overflow-hidden py-3">
        <div className="w-full">
          <Swiper
            modules={[EffectCoverflow, Navigation]}
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            initialSlide={0}
            loop={true}
            coverflowEffect={{
              rotate: 8,
              stretch: 0,
              depth: 140,
              modifier: 1,
              scale: 0.85,
              slideShadows: false,
            }}
            onSwiper={(swiper) => {
              setSwiperInstance(swiper);
            }}
            onSlideChange={(swiper) => {
              onSelectDivisi(swiper.realIndex);
            }}
            className="!py-4"
          >
            {divisiList.map((item, idx) => {
              return (
                <SwiperSlide
                  key={item.id}
                  style={{ width: "min(310px, 78vw)" }}
                  className="cursor-pointer select-none transition-all duration-300"
                  onClick={() => {
                    if (swiperInstance) {
                      swiperInstance.slideToLoop(idx);
                    }
                    onSelectDivisi(idx);
                  }}
                >
                  {({ isActive }) => (
                    <div
                      className={`relative rounded-2xl sm:rounded-3xl overflow-hidden h-[340px] sm:h-[370px] border transition-all duration-300 shadow-xl bg-brand-dark flex flex-col justify-between ${
                        isActive
                          ? "border-brand-cyan/60 shadow-sky-500/20 opacity-100 scale-100"
                          : "border-brand-border/60 opacity-60 scale-90"
                      }`}
                    >
                      {/* Background Image filling whole card */}
                      <img
                        src={item.foto}
                        alt={`Foto divisi ${item.nama}`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          if (!e.currentTarget.src.endsWith(".png")) {
                            e.currentTarget.src = `/images/divisi/${item.id}.png`;
                          }
                        }}
                        className="absolute inset-0 w-full h-full object-cover"
                        width="310"
                        height="370"
                      />

                      {/* Dark gradient overlay bottom-focused */}
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/25 pointer-events-none" />

                      {/* Top Badges */}
                      <div className="relative z-10 p-3.5 sm:p-4 flex items-center justify-between w-full">
                        <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase bg-brand-cyan text-slate-950 shadow-md">
                          {item.label}
                        </span>

                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-white/10 text-white backdrop-blur-md border border-white/20 shadow-sm">
                          <Users className="w-3 h-3 text-brand-cyan" />
                          <span>{item.jumlahAnggota}</span>
                        </span>
                      </div>

                      {/* Bottom Center: Nama divisi (cyan tebal) + deskripsi miring tengah */}
                      <div className="relative z-10 p-4 sm:p-5 flex flex-col items-center text-center">
                        <h3 className="text-lg sm:text-xl font-bold text-brand-cyan tracking-tight drop-shadow-md">
                          {item.nama}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300 italic leading-relaxed line-clamp-2 max-w-[260px]">
                          {item.deskripsiSingkat}
                        </p>
                      </div>
                    </div>
                  )}
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Controls: Left Arrow, Dots, Right Arrow in ONE Row */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 mt-4 sm:mt-6">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 hover:border-brand-cyan flex items-center justify-center transition-all bg-transparent hover:bg-white/10 text-white backdrop-blur-sm shadow-sm active:scale-95"
              aria-label="Divisi sebelumnya"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Dots Indikator (Titik Aktif Memanjang, Rapi di Tengah, Tanpa Nomor) */}
            <div className="flex items-center gap-1.5 sm:gap-2 px-1">
              {divisiList.map((item, dotIdx) => {
                const isActive = dotIdx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      swiperInstance?.slideToLoop(dotIdx);
                      onSelectDivisi(dotIdx);
                    }}
                    className={`h-1.5 sm:h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                      isActive
                        ? "w-5 sm:w-7 bg-brand-cyan shadow-sm shadow-cyan-400/50"
                        : "w-1.5 sm:w-2.5 bg-slate-600 hover:bg-slate-400 opacity-60"
                    }`}
                    aria-label={`Pilih divisi ${item.nama}`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 hover:border-brand-cyan flex items-center justify-center transition-all bg-transparent hover:bg-white/10 text-white backdrop-blur-sm shadow-sm active:scale-95"
              aria-label="Divisi selanjutnya"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
