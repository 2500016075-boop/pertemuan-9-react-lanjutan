import React, { useState, useEffect } from 'react';

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSeat, setActiveSeat] = useState(null);

  const seatCodes = ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B5'];
  const customNames = [
    'Akbar',
    'Rafli',
    'Nofal',
    'Guspi',
    'Fadhil',
    'Izazi',
    'Fatuh',
    'Guspi',
    'Imam',
    'Syakib',
  ];

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal mengambil data');
        return res.json();
      })
      .then((data) => {
        const mappedUsers = data.map((user, index) => ({
          ...user,
          displayName: customNames[index] || user.name,
        }));
        setUsers(mappedUsers);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <p className="text-center py-20 text-slate-500 font-semibold">
        Memuat denah studio bar.movie...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center py-20 text-red-600 font-semibold">
        Error: {error}
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
        <div>
          <span className="text-xs font-extrabold tracking-widest text-[#b88928] uppercase">
            Premiere Auditorium 1 • Live API Data
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001b3a] uppercase mt-1">
            MEMBER VIP SEATING MAP
          </h1>
        </div>
        <p className="text-slate-500 text-xs">
          Klik kursi untuk detail • Data dari{' '}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded text-[#001b3a] font-bold">
            useEffect
          </code>
        </p>
      </div>

      {/* Layar Bioskop + Pintu EXIT */}
      <div className="relative max-w-4xl mx-auto mb-14 pt-2">
        <div className="max-w-2xl mx-auto">
          <div className="relative h-28 sm:h-36 bg-gradient-to-b from-slate-900 via-[#001b3a] to-slate-900 border-2 border-slate-400 rounded-sm shadow-2xl flex flex-col items-center justify-end pb-4 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_70%)]" />
            <span className="relative font-display text-lg sm:text-2xl font-extrabold tracking-[0.35em] text-white/95">
              SCREEN
            </span>
          </div>
          <div className="h-8 mx-6 bg-gradient-to-b from-[#001b3a]/15 to-transparent" />
        </div>

        {/* Tanda EXIT di kanan */}
        <div className="hidden md:flex flex-col items-center absolute right-2 bottom-2">
          <span className="bg-emerald-600 text-white text-[9px] font-black tracking-widest px-2 py-0.5 rounded-t">
            EXIT
          </span>
          <div className="w-8 h-12 border-2 border-slate-400 bg-slate-50 rounded-b-sm flex items-center justify-end pr-1">
            <span className="w-1 h-1 rounded-full bg-slate-500" />
          </div>
        </div>
      </div>

      {/* Denah 5 Kolom x 2 Baris Kursi Bioskop Merah */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-5">
        {users.map((user, index) => {
          const isLeftAisle = index % 5 === 0;
          const isSelected = activeSeat?.id === user.id;

          const headrestBg = isSelected
            ? 'bg-gradient-to-b from-amber-500 to-amber-600'
            : 'bg-gradient-to-b from-[#dc2626] via-[#b91c1c] to-[#991b1b] group-hover:from-[#ef4444] group-hover:to-[#b91c1c]';

          const backrestBg = isSelected
            ? 'bg-gradient-to-b from-amber-500 to-amber-600'
            : 'bg-gradient-to-b from-[#b91c1c] via-[#991b1b] to-[#7f1d1d]';

          const cushionBg = isSelected
            ? 'bg-gradient-to-b from-amber-400 to-amber-600'
            : 'bg-gradient-to-b from-[#dc2626] to-[#7f1d1d]';

          return (
            <div
              key={user.id}
              onClick={() => setActiveSeat(isSelected ? null : user)}
              className={`group cursor-pointer select-none flex flex-col items-center transition-all duration-200 hover:-translate-y-2 active:scale-95 ${
                isLeftAisle ? 'lg:mr-8' : ''
              }`}
            >
              {/* 1. Headrest */}
              <div
                className={`w-[72%] h-10 rounded-t-[22px] border-b border-black/30 shadow-inner flex items-center justify-center transition-all ${headrestBg}`}
              >
                <span
                  className={`font-display text-xs font-extrabold tracking-wider ${
                    isSelected ? 'text-[#001b3a]' : 'text-amber-300'
                  }`}
                >
                  {seatCodes[index]}
                </span>
              </div>

              {/* 2. Sandaran Punggung + Cup Holder */}
              <div className="relative w-full flex items-end justify-center -mt-0.5">
                <div className="flex flex-col items-center z-10 -mr-1.5">
                  <div className="w-5 h-3.5 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-t-md border border-zinc-600 shadow" />
                  <div className="w-3.5 h-16 bg-gradient-to-r from-zinc-800 to-zinc-700 border-x border-zinc-900" />
                </div>

                <div
                  className={`w-[74%] min-h-[112px] rounded-t-lg px-2.5 py-2.5 flex flex-col justify-between items-center shadow-md border-x border-black/25 transition-all ${backrestBg}`}
                >
                  <div className="w-full h-3 rounded-md bg-black/15 border border-white/10" />

                  <div className="w-full py-2 px-1.5 my-1 rounded-lg bg-black/25 border border-white/15 text-center shadow-inner">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-amber-200/80">
                      Seat
                    </p>
                    <h3 className="font-display text-base font-black text-white uppercase tracking-tight truncate">
                      {user.displayName}
                    </h3>
                  </div>

                  <div className="w-full h-3 rounded-md bg-black/15 border border-white/10" />
                </div>

                <div className="flex flex-col items-center z-10 -ml-1.5">
                  <div className="w-5 h-3.5 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-t-md border border-zinc-600 shadow" />
                  <div className="w-3.5 h-16 bg-gradient-to-r from-zinc-700 to-zinc-800 border-x border-zinc-900" />
                </div>
              </div>

              {/* 3. Bantalan Dudukan */}
              <div
                className={`w-[80%] h-5 -mt-0.5 rounded-lg shadow-md border-t border-white/20 z-10 transition-all ${cushionBg}`}
              />

              {/* 4. Kaki Kursi */}
              <div className="w-[74%] flex flex-col items-center">
                <div className="w-full h-2.5 bg-zinc-800 border-x border-zinc-900" />
                <div className="w-full flex justify-between items-end">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-4 bg-gradient-to-r from-zinc-800 to-zinc-600" />
                    <div className="w-5 h-1.5 bg-zinc-900 rounded-t-sm" />
                  </div>
                  <div className="flex-1 h-1.5 bg-zinc-700 mb-2" />
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-4 bg-gradient-to-r from-zinc-600 to-zinc-800" />
                    <div className="w-5 h-1.5 bg-zinc-900 rounded-t-sm" />
                  </div>
                </div>
                <div className="w-[90%] h-1.5 bg-black/15 rounded-full blur-[2px] mt-0.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Pemegang Kursi */}
      {activeSeat && (
        <div className="mt-12 bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#b88928]">
              Detail Pemegang Kursi
            </span>
            <h4 className="font-display text-lg font-extrabold text-[#001b3a]">
              {activeSeat.displayName} (@{activeSeat.displayName.toLowerCase()})
            </h4>
            <p className="text-xs text-slate-500">
              {activeSeat.displayName.toLowerCase()}@barmovie.id • {activeSeat.company.name}
            </p>
          </div>
          <button
            onClick={() => setActiveSeat(null)}
            className="px-5 py-2.5 bg-[#001b3a] text-white text-xs font-bold rounded-full active:scale-95 transition-transform"
          >
            Tutup Detail
          </button>
        </div>
      )}
    </div>
  );
}

export default UserAPI;