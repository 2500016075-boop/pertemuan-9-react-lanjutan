import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState('19:15');
  const [selectedSeats, setSelectedSeats] = useState(['C4']);
  const [booked, setBooked] = useState(false);

  const movies = [
    {
      id: 1,
      title: 'Avengers: Doomsday',
      price: 55000,
      genre: 'Action • Sci-Fi',
      rating: '13+',
      duration: '158 Menit',
      video: '/dr doom.mp4',
      description:
        'Pertempuran terbesar semesta Marvel dimulai ketika Victor von Doom memicu krisis multiverse yang memaksa seluruh pahlawan bersatu kembali.',
      specs: ['Studio: IMAX 2D', 'Bahasa: Inggris', 'Subtitle: Indonesia', 'Rating: 13+'],
    },
    {
      id: 2,
      title: 'Superman',
      price: 50000,
      genre: 'Action • Adventure',
      rating: 'SU',
      duration: '142 Menit',
      video: '/superman.mp4',
      description:
        'Clark Kent menyeimbangkan warisan Krypton dan kehidupannya sebagai jurnalis di Metropolis demi melindungi umat manusia.',
      specs: ['Studio: Dolby Atmos', 'Bahasa: Inggris', 'Subtitle: Indonesia', 'Rating: Semua Umur'],
    },
    {
      id: 3,
      title: 'Spider-Man: Brand New Day',
      price: 50000,
      genre: 'Action • Superhero',
      rating: 'SU',
      duration: '148 Menit',
      video: '/spider man.mp4',
      description:
        'Babak baru petualangan Peter Parker menjaga jalanan New York menghadapi ancaman musuh baru yang menguji batas kekuatannya.',
      specs: ['Studio: Regular 2D', 'Bahasa: Inggris', 'Subtitle: Indonesia', 'Rating: Semua Umur'],
    },
    {
      id: 4,
      title: 'Dune: Part Three',
      price: 60000,
      genre: 'Adventure • Sci-Fi',
      rating: '13+',
      duration: '165 Menit',
      video: '/dune 3.mp4',
      description:
        'Kelanjutan epik Paul Atreides di planet gurun Arrakis dalam menentukan masa depan kekaisaran galaksi.',
      specs: ['Studio: IMAX Premiere', 'Bahasa: Inggris', 'Subtitle: Indonesia', 'Rating: 13+'],
    },
    {
      id: 5,
      title: 'James Bond: No Time Left',
      price: 55000,
      genre: 'Action • Thriller',
      rating: '17+',
      duration: '150 Menit',
      video: '/james bond.mp4',
      description:
        'Agen 007 kembali menjalankan misi rahasia berisiko tinggi lintas negara demi menggagalkan ancaman senjata global.',
      specs: ['Studio: Premiere 2D', 'Bahasa: Inggris', 'Subtitle: Indonesia', 'Rating: 17+'],
    },
    {
      id: 6,
      title: 'Breaking Bad: The Movie',
      price: 50000,
      genre: 'Crime • Drama',
      rating: '17+',
      duration: '138 Menit',
      video: '/breaking bad.mp4',
      description:
        'Tayangan layar lebar spesial yang mengulas kembali perjalanan penuh ketegangan Walter White dan Jesse Pinkman di Albuquerque.',
      specs: ['Studio: Special Screen', 'Bahasa: Inggris', 'Subtitle: Indonesia', 'Rating: 17+'],
    },
  ];

  const showtimes = ['13:00', '16:10', '19:15', '21:45'];
  const rows = ['A', 'B', 'C', 'D'];
  const cols = [1, 2, 3, 4, 5, 6];
  const occupiedSeats = ['A3', 'B2', 'B3', 'C5', 'D1'];

  useEffect(() => {
    const found = movies.find((m) => m.id === Number(id));
    setMovie(found || null);
    setBooked(false);
  }, [id]);

  const toggleSeat = (seatId) => {
    if (occupiedSeats.includes(seatId)) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);

  if (!movie) {
    return (
      <div className="text-center py-20 px-6">
        <h2 className="text-2xl font-bold text-[#001b3a] mb-2">Film tidak ditemukan</h2>
        <p className="text-slate-500">Film dengan ID "{id}" tidak tersedia.</p>
        <button
          onClick={() => navigate('/products')}
          className="mt-6 px-6 py-3 bg-[#001b3a] text-white font-bold rounded-full text-xs uppercase tracking-wider active:scale-95 transition-transform"
        >
          ← Kembali ke Daftar Film
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <p className="mb-6 text-slate-400 text-xs font-bold uppercase tracking-wider">
        <Link to="/products" className="text-[#001b3a] hover:underline">
          Movies
        </Link>
        {' / '}
        <span>{movie.title}</span>
      </p>

      {/* Kartu Detail Film + Video Player 16:9 */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm mb-8">
        <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 shadow-md mb-6">
          <video
            src={movie.video}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-[#001b3a] text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded">
                {movie.rating}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {movie.genre} • {movie.duration}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-[#001b3a]">
              {movie.title}
            </h1>
          </div>

          <p className="text-2xl font-extrabold text-[#b88928]">
            {formatRupiah(movie.price)}{' '}
            <span className="text-xs font-normal text-slate-400">/ kursi</span>
          </p>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-6">{movie.description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          {movie.specs.map((spec, i) => (
            <div
              key={i}
              className="bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700"
            >
              {spec}
            </div>
          ))}
        </div>

        {/* Pilih Jam Tayang */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
            Pilih Jam Tayang
          </p>
          <div className="flex gap-2 flex-wrap">
            {showtimes.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold border transition-all active:scale-95 ${
                  selectedTime === time
                    ? 'bg-[#001b3a] text-white border-[#001b3a]'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-[#001b3a]'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Pilih Kursi Bioskop */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm text-center">
        <h3 className="font-display text-lg font-extrabold text-[#001b3a] uppercase mb-5">
          Pilih Kursi Studio ({selectedTime} WIB)
        </h3>

        <div className="max-w-sm mx-auto mb-8 py-1.5 bg-slate-100 border-t-4 border-[#001b3a] rounded-t-full text-[#001b3a] text-[11px] font-extrabold tracking-[0.25em]">
          LAYAR BIOSKOP
        </div>

        <div className="flex flex-col gap-2.5 items-center mb-6">
          {rows.map((row) => (
            <div key={row} className="flex gap-2">
              {cols.map((col) => {
                const seatId = `${row}${col}`;
                const isOccupied = occupiedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);

                return (
                  <button
                    key={seatId}
                    onClick={() => toggleSeat(seatId)}
                    disabled={isOccupied}
                    className={`w-9 h-9 rounded-t-lg rounded-b text-xs font-extrabold border transition-all duration-150 ${
                      isOccupied
                        ? 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#dfb55b] border-[#c69b3e] text-[#001b3a] scale-105 shadow-sm active:scale-90'
                        : 'bg-white border-slate-300 text-[#001b3a] hover:border-[#001b3a] hover:scale-110 active:scale-90'
                    }`}
                  >
                    {seatId}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6 text-xs font-semibold text-slate-500 mb-6">
          <span>⬜ Tersedia</span>
          <span className="text-[#b88928]">🟨 Dipilih ({selectedSeats.length})</span>
          <span className="text-slate-400">⬛ Terisi</span>
        </div>

        {booked ? (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl text-sm">
            🎟️ E-Ticket <strong>bar.movie</strong> berhasil dipesan untuk{' '}
            <strong>{movie.title}</strong> ({selectedTime} WIB) • Kursi{' '}
            <strong>{selectedSeats.join(', ')}</strong>!
          </div>
        ) : (
          <button
            onClick={() => selectedSeats.length > 0 && setBooked(true)}
            className="bg-[#dfb55b] hover:bg-[#d3a749] text-[#001b3a] font-extrabold text-xs uppercase tracking-wider px-8 py-4 rounded-full shadow-sm active:scale-95 transition-all"
          >
            Ringkasan Order ({selectedSeats.length} Kursi • {formatRupiah(selectedSeats.length * movie.price)})
          </button>
        )}
      </div>

      <button
        onClick={() => navigate(-1)}
        className="mt-7 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#001b3a] rounded-full text-xs font-extrabold uppercase tracking-wider active:scale-95 transition-all"
      >
        ← Kembali
      </button>
    </div>
  );
}

export default ProductDetail;