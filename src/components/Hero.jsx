import React, { useState, useEffect } from "react";
import { Compass, Users } from "lucide-react";
import { siteConfig } from "../data/site";
import { useTypewriter } from "../hooks/useTypewriter";
import Reveal from "./Reveal";

export default function Hero() {
  const { currentText } = useTypewriter(siteConfig.heroWords, {
    typeSpeed: 95,
    deleteSpeed: 50,
    pauseAfter: 2500,
    pauseBefore: 450,
  });

  const rawBanners =
    siteConfig.kabinet?.fotoBanners && siteConfig.kabinet.fotoBanners.length > 0
      ? siteConfig.kabinet.fotoBanners
      : ["/images/fotopengurus.jpg"];

  const [failedBanners, setFailedBanners] = useState([]);
  const validBanners = rawBanners.filter((src) => !failedBanners.includes(src));
  const bannerList = validBanners.length > 0 ? validBanners : [rawBanners[0]];

  // Duplikasi slide pertama di akhir agar pergeseran berputar satu arah seperti lingkaran
  const loopedBanners =
    bannerList.length > 1 ? [...bannerList, bannerList[0]] : bannerList;

  const [trackIndex, setTrackIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  // Otomatis bergeser maju setiap 4 detik secara melingkar
  useEffect(() => {
    if (bannerList.length <= 1) return;
    const interval = setInterval(() => {
      setEnableTransition(true);
      setTrackIndex((prev) => (prev >= bannerList.length ? 1 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [bannerList.length]);

  // Saat mencapai slide duplikat (akhir lingkaran), reset instan tanpa kedipan kembali ke awal
  useEffect(() => {
    if (bannerList.length <= 1) return;
    if (trackIndex === bannerList.length) {
      const timer = setTimeout(() => {
        setEnableTransition(false);
        setTrackIndex(0);
      }, 750);
      return () => clearTimeout(timer);
    }
  }, [trackIndex, bannerList.length]);

  // Aktifkan kembali transisi setelah reset instan ke indeks 0
  useEffect(() => {
    if (!enableTransition) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [enableTransition]);

  const safeTrackIndex =
    bannerList.length <= 1 ? 0 : Math.min(trackIndex, loopedBanners.length - 1);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const offset = 75;
      const pos =
        target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  return (
    <section
      id="beranda"
      className="relative pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-12 md:pb-16 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col items-center text-center"
      aria-label="Section Utama HIMAFORTIC"
    >
      {/* Ambient background glows (bebas terpotong agar gradasi menyatu mulus) */}
      <div
        className="absolute top-16 sm:top-24 left-1/2 -translate-x-1/2 w-[360px] sm:w-[680px] h-[280px] bg-sky-500/[0.08] rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-28 sm:top-36 left-1/2 -translate-x-1/3 w-[260px] sm:w-[460px] h-[240px] bg-brand-navy/35 rounded-full blur-[90px] pointer-events-none"
        aria-hidden="true"
      />

      {/* 1. Main H1 Title with Static & Dynamic Typing */}
      <Reveal delay={0} className="w-full max-w-4xl mx-auto">
        <h1
          aria-label="Selamat Datang Di HIMAFORTIC, Informatika UNUGHA, Ruang Berkarya"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-extrabold text-white tracking-tight leading-[1.18] sm:leading-[1.18] min-h-[105px] sm:min-h-[130px] lg:min-h-[155px] flex flex-col justify-center items-center text-center"
        >
          <span aria-hidden="true" className="block text-center">
            Selamat Datang
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center mt-1.5 sm:mt-2.5 flex-wrap"
          >
            <span>Di&nbsp;</span>
            <span className="text-brand-cyan drop-shadow-[0_0_20px_rgba(56,189,248,0.35)] min-w-[1ch] text-left">
              {currentText || "\u00A0"}
            </span>
            <span
              className="inline-block w-[2px] h-[0.85em] bg-brand-cyan ml-1 align-middle animate-cursor-blink rounded-full shadow-[0_0_6px_rgba(56,189,248,0.6)]"
              aria-hidden="true"
            />
          </span>
        </h1>
      </Reveal>

      {/* 2. Subtitle / Description */}
      <Reveal delay={100} className="w-full max-w-2xl mt-4 sm:mt-5">
        <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed max-w-xl mx-auto">
          {siteConfig.shortAbout}
        </p>
      </Reveal>

      {/* 3. Compact Action Buttons (side-by-side even on mobile) */}
      <Reveal delay={200} className="mt-6 sm:mt-7">
        <div className="flex flex-row items-center justify-center gap-4 sm:gap-5">
          <a
            href="#tentang-kami"
            onClick={(e) => handleScrollTo(e, "tentang-kami")}
            className="group relative inline-flex items-center justify-center px-6 sm:px-7 py-2.5 rounded-full bg-brand-cyan text-slate-950 font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-sky-500/20 hover:bg-sky-400 hover:shadow-sky-500/30 transition-all duration-200 transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            <span className="flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Tentang Kami</span>
            </span>
          </a>

          <a
            href="#struktur"
            onClick={(e) => handleScrollTo(e, "struktur")}
            className="group relative inline-flex items-center justify-center px-6 sm:px-7 py-2.5 rounded-full border border-white/30 hover:border-brand-cyan bg-transparent hover:bg-white/5 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            <span className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-cyan" />
              <span>Struktur</span>
            </span>
          </a>
        </div>
      </Reveal>

      {/* 4. Foto Kepengurusan Section (tepat di bawah tombol hero) */}
      <Reveal delay={300} className="w-full max-w-4xl mt-10 sm:mt-12">
        <div className="flex flex-col items-center">
          {/* Main Kabinet Banner */}
          <div className="relative w-full">
            {/* Ambient Cyan Glow Light (Cahaya di sekeliling banner tanpa stroke) */}
            <div
              className="absolute -inset-1 sm:-inset-1.5 bg-gradient-to-r from-sky-500/20 via-brand-cyan/35 to-sky-500/20 rounded-2xl sm:rounded-3xl blur-xl opacity-75 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(56,189,248,0.2)] bg-brand-card">
              <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
                {/* Track geser horizontal melingkar otomatis */}
                <div
                  className={`flex h-full ${
                    enableTransition ? "transition-transform duration-700 ease-in-out" : ""
                  }`}
                  style={{ transform: `translateX(-${safeTrackIndex * 100}%)` }}
                >
                  {loopedBanners.map((src, idx) => (
                    <div key={`${src}-${idx}`} className="w-full h-full flex-shrink-0">
                      <img
                        src={src}
                        alt={`Foto Bersama Pengurus ${siteConfig.kabinet?.nama || "HIMAFORTIC"} ${(idx % bannerList.length) + 1}`}
                        loading="eager"
                        onError={() => {
                          if (bannerList.length > 1) {
                            setFailedBanners((prev) =>
                              prev.includes(src) ? prev : [...prev, src]
                            );
                          }
                        }}
                        className="w-full h-full object-cover"
                        width="1200"
                        height="520"
                      />
                    </div>
                  ))}
                </div>

                {/* Dark Gradient Overlay bottom-focused */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

                {/* Banner Text Overlay: Garis Kiri — Judul — Garis Kanan & Subtitle Tengah */}
                <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-8 right-3 sm:right-8 z-10 flex flex-col items-center justify-center text-center pointer-events-none">
                  {/* Line - Title - Line */}
                  <div className="flex items-center justify-center w-full max-w-2xl gap-2.5 sm:gap-4 px-2">
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/50 to-white/80" />
                    <h2 className="text-sm sm:text-lg md:text-xl lg:text-2xl font-extrabold text-white tracking-widest uppercase drop-shadow-lg whitespace-nowrap">
                      {siteConfig.kabinet?.nama || "HIMAFORTIC"}
                    </h2>
                    <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/50 to-white/80" />
                  </div>

                  {/* Subtitle / Tahun */}
                  <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-300 tracking-[0.2em] uppercase mt-1 sm:mt-1.5 drop-shadow">
                    {siteConfig.kabinet?.tahun || "Periode 2026"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
