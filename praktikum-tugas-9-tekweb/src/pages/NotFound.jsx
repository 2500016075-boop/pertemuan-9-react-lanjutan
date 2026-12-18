import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <h1 className="font-display text-7xl font-black text-slate-200 leading-none mb-2">
        404
      </h1>
      <h2 className="font-display text-2xl font-extrabold text-[#001b3a] mb-2">
        Halaman Tidak Ditemukan
      </h2>
      <p className="text-sm text-slate-500 mb-8">
        Maaf, rute halaman yang Anda tuju di <strong>bar.movie</strong> tidak tersedia.
      </p>
      <Link
        to="/"
        className="inline-block bg-[#001b3a] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full active:scale-95 transition-all"
      >
        Kembali ke Home
      </Link>
    </div>
  );
}

export default NotFound;