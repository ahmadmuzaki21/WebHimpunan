import React from "react";
import { Mail, MapPin, Globe } from "lucide-react";
import { siteConfig } from "../data/site";

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="border-t border-brand-border bg-brand-dark/95 text-slate-300 pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 3-Column Grid on Tablet/Desktop, 1-Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Column 1: Organization Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src={siteConfig.logo || "/images/logo himafortic.png"}
                alt="Logo HIMAFORTIC"
                className="h-8 w-auto object-contain"
                width="32"
                height="32"
              />
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-base sm:text-lg tracking-wider text-white leading-none">
                  HIMA<span className="text-brand-cyan">FORTIC</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold text-slate-400 tracking-widest uppercase leading-none mt-1">
                  Himpunan Mahasiswa Informatika
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Column 2: Navigasi Utama */}
          <div className="space-y-3">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              Navigasi Utama
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-brand-cyan transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-border group-hover:bg-brand-cyan transition-colors" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Kontak Resmi & Social Media */}
          <div className="space-y-3">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              Kontak Resmi
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-brand-cyan transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0" />
                <a
                  href={siteConfig.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-cyan transition-colors"
                >
                  {siteConfig.website}
                </a>
              </li>
            </ul>

            {/* Social Media: Inline SVGs */}
            <div className="pt-1">
              <p className="text-[11px] sm:text-xs uppercase font-semibold text-slate-400 tracking-wider mb-2">
                Ikuti Media Sosial:
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-brand-card hover:bg-brand-cyan hover:text-slate-950 text-white flex items-center justify-center border border-brand-border transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  aria-label="Instagram HIMAFORTIC"
                >
                  <svg
                    className="w-3.5 h-3.5 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href={siteConfig.socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-brand-card hover:bg-brand-cyan hover:text-slate-950 text-white flex items-center justify-center border border-brand-border transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  aria-label="TikTok HIMAFORTIC"
                >
                  <svg
                    className="w-3.5 h-3.5 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.92c0 1.94-.48 3.91-1.55 5.5-1.39 2.08-3.76 3.4-6.26 3.51-2.43.11-4.94-.85-6.57-2.65-1.78-1.96-2.43-4.78-1.73-7.3.7-2.52 2.66-4.57 5.18-5.32 1.17-.35 2.4-.42 3.61-.22v4.11c-.77-.24-1.63-.26-2.42-.04-1.17.33-2.11 1.29-2.46 2.47-.46 1.55.22 3.32 1.61 4.12 1.29.74 2.97.66 4.19-.2 1.05-.74 1.65-2 1.64-3.29V.02z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-6 border-t border-brand-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>{siteConfig.copyright} UNUGHA. All rights reserved.</p>
          <p>Dikelola oleh Divisi Tekwan</p>
        </div>
      </div>
    </footer>
  );
}
