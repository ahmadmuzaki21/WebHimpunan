import React from 'react';
import DepartemenGrid from './DepartemenGrid';
import ProgramFeatured from './ProgramFeatured';

export default function DivisiFrame({ divisi }) {
  return (
    <section className="py-6 sm:py-10 px-4 sm:px-6 max-w-6xl mx-auto">
      <div
        key={divisi.id}
        className="animate-fadeIn space-y-10 sm:space-y-14"
      >
        {/* 1. Anggota & Pimpinan Divisi / BPH */}
        <DepartemenGrid divisi={divisi} />

        {/* 2. Program Kerja Unggulan Divisi */}
        {divisi.program && divisi.program.length > 0 && (
          <ProgramFeatured divisi={divisi} />
        )}
      </div>
    </section>
  );
}
