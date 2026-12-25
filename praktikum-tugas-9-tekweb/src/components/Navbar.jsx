import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Movies' },
  { to: '/users', label: 'Members' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      {/* Garis progres emas di paling atas saat berpindah halaman */}
      <div
        key={`bar-${location.pathname}`}
        className="animate-route-bar h-[3px] w-full bg-gradient-to-r from-[#001b3a] via-[#dfb55b] to-[#b88928]"
      />

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo bar.movie: teks membelah dari titik emas + pesawat mengorbit */}
        <Link
          to="/"
          key={`logo-${location.pathname}`}
          className="font-display group relative inline-flex items-center px-2 py-1 text-2xl font-extrabold tracking-tight text-[#001b3a] select-none"
        >
          {/* Jejak lingkaran orbit tipis di belakang logo */}
          <span
            aria-hidden="true"
            className="animate-orbit-ring pointer-events-none absolute -inset-x-3 inset-y-0 rounded-full border border-dashed border-[#dfb55b]"
          />

          {/* Teks "bar" muncul keluar ke kiri dari titik */}
          <span className="animate-emerge-left relative z-10 inline-block">
            bar
          </span>

          {/* Titik emas pusat */}
          <span className="animate-dot-core relative z-10 mx-0.5 inline-block h-2 w-2 rounded-full bg-[#dfb55b] transition-transform duration-300 group-hover:scale-150" />

          {/* Teks "movie" muncul keluar ke kanan dari titik */}
          <span className="animate-emerge-right relative z-10 inline-block">
            movie
          </span>

          {/* Ikon pesawat yang terbang mengorbit mengelilingi teks */}
          <span
            aria-hidden="true"
            className="animate-plane-orbit pointer-events-none absolute top-1/2 left-1/2 -mt-2.5 -ml-2.5"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 drop-shadow-[0_2px_4px_rgba(0,27,58,0.35)]"
              fill="none"
            >
              {/* Badan pesawat navy & sayap aksen emas */}
              <path
                d="M21 12L3.5 4.5L7.2 12L3.5 19.5L21 12Z"
                fill="#001b3a"
                stroke="#dfb55b"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M7.2 12H20.5"
                stroke="#dfb55b"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </Link>

        {/* Menu Navigasi */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? 'rounded-full bg-[#001b3a] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase'
                  : 'rounded-full px-4 py-2 text-xs font-bold tracking-wider text-slate-600 uppercase transition hover:text-[#001b3a]'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Tombol CTA */}
        <Link
          to="/products"
          className="rounded-full bg-[#dfb55b] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#001b3a] uppercase shadow-xs transition hover:bg-[#caa149]"
        >
          Beli Tiket
        </Link>
      </div>
    </header>
  );
}