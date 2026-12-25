import { useEffect, useState } from 'react';

const SHARDS = [
  { tx: '-140px', ty: '-95px', rot: '-140deg', size: 'h-2.5 w-4', color: 'from-amber-200 to-sky-400' },
  { tx: '145px', ty: '-90px', rot: '160deg', size: 'h-3 w-4', color: 'from-emerald-200 to-emerald-500' },
  { tx: '-165px', ty: '20px', rot: '-210deg', size: 'h-2 w-5', color: 'from-sky-200 to-amber-400' },
  { tx: '170px', ty: '25px', rot: '190deg', size: 'h-2.5 w-5', color: 'from-emerald-300 to-slate-500' },
  { tx: '-115px', ty: '105px', rot: '-110deg', size: 'h-3.5 w-3.5', color: 'from-amber-300 to-sky-500' },
  { tx: '120px', ty: '100px', rot: '135deg', size: 'h-3 w-4', color: 'from-emerald-200 to-teal-500' },
  { tx: '0px', ty: '-120px', rot: '95deg', size: 'h-3.5 w-2.5', color: 'from-amber-200 to-emerald-400' },
  { tx: '0px', ty: '120px', rot: '-85deg', size: 'h-3 w-3', color: 'from-sky-300 to-emerald-400' },
];

export default function DoomEasterEgg() {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="animate-doom-backdrop pointer-events-none fixed top-24 left-1/2 z-40 flex h-56 w-full max-w-3xl -translate-x-1/2 items-center justify-center overflow-visible"
    >
      {/* Aura latar dual-energi di bagian atas */}
      <div className="absolute -translate-x-20 h-52 w-52 rounded-full bg-sky-500/25 blur-3xl" />
      <div className="absolute translate-x-20 h-52 w-52 rounded-full bg-emerald-500/25 blur-3xl" />

      {/* SISI KIRI / TENGAH AWAL: EMBLEM AVENGERS "A" */}
      <div className="animate-avengers-clash absolute flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-40 w-40 rounded-full border-4 border-[#dfb55b]/80 shadow-[0_0_45px_rgba(56,189,248,0.85),inset_0_0_28px_rgba(223,181,91,0.65)] sm:h-48 sm:w-48" />

          <svg
            viewBox="0 0 220 220"
            className="relative h-36 w-36 drop-shadow-[0_0_24px_rgba(56,189,248,0.9)] sm:h-44 sm:w-44"
            fill="none"
          >
            <defs>
              <linearGradient id="avengersSteel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#cbd5e1" />
                <stop offset="85%" stopColor="#dfb55b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id="avengersCore" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.55" />
                <stop offset="70%" stopColor="#001b3a" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
              </radialGradient>
            </defs>

            <circle cx="110" cy="110" r="82" fill="url(#avengersCore)" />

            <path
              d="M110 30C65.8 30 30 65.8 30 110C30 154.2 65.8 190 110 190C132.4 190 152.7 180.8 167.2 165.9L153.5 152.5C142.5 163.8 127.1 170.8 110 170.8C76.4 170.8 49.2 143.6 49.2 110C49.2 76.4 76.4 49.2 110 49.2C128.4 49.2 144.9 57.4 156 70.3L170.2 57.5C155.5 40.6 134 30 110 30Z"
              fill="url(#avengersSteel)"
              stroke="#001b3a"
              strokeWidth="2.5"
            />

            <path
              d="M114 34L62 178H86L98 143H130V162L162 133L130 104V123H105L118 85V105H138V34H114Z"
              fill="url(#avengersSteel)"
              stroke="#001b3a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span className="font-display mt-2 rounded-full border border-sky-400/50 bg-[#001b3a]/90 px-3 py-0.5 text-[10px] font-extrabold tracking-[0.22em] text-[#dfb55b] uppercase shadow-md">
          AVENGERS
        </span>
      </div>

      {/* GELOMBANG BENTURAN & SERPIHAN ENERGI DI TENGAH */}
      <div className="animate-clash-wave absolute h-36 w-36 rounded-full border-4 border-[#dfb55b] bg-gradient-to-r from-sky-400/35 to-emerald-400/35 shadow-[0_0_70px_#34d399]" />

      {SHARDS.map((shard, index) => (
        <span
          key={index}
          style={{
            '--tx': shard.tx,
            '--ty': shard.ty,
            '--rot': shard.rot,
          }}
          className={`animate-doom-shard absolute rounded-xs bg-gradient-to-br ${shard.color} shadow-[0_0_10px_rgba(255,255,255,0.8)] ${shard.size}`}
        />
      ))}

      {/* SISI KANAN: MEDALI DOCTOR DOOM */}
      <div className="animate-doom-clash absolute flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <div className="absolute h-40 w-40 rounded-full border-4 border-emerald-400/80 shadow-[0_0_45px_#10b981,inset_0_0_28px_#10b981] sm:h-48 sm:w-48" />

          <svg
            viewBox="0 0 220 220"
            className="relative h-36 w-36 drop-shadow-[0_0_28px_rgba(52,211,153,0.95)] sm:h-44 sm:w-44"
            fill="none"
          >
            <defs>
              <linearGradient id="crestRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id="crestInner" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="65%" stopColor="#065f46" />
                <stop offset="100%" stopColor="#022c22" />
              </radialGradient>
              <linearGradient id="doomFaceMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="55%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
            </defs>

            <circle
              cx="110"
              cy="110"
              r="86"
              fill="url(#crestInner)"
              stroke="url(#crestRim)"
              strokeWidth="10"
            />
            <circle
              cx="110"
              cy="110"
              r="78"
              stroke="#4ade80"
              strokeWidth="2"
              strokeOpacity="0.85"
            />

            <path
              d="M54 162C46 116 60 48 110 40C160 48 174 116 166 162C148 180 72 180 54 162Z"
              fill="#064e3b"
              stroke="#34d399"
              strokeWidth="2"
            />
            <path
              d="M68 156C64 116 74 62 110 54C146 62 156 116 152 156C136 170 84 170 68 156Z"
              fill="#020617"
            />

            <path
              d="M78 88L110 74L142 88L138 140L110 158L82 140L78 88Z"
              fill="url(#doomFaceMetal)"
              stroke="#1e293b"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            <path
              d="M80 96L106 105L110 98L114 105L140 96"
              stroke="#0f172a"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            <polygon points="86,105 103,109 99,115 87,111" fill="#4ade80" />
            <polygon points="134,105 117,109 121,115 133,111" fill="#4ade80" />

            <path
              d="M88 126H132L128 145L110 154L92 145L88 126Z"
              fill="#94a3b8"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <line x1="98" y1="129" x2="98" y2="145" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="104" y1="129" x2="104" y2="149" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="110" y1="129" x2="110" y2="151" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="116" y1="129" x2="116" y2="149" stroke="#0f172a" strokeWidth="2.2" />
            <line x1="122" y1="129" x2="122" y2="145" stroke="#0f172a" strokeWidth="2.2" />
          </svg>
        </div>

        <span className="font-display mt-2 rounded-full border border-emerald-400/50 bg-[#022c22]/90 px-3 py-0.5 text-[10px] font-extrabold tracking-[0.22em] text-emerald-300 uppercase shadow-md">
          DR. DOOM
        </span>
      </div>

      {/* LENCANA JUDUL GABUNGAN DI BAWAH BENTURAN */}
      <div className="animate-clash-banner absolute translate-y-28 sm:translate-y-32">
        <div className="rounded-full border border-white/20 bg-[#001b3a]/95 px-5 py-1.5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md">
          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-white uppercase">
            AVENGERS <span className="text-[#dfb55b]">⚡</span>{' '}
            <span className="text-emerald-400">DOOMSDAY</span>
          </span>
        </div>
      </div>
    </div>
  );
}