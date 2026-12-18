import React, { useState } from 'react';
import MovieCard from '../components/MovieCard';

function ProductList() {
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Semua');

  const movies = [
    {
      id: 1,
      title: 'Avengers: Doomsday',
      price: 55000,
      genre: 'Sci-Fi',
      rating: '13+',
      duration: '158 Menit',
      video: '/dr doom.mp4',
    },
    {
      id: 2,
      title: 'Superman',
      price: 50000,
      genre: 'Action',
      rating: 'SU',
      duration: '142 Menit',
      video: '/superman.mp4',
    },
    {
      id: 3,
      title: 'Spider-Man: Brand New Day',
      price: 50000,
      genre: 'Action',
      rating: 'SU',
      duration: '148 Menit',
      video: '/spider man.mp4',
    },
    {
      id: 4,
      title: 'Dune: Part Three',
      price: 60000,
      genre: 'Sci-Fi',
      rating: '13+',
      duration: '165 Menit',
      video: '/dune 3.mp4',
    },
    {
      id: 5,
      title: 'James Bond: No Time Left',
      price: 55000,
      genre: 'Thriller',
      rating: '17+',
      duration: '150 Menit',
      video: '/james bond.mp4',
    },
    {
      id: 6,
      title: 'Breaking Bad: The Movie',
      price: 50000,
      genre: 'Drama',
      rating: '17+',
      duration: '138 Menit',
      video: '/breaking bad.mp4',
    },
  ];

  const genres = ['Semua', 'Action', 'Sci-Fi', 'Thriller', 'Drama'];

  const filteredMovies = movies.filter((movie) => {
    const matchSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchGenre = selectedGenre === 'Semua' || movie.genre === selectedGenre;
    return matchSearch && matchGenre;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-extrabold tracking-widest text-[#b88928] uppercase">
            Jadwal Bioskop bar.movie • 6 Tayangan Pilihan
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001b3a] mt-1">
            SEMUA FILM TAYANG
          </h1>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Cari judul film..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-full focus:outline-none focus:border-[#001b3a]"
          />
          <div className="flex gap-1.5 flex-wrap">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedGenre === genre
                    ? 'bg-[#001b3a] text-[#dfb55b]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid 6 Kartu Film 16:9 */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-center py-16 text-slate-400 font-semibold">
          Film "{search}" tidak ditemukan.
        </p>
      )}
    </div>
  );
}

export default ProductList;