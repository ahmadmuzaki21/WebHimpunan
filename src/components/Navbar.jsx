import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../data/site";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section
  useEffect(() => {
    const sectionIds = [
      "beranda",
      "tentang-kami",
      "struktur",
      "program-kerja",
      "dokumentasi",
    ];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: "-30% 0px -50% 0px",
          threshold: 0,
        },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Close mobile menu on Esc
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock scroll body when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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
      setActiveSection(targetId);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "h-16 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border shadow-lg shadow-black/20"
          : "h-16 sm:h-20 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
        {/* Logo with HIMAFORTIC text */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, "#beranda")}
          className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-lg"
          aria-label="Kembali ke Beranda HIMAFORTIC"
        >
          <img
            src={siteConfig.logo || "/images/logo himafortic.png"}
            alt="Logo HIMAFORTIC"
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            width="36"
            height="36"
          />
          <div className="flex flex-col text-left">
            <span className="font-extrabold text-base sm:text-lg tracking-wider text-white leading-none">
              HIMA<span className="text-brand-cyan">FORTIC</span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-slate-400 tracking-widest uppercase leading-none mt-1">
              Himpunan Mahasiswa Informatika
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Navigasi Utama"
        >
          {siteConfig.navLinks.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-md ${
                  isActive
                    ? "text-brand-cyan"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-brand-cyan rounded-full transition-all duration-300"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button with min 44x44px touch area */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          aria-label="Buka menu navigasi"
          aria-expanded={mobileMenuOpen}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer (Mounted to document.body via Portal to prevent header backdrop-filter interference) */}
      {mobileMenuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm lg:hidden transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          >
            <div
              className="fixed top-0 right-0 bottom-0 w-[82vw] max-w-xs bg-[#071930] border-l border-brand-border p-5 shadow-2xl flex flex-col justify-between"
              style={{ backgroundColor: "#071930" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Menu Navigasi Mobile"
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-brand-border">
                  <div className="flex items-center gap-2">
                    <img
                      src={siteConfig.logo || "/images/logo himafortic.png"}
                      alt="Logo HIMAFORTIC"
                      className="h-7 w-auto object-contain"
                      width="28"
                      height="28"
                    />
                    <div className="flex flex-col text-left">
                      <span className="font-extrabold text-sm tracking-wider text-white leading-none">
                        HIMA<span className="text-brand-cyan">FORTIC</span>
                      </span>
                      <span className="text-[9px] font-semibold text-slate-400 tracking-widest uppercase leading-none mt-0.5">
                        UNUGHA
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                    aria-label="Tutup menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Menu Items */}
                <div className="flex flex-col space-y-1.5 pt-4">
                  {siteConfig.navLinks.map((item) => {
                    const sectionId = item.href.replace("#", "");
                    const isActive = activeSection === sectionId;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? "bg-brand-cyan/15 text-brand-cyan font-semibold"
                            : "text-slate-200 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Footer with Instagram & TikTok SVGs */}
              <div className="pt-4 border-t border-brand-border">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2.5 text-center">
                  Media Sosial
                </p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={siteConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#0B2240] hover:bg-brand-cyan hover:text-slate-950 text-white flex items-center justify-center border border-brand-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                    aria-label="Instagram HIMAFORTIC"
                  >
                    <svg
                      className="w-4 h-4 fill-current"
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
                    className="w-10 h-10 rounded-full bg-[#0B2240] hover:bg-brand-cyan hover:text-slate-950 text-white flex items-center justify-center border border-brand-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                    aria-label="TikTok HIMAFORTIC"
                  >
                    <svg
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.92c0 1.94-.48 3.91-1.55 5.5-1.39 2.08-3.76 3.4-6.26 3.51-2.43.11-4.94-.85-6.57-2.65-1.78-1.96-2.43-4.78-1.73-7.3.7-2.52 2.66-4.57 5.18-5.32 1.17-.35 2.4-.42 3.61-.22v4.11c-.77-.24-1.63-.26-2.42-.04-1.17.33-2.11 1.29-2.46 2.47-.46 1.55.22 3.32 1.61 4.12 1.29.74 2.97.66 4.19-.2 1.05-.74 1.65-2 1.64-3.29V.02z" />
                    </svg>
                  </a>
                </div>
                <p className="text-[10px] text-slate-400 text-center mt-3">
                  {siteConfig.copyright} UNUGHA
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
