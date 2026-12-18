import React from 'react';

function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-10">
        <span className="inline-block bg-[#dfb55b]/30 text-[#8a6518] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
          Tentang Platform
        </span>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001b3a] mb-4">
          bar.movie — Platform Tiket Bioskop Modern
        </h1>

        <p className="text-slate-600 leading-relaxed mb-4">
          Website <strong className="text-[#001b3a]">bar.movie</strong> dirancang sebagai aplikasi
          Single Page Application (SPA) menggunakan React, React Router DOM, dan Tailwind CSS
          untuk memenuhi Tugas Praktikum 9 Mata Kuliah Teknologi Web.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <div className="bg-white p-5 rounded-xl border border-slate-200/80">
            <h3 className="font-display font-extrabold text-sm text-[#001b3a] mb-1">
              Client-Side Routing
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Perpindahan halaman instan tanpa reload menggunakan BrowserRouter, Routes, dan NavLink.
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200/80">
            <h3 className="font-display font-extrabold text-sm text-[#001b3a] mb-1">
              Dynamic Parameters
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Halaman detail film dan pemilihan kursi dinamis memanfaatkan hook useParams dan useNavigate.
            </p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200/80">
            <h3 className="font-display font-extrabold text-sm text-[#001b3a] mb-1">
              Live API Integration
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Denah kursi VIP pada halaman Members memuat data eksternal secara asinkron dengan useEffect.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;