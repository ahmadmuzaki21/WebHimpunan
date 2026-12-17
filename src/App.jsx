import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisiMisi from './components/VisiMisi';
import DivisiCarousel from './components/DivisiCarousel';
import DivisiFrame from './components/DivisiFrame';
import Dokumentasi from './components/Dokumentasi';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { divisiList } from './data/divisi';

export default function App() {
  // State kartu divisi aktif (default kartu pertama: BPH)
  const [activeDivisiIndex, setActiveDivisiIndex] = useState(0);

  const activeDivisi = divisiList[activeDivisiIndex] || divisiList[0];

  return (
    <div className="relative min-h-screen bg-brand-dark text-slate-100 flex flex-col selection:bg-brand-cyan selection:text-slate-950 overflow-x-hidden">
      {/* 1. Navbar Fixed with blur */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Visi & Misi Section */}
        <VisiMisi />

        {/* 4. Struktur Organisasi Coverflow Carousel */}
        <DivisiCarousel
          activeIndex={activeDivisiIndex}
          onSelectDivisi={setActiveDivisiIndex}
        />

        {/* 5. Divisi Frame (Detail Divisi, Departemen Grid, Program Kerja) */}
        <DivisiFrame divisi={activeDivisi} />

        {/* 6. Dokumentasi Carousel */}
        <Dokumentasi />
      </main>

      {/* 7. Footer */}
      <Footer />

      {/* 8. Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
}
