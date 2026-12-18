import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-[#001b3a] text-white mt-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <Link
            to="/"
            className="font-display text-2xl font-black tracking-tight text-white inline-flex items-baseline"
          >
            <span>bar</span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#dfb55b] mx-0.5" />
            <span>movie</span>
          </Link>
          <p className="text-xs text-slate-400 mt-1">
            Praktikum 9 Teknologi Web • React Router DOM
          </p>
        </div>

        <div className="flex gap-6 text-xs font-semibold text-slate-300">
          <Link to="/" className="hover:text-[#dfb55b] transition-colors">
            Home
          </Link>
          <Link to="/products" className="hover:text-[#dfb55b] transition-colors">
            Movies
          </Link>
          <Link to="/users" className="hover:text-[#dfb55b] transition-colors">
            Members
          </Link>
          <Link to="/about" className="hover:text-[#dfb55b] transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-[#dfb55b] transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;