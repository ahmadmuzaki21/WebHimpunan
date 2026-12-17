import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { dokumentasiData } from '../data/dokumentasi';
import Reveal from './Reveal';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';

function handleDokumentasiImgError(e) {
  const target = e.currentTarget;
  const src = target.src;
  if (src.includes('.Jpeg')) {
    target.src = src.replace('.Jpeg', '.jpeg');
  } else if (src.includes('.Jpg')) {
    target.src = src.replace('.Jpg', '.jpg');
  } else if (src.includes('.JPG')) {
    target.src = src.replace('.JPG', '.jpeg');
  } else if (src.includes('.jpg') && !src.includes('.jpeg')) {
    target.src = src.replace('.jpg', '.jpeg');
  }
}

export default function Dokumentasi() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [previewIdx, setPreviewIdx] = useState(null);
  const dotsContainerRef = useRef(null);
  const lastTapRef = useRef({ idx: null, time: 0 });

  const items = dokumentasiData.items;
  const previewItem = previewIdx !== null ? items[previewIdx] : null;

  useEffect(() => {
    if (dotsContainerRef.current) {
      const container = dotsContainerRef.current;
      const activeBtn = container.children[activeIdx];
      if (activeBtn) {
        const scrollLeft =
          activeBtn.offsetLeft -
          container.offsetWidth / 2 +
          activeBtn.offsetWidth / 2;
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
      }
    }
  }, [activeIdx]);

  // Lock scroll & support Escape / Arrow navigation saat modal foto terbuka
  useEffect(() => {
    if (previewIdx === null) {
      document.body.style.overflow = '';
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewIdx(null);
      } else if (e.key === 'ArrowLeft') {
        setPreviewIdx((prev) =>
          prev === null ? null : prev > 0 ? prev - 1 : items.length - 1
        );
      } else if (e.key === 'ArrowRight') {
        setPreviewIdx((prev) =>
          prev === null ? null : prev < items.length - 1 ? prev + 1 : 0
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [previewIdx, items.length]);

  const handleCardClick = (idx) => {
    const now = Date.now();
    if (
      lastTapRef.current.idx === idx &&
      now - lastTapRef.current.time < 420
    ) {
      lastTapRef.current = { idx: null, time: 0 };
      setPreviewIdx(idx);
      return;
    }
    lastTapRef.current = { idx, time: now };
    swiperInstance?.slideToLoop(idx);
  };

  return (
    <section
      id="dokumentasi"
      className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 max-w-6xl mx-auto scroll-mt-14"
      aria-labelledby="dokumentasi-heading"
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
        <Reveal delay={0}>
          <h2
            id="dokumentasi-heading"
            className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2 sm:mb-3"
          >
            {dokumentasiData.title}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
            {dokumentasiData.subtitle}
          </p>
        </Reveal>
      </div>

      {/* Swiper Coverflow Carousel (Infinite Loop Circular) */}
      <Reveal delay={300} className="relative w-full overflow-hidden">
        <Swiper
          modules={[EffectCoverflow, Navigation]}
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          initialSlide={0}
          loop={true}
          coverflowEffect={{
            rotate: 2,
            stretch: 0,
            depth: 80,
            modifier: 1,
            scale: 0.85,
            slideShadows: false,
          }}
          onSwiper={(swiper) => {
            setSwiperInstance(swiper);
          }}
          onSlideChange={(swiper) => {
            setActiveIdx(swiper.realIndex);
          }}
          className="!py-4"
        >
          {items.map((item, idx) => {
            return (
              <SwiperSlide
                key={item.id}
                style={{ width: 'min(330px, 80vw)' }}
                className="cursor-pointer select-none transition-all duration-300"
                onClick={() => handleCardClick(idx)}
              >
                {({ isActive }) => (
                  <div
                    className={`relative rounded-[28px] overflow-hidden border transition-all duration-300 bg-brand-card flex flex-col justify-end h-[260px] sm:h-[285px] shadow-lg ${
                      isActive
                        ? 'border-brand-cyan shadow-sky-500/20 scale-100 opacity-100'
                        : 'border-brand-border/60 opacity-60 scale-90'
                    }`}
                    title="Klik 2 kali untuk melihat foto penuh"
                  >
                    {/* Full Photo Background */}
                    <img
                      src={item.foto}
                      alt={item.judul}
                      loading="lazy"
                      onError={handleDokumentasiImgError}
                      className="absolute inset-0 w-full h-full object-cover"
                      width="330"
                      height="285"
                    />

                    {/* Gradient Overlay bottom-focused */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />

                    {/* Centered Title & Line */}
                    <div className="relative z-10 p-3.5 sm:p-4 flex flex-col items-center justify-center text-center">
                      <h3 className="text-xs sm:text-sm font-semibold text-white tracking-tight leading-snug drop-shadow-md line-clamp-2">
                        {item.judul}
                      </h3>
                      {/* Garis aksen cyan */}
                      <div className="mt-1.5 w-10 sm:w-12 h-0.5 bg-brand-cyan rounded-full shadow-sm shadow-cyan-400/50" />
                    </div>
                  </div>
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Controls: Left Arrow, Dots, Right Arrow in ONE Row (Berdampingan Rapi di Tengah) */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 mt-4 sm:mt-5">
          <button
            type="button"
            onClick={() => swiperInstance?.slidePrev()}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 hover:border-brand-cyan flex items-center justify-center transition-all bg-transparent hover:bg-white/10 text-white backdrop-blur-sm shadow-sm active:scale-95"
            aria-label="Dokumentasi sebelumnya"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Dots Indikator Dokumentasi (Rapi di Tengah, Tanpa Nomor) */}
          <div
            ref={dotsContainerRef}
            className="flex items-center gap-1.5 px-1 max-w-[200px] sm:max-w-xs overflow-x-auto scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-1"
          >
            {items.map((_, dotIdx) => {
              const isActive = dotIdx === activeIdx;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => {
                    swiperInstance?.slideToLoop(dotIdx);
                    setActiveIdx(dotIdx);
                  }}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-cyan flex-shrink-0 ${
                    isActive
                      ? 'w-5 sm:w-6 bg-brand-cyan shadow-sm shadow-cyan-400/50'
                      : 'w-1.5 sm:w-2 bg-slate-600 hover:bg-slate-400 opacity-60'
                  }`}
                  aria-label={`Pilih dokumentasi ${dotIdx + 1}`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => swiperInstance?.slideNext()}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 hover:border-brand-cyan flex items-center justify-center transition-all bg-transparent hover:bg-white/10 text-white backdrop-blur-sm shadow-sm active:scale-95"
            aria-label="Dokumentasi selanjutnya"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </Reveal>

      {/* Lightbox Foto Murni Tanpa Frame saat Diklik 2 Kali */}
      {previewItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setPreviewIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau foto ${previewItem.judul}`}
          >
            {/* Tombol Tutup di Pojok Layar */}
            <button
              type="button"
              onClick={() => setPreviewIdx(null)}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              aria-label="Tutup pratinjau foto"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Foto Saja Tanpa Frame, Border, atau Teks */}
            <img
              src={previewItem.foto}
              alt={previewItem.judul}
              onError={handleDokumentasiImgError}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[92vw] max-h-[88vh] w-auto h-auto object-contain select-none"
            />
          </div>,
          document.body
        )}
    </section>
  );
}
