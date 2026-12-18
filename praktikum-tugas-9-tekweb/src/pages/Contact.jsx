import React, { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <span className="text-xs font-extrabold tracking-widest text-[#b88928] uppercase">
        Layanan Pelanggan bar.movie
      </span>
      <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#001b3a] mt-1 mb-6">
        HUBUNGI KAMI
      </h1>

      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center">
          <h3 className="font-display text-xl font-extrabold text-emerald-800 mb-2">
            Pesan Terkirim!
          </h3>
          <p className="text-sm text-emerald-700 mb-6">
            Terima kasih telah menghubungi tim bioskop <strong>bar.movie</strong>.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2.5 bg-[#001b3a] text-white text-xs font-bold uppercase tracking-wider rounded-full active:scale-95 transition-transform"
          >
            Kirim Pesan Lagi
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
        >
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Masukkan nama Anda"
              className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#001b3a]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="nama@email.com"
              className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#001b3a]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              Pesan / Keluhan Tiket
            </label>
            <textarea
              required
              rows={4}
              placeholder="Tulis pesan Anda di sini..."
              className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#001b3a]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#dfb55b] hover:bg-[#d3a749] text-[#001b3a] font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-sm active:scale-95 transition-all"
          >
            Kirim Pesan
          </button>
        </form>
      )}
    </div>
  );
}

export default Contact;