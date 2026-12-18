import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const navClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all ${
      isActive
        ? 'bg-[#001b3a] text-[#dfb55b] shadow-sm'
        : 'text-slate-600 hover:text-[#001b3a] hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <nav className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo bar.movie */}
        <NavLink
          to="/"
          className="font-display text-2xl sm:text-[26px] font-black tracking-tight text-[#001b3a] flex items-baseline select-none"
        >
          <span>bar</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#dfb55b] mx-0.5" />
          <span>movie</span>
        </NavLink>

        {/* Menu Navigasi */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navClass}>
            Movies
          </NavLink>
          <NavLink to="/users" className={navClass}>
            Members
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </div>

        {/* Tombol CTA */}
        <NavLink
          to="/products"
          className="hidden md:inline-flex items-center bg-[#dfb55b] hover:bg-[#d3a749] text-[#001b3a] font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-sm active:scale-95 transition-all"
        >
          Beli Tiket
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;