import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Video Rasio 16:9 */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        <video
          src={movie.video}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 right-3 bg-white/95 text-[#001b3a] text-xs font-extrabold px-2.5 py-1 rounded-md shadow-sm">
          {movie.rating}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-center text-xs text-slate-500 mb-1.5">
          <span className="font-semibold text-[#001b3a]">{movie.genre}</span>
          <span>⏱ {movie.duration}</span>
        </div>

        <h3 className="font-display text-lg font-extrabold text-[#001b3a] mb-1">
          {movie.title}
        </h3>

        <p className="text-slate-600 font-bold text-sm mb-4">
          {formatRupiah(movie.price)}{' '}
          <span className="text-xs font-normal text-slate-400">/ tiket</span>
        </p>

        <Link
          to={`/products/${movie.id}`}
          className="mt-auto w-full text-center bg-[#dfb55b] hover:bg-[#d3a749] text-[#001b3a] font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl active:scale-95 transition-all"
        >
          Pilih Jadwal & Kursi
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;