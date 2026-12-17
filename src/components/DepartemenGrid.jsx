import React from 'react';

const FALLBACK_AVATAR_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="260" viewBox="0 0 200 260" fill="%230B1F3A"><rect width="200" height="260" fill="%230B1F3A"/><circle cx="100" cy="90" r="40" fill="%231E3A8A"/><path d="M40 220 C40 160 160 160 160 220 Z" fill="%231E3A8A"/><text x="50%" y="245" fill="%2394A3B8" font-size="12" text-anchor="middle" font-family="sans-serif">HIMAFORTIC</text></svg>`;

function handleImgError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_AVATAR_SVG;
}

const FLOAT_DELAYS = ['', 'float-delay-1', 'float-delay-2', 'float-delay-3'];
const SHIMMER_DELAYS = ['', 'shimmer-delay-1', 'shimmer-delay-2', 'shimmer-delay-3'];

/**
 * Kartu foto pengurus dengan animasi melayang naik-turun di dalam frame dan efek kilau berkala.
 */
function MemberCard({
  member,
  jabatanFallback,
  isHighlighted = false,
  wrapperClassName = '',
  delayIndex = 0,
}) {
  const floatDelay = FLOAT_DELAYS[delayIndex % FLOAT_DELAYS.length];
  const shimmerDelay = SHIMMER_DELAYS[delayIndex % SHIMMER_DELAYS.length];

  const glowClass = isHighlighted
    ? 'shadow-[0_0_24px_rgba(56,189,248,0.24)]'
    : 'shadow-[0_0_18px_rgba(56,189,248,0.16)]';

  return (
    <div
      className={`${wrapperClassName} relative rounded-[22px] sm:rounded-[26px] overflow-hidden ${glowClass} hover:ring-1 hover:ring-brand-cyan hover:shadow-[0_10px_30px_rgba(56,189,248,0.38)] hover:-translate-y-2 transition-all duration-300 ease-out bg-white aspect-[3/4] flex flex-col justify-end`}
    >
      {/* Foto melayang naik-turun di dalam frame */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={member.foto}
          alt={`Foto ${member.nama}`}
          loading="lazy"
          onError={handleImgError}
          className={`w-full h-full object-cover animate-photo-float ${floatDelay}`}
          width="220"
          height="293"
        />
      </div>

      {/* Dark Gradient Overlay bottom-focused */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />

      {/* Efek Mengkilap Berkala (Shine/Sheen) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        <div
          className={`absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none animate-photo-shimmer ${shimmerDelay}`}
        />
      </div>

      {/* Text Info at bottom */}
      <div className="relative z-10 p-3 sm:p-4 text-center">
        <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight leading-snug drop-shadow-md">
          {member.nama}
        </h4>
        <p className="text-[11px] sm:text-xs font-semibold text-brand-cyan mt-0.5">
          {member.jabatan || jabatanFallback}
        </p>
      </div>
    </div>
  );
}

export default function DepartemenGrid({ divisi }) {
  if (!divisi) return null;

  const isBPH = divisi.id === 'bph' || divisi.label === 'BPH';

  // 1. Tampilan Khusus BPH: Ketua & Wakil di atas, Sekretaris & Bendahara di bawah
  if (isBPH) {
    const anggotaList = divisi.anggota || [];

    const ketua =
      anggotaList.find((m) => /ketua/i.test(m.jabatan) && !/wakil/i.test(m.jabatan)) ||
      anggotaList[0];
    const wakil =
      anggotaList.find((m) => /wakil/i.test(m.jabatan)) ||
      anggotaList[1];
    const sekretaris =
      anggotaList.find((m) => /sekretaris/i.test(m.jabatan)) ||
      anggotaList[2];
    const bendahara =
      anggotaList.find((m) => /bendahara/i.test(m.jabatan)) ||
      anggotaList[3];

    const topTier = [ketua, wakil].filter(Boolean);
    const bottomTier = [sekretaris, bendahara].filter(Boolean);

    return (
      <div className="space-y-8 sm:space-y-10">
        {/* Header Divisi */}
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-sm">
            {divisi.nama}
          </h3>
          {divisi.deskripsi && (
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {divisi.deskripsi}
            </p>
          )}
        </div>

        {/* Baris Atas: Ketua Himpunan & Wakil Ketua Himpunan */}
        {topTier.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
            {topTier.map((member, idx) => (
              <MemberCard
                key={member.nama}
                member={member}
                isHighlighted
                delayIndex={idx}
                wrapperClassName="w-[calc(50%-8px)] sm:w-[200px] md:w-[220px] max-w-[220px]"
              />
            ))}
          </div>
        )}

        {/* Baris Bawah: Sekretaris Himpunan & Bendahara Himpunan */}
        {bottomTier.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
            {bottomTier.map((member, idx) => (
              <MemberCard
                key={member.nama}
                member={member}
                isHighlighted
                delayIndex={idx + 2}
                wrapperClassName="w-[calc(50%-8px)] sm:w-[200px] md:w-[220px] max-w-[220px]"
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // 2. Format Divisi Reguler: Ketua di atas, Anggota di bawahnya
  const ketua = divisi.ketua || (divisi.anggota && divisi.anggota[0]);
  const otherMembers = (divisi.anggota || []).filter(
    (m) => m.nama !== ketua?.nama
  );

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Divisi */}
      <div className="text-center max-w-2xl mx-auto">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-sm">
          {divisi.nama}
        </h3>
        {divisi.deskripsi && (
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {divisi.deskripsi}
          </p>
        )}
      </div>

      {/* Ketua Divisi di Atas */}
      {ketua && (
        <div className="flex justify-center">
          <MemberCard
            member={ketua}
            jabatanFallback="Ketua Divisi"
            isHighlighted
            delayIndex={0}
            wrapperClassName="w-[190px] sm:w-[220px]"
          />
        </div>
      )}

      {/* Anggota Divisi di Bawahnya */}
      {otherMembers.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {otherMembers.map((member, mIdx) => (
            <MemberCard
              key={member.nama + mIdx}
              member={member}
              jabatanFallback="Anggota Divisi"
              delayIndex={mIdx + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
