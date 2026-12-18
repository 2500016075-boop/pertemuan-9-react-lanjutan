import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const featuredTrailers = [
    {
      id: 1,
      title: 'AVENGERS: DOOMSDAY',
      subtitle: 'IN CINEMAS DECEMBER 2026',
      genre: 'Action • Sci-Fi',
      rating: '13+',
      video: '/dr doom.mp4',
    },
    {
      id: 2,
      title: 'SUPERMAN',
      subtitle: 'IMAX & DOLBY ATMOS EXPERIENCE',
      genre: 'Action • Adventure',
      rating: 'SU',
      video: '/superman.mp4',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 pt-10 pb-8">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <span className="text-xs font-extrabold tracking-widest text-[#b88928] uppercase">
            Featured Trailers • 16:9 Preview
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-wide text-[#001b3a] uppercase mt-1">
            NOW SHOWING IN CINEMAS
          </h1>
        </div>
        <Link
          to="/products"
          className="text-xs font-extrabold uppercase tracking-wider text-slate-500 hover:text-[#001b3a] transition-colors"
        >
          Lihat Semua Film (6) →
        </Link>
      </div>

      {/* 2 Grid Video Trailer Utama Rasio 16:9 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {featuredTrailers.map((movie) => (
          <Link
            key={movie.id}
            to={`/products/${movie.id}`}
            className="group block rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-300 bg-slate-950"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <video
                src={movie.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

              <div className="absolute top-3.5 inset-x-3.5 flex justify-between items-center">
                <span className="bg-black/60 backdrop-blur-md text-amber-300 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-white/15">
                  ▶ Official Trailer
                </span>
                <span className="bg-white/95 text-[#001b3a] text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-sm">
                  {movie.rating}
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-amber-300 uppercase mb-1">
                    {movie.genre}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-black leading-tight tracking-tight">
                    {movie.title}
                  </h2>
                  <p className="text-[11px] text-white/75 font-medium tracking-wider mt-0.5">
                    {movie.subtitle}
                  </p>
                </div>

                <span className="shrink-0 bg-[#dfb55b] text-[#001b3a] font-extrabold text-[11px] uppercase tracking-wider px-4 py-2 rounded-full">
                  Pesan
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Banner Spotlight ke-6 Film */}
      <div className="mt-12 bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="inline-block bg-[#dfb55b]/25 text-[#8a6518] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
            bar.movie Spotlight
          </span>
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#001b3a]">
            Jelajahi Keenam Koleksi Film & Series Tayang Minggu Ini
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Tersedia juga Spider-Man, Dune: Part Three, James Bond, dan Breaking Bad Special Screening di halaman Movies.
          </p>
        </div>
        <Link
          to="/products"
          className="shrink-0 bg-[#001b3a] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full active:scale-95 transition-all"
        >
          Lihat Semua Film →
        </Link>
      </div>
    </div>
  );
}

export default Home;