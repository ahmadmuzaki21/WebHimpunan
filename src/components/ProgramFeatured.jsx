import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight, X, User } from 'lucide-react';

export default function ProgramFeatured({ divisi }) {
  const [selectedProgramIdx, setSelectedProgramIdx] = useState(0);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const thumbnailContainerRef = useRef(null);

  // Lock scroll & handle ESC key when detail modal is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDetailOpen(false);
      }
    };
    if (isDetailOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isDetailOpen]);

  const isInitialMount = useRef(true);

  // Auto-scroll thumbnail aktif secara horizontal HANYA di dalam containernya (tanpa menggeser scroll window)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const container = thumbnailContainerRef.current;
    if (container && container.children[selectedProgramIdx]) {
      const activeBtn = container.children[selectedProgramIdx];
      const targetScroll =
        activeBtn.offsetLeft -
        container.offsetLeft -
        (container.clientWidth - activeBtn.clientWidth) / 2;
      container.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: 'smooth',
      });
    }
  }, [selectedProgramIdx]);

  const programs = divisi.program || [];
  if (programs.length === 0) {
    return null;
  }

  const currentProgram = programs[selectedProgramIdx] || programs[0];
  const totalPrograms = programs.length;
  const progressPercent = ((selectedProgramIdx + 1) / totalPrograms) * 100;

  const handlePrev = () => {
    setSelectedProgramIdx((prev) => (prev > 0 ? prev - 1 : totalPrograms - 1));
  };

  const handleNext = () => {
    setSelectedProgramIdx((prev) => (prev < totalPrograms - 1 ? prev + 1 : 0));
  };

  const handleImgError = (e) => {
    const target = e.currentTarget;
    const src = target.src;
    if (src.endsWith('.jpg')) {
      target.src = src.replace(/\.jpg$/, '.jpeg');
    } else if (src.endsWith('.jpeg')) {
      target.src = src.replace(/\.jpeg$/, '.JPG');
    } else if (src.endsWith('.JPG')) {
      target.src = src.replace(/\.JPG$/, '.png');
    } else if (src.endsWith('.png')) {
      target.src = src.replace(/\.png$/, '.svg');
    } else if (!src.endsWith('.svg')) {
      target.src = src.replace(/\.[^/.]+$/, '.svg');
    } else {
      target.onerror = null;
    }
  };

  const isBPH = divisi.id === 'bph' || divisi.label === 'BPH';
  const divisiNameOnly = divisi?.nama ? divisi.nama.replace(/^Divisi\s*/i, '') : '';

  return (
    <div id="program-kerja" className="space-y-4 sm:space-y-5 scroll-mt-14">
      {/* Title: "Program Kerja Divisi {nama}" (untuk BPH: "Program Kerja BPH") */}
      <div className="text-center max-w-xl mx-auto">
        <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {isBPH ? 'Program Kerja BPH' : `Program Kerja Divisi ${divisiNameOnly}`}
        </h4>
      </div>

      {/* Featured Card - Ukuran proporsional seperti sebelumnya */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border shadow-xl bg-brand-dark min-h-[520px] sm:min-h-[550px] lg:min-h-[460px] flex flex-col justify-end">
        {/* Full background image */}
        <div className="absolute inset-0 z-0">
          <img
            key={currentProgram.foto}
            src={currentProgram.foto}
            alt={`Foto kegiatan ${currentProgram.judul}`}
            loading="lazy"
            onError={handleImgError}
            className="w-full h-full object-cover transition-opacity duration-300"
            width="800"
            height="550"
          />
          {/* Gradasi sedang halus: area teks terlindungi dengan aksen biru/dark navy */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030A17]/95 via-[#030A17]/50 via-40% to-transparent lg:bg-gradient-to-r lg:from-[#030A17]/95 lg:via-[#030A17]/55 lg:via-45% lg:to-transparent pointer-events-none" />
        </div>

        {/* Content Area: Pada mobile, Controls berada di atas Info; pada desktop, berdampingan di bawah */}
        <div className="relative z-10 p-5 sm:p-7 md:p-8 flex flex-col-reverse lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 lg:gap-8">
          {/* Left Side: Program Information */}
          <div className="w-full lg:max-w-lg space-y-2.5 sm:space-y-3">
            {/* Label Departemen / Divisi (Aksen Biru) */}
            <span className="text-xs sm:text-sm font-semibold text-brand-cyan tracking-wide uppercase drop-shadow-sm">
              {currentProgram.departemen}
            </span>

            <h5 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug drop-shadow-md">
              {currentProgram.judul}
            </h5>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm drop-shadow-sm">
              <span className="font-bold text-brand-cyan">Penanggung Jawab:</span>
              <span className="font-medium text-white">{currentProgram.penanggungJawab}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed text-left line-clamp-4 lg:line-clamp-none drop-shadow-sm">
              {currentProgram.deskripsi}
            </p>

            {/* Tombol Lihat Program - Aksen Biru */}
            <div className="pt-1.5 sm:pt-2">
              <button
                type="button"
                onClick={() => setIsDetailOpen(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-brand-cyan hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-sky-500/20 transition-all transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan active:scale-95"
                aria-label={`Lihat program kerja ${currentProgram.judul}`}
              >
                <span>Lihat Program</span>
                <span className="w-4 h-4 rounded-full border border-slate-950/40 flex items-center justify-center">
                  <ArrowUpRight className="w-2.5 h-2.5 text-slate-950 stroke-[2.5]" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Side: Thumbnails + (Progress Line & Arrow Controls in ONE Row below Thumbnails) */}
          <div className="w-full lg:w-auto flex flex-col items-end gap-3 self-end">
            {/* Thumbnails Row: scrollable when > 3, displays cleanly for any count */}
            <div
              ref={thumbnailContainerRef}
              className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {programs.map((prog, pIdx) => {
                const isActive = pIdx === selectedProgramIdx;
                return (
                  <button
                    key={prog.id || prog.judul + pIdx}
                    type="button"
                    onClick={() => setSelectedProgramIdx(pIdx)}
                    className={`relative flex-shrink-0 w-16 sm:w-20 h-11 sm:h-14 rounded-lg overflow-hidden border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                      isActive
                        ? 'border-brand-cyan scale-105 shadow-md shadow-sky-400/40'
                        : 'border-white/20 opacity-70 hover:opacity-100 hover:border-white/40'
                    }`}
                    aria-label={`Pilih ${prog.judul}`}
                  >
                    <img
                      src={prog.foto}
                      alt={prog.judul}
                      loading="lazy"
                      onError={handleImgError}
                      className="w-full h-full object-cover"
                      width="80"
                      height="56"
                    />
                    <div className="absolute inset-0 bg-brand-dark/20" />
                  </button>
                );
              })}
            </div>

            {/* Combined Row: Progress Bar & Arrow Controls in ONE Row below Thumbnails */}
            <div className="flex items-center justify-between gap-3 w-full min-w-[250px] sm:min-w-[280px] max-w-[270px] sm:max-w-[290px]">
              {/* Progress line and counter */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-300 drop-shadow-sm whitespace-nowrap">
                  <span>Program Kerja</span>
                  <span className="font-bold text-brand-cyan">
                    {selectedProgramIdx + 1}/{totalPrograms}
                  </span>
                </div>
                <div className="w-full h-1 bg-slate-700/60 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-cyan transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Circular Blue Arrow Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-cyan hover:bg-sky-400 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-sky-500/20 transition-all hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  aria-label="Program kerja sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-cyan hover:bg-sky-400 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-sky-500/20 transition-all hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  aria-label="Program kerja berikutnya"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Detail Program Kerja */}
      {isDetailOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-all duration-300"
            onClick={() => setIsDetailOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Detail Program Kerja"
          >
            <div
              className="relative max-w-lg w-full bg-[#08172c] border border-brand-border rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl text-left overflow-hidden flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header & Close Button */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  {currentProgram.departemen}
                </span>
                <button
                  type="button"
                  onClick={() => setIsDetailOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  aria-label="Tutup detail program"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto space-y-4 pt-4 pr-1 scrollbar-none">
                {/* Photo Preview inside detail */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/15 bg-brand-dark">
                  <img
                    src={currentProgram.foto}
                    alt={currentProgram.judul}
                    onError={handleImgError}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Title */}
                <h4 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                  {currentProgram.judul}
                </h4>

                {/* PIC */}
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-sm">
                  <User className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                  <div>
                    <span className="text-slate-400">Penanggung Jawab: </span>
                    <span className="font-semibold text-white">{currentProgram.penanggungJawab}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Deskripsi Kegiatan:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                    {currentProgram.deskripsi}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 mt-2 border-t border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsDetailOpen(false)}
                  className="px-5 py-2 rounded-full border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
