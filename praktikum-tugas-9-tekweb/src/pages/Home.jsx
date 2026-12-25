import { useState } from 'react';
import { Link } from 'react-router-dom';
import DoomEasterEgg from '../components/DoomEasterEgg';

const featuredTrailers = [
  {
    id: 1,
    title: 'AVENGERS: DOOMSDAY',
    genre: 'ACTION • SCI-FI',
    rating: '13+',
    subtitle: 'IN CINEMAS DECEMBER 2026',
    video: '/dr doom.mp4',
  },
  {
    id: 2,
    title: 'SUPERMAN',
    genre: 'ACTION • ADVENTURE',
    rating: 'SU',
    subtitle: 'IMAX & DOLBY ATMOS EXPERIENCE',
    video: '/superman.mp4',
  },
];

const spotlightItems = [
  {
    id: 1,
    badge: 'BOX OFFICE #1',
    metric: '1.7M+ Tickets Booked',
    headline: 'Avengers: Doomsday Dominates December 2026 Cinema Screens',
    video: '/dr doom.mp4',
  },
  {
    id: 2,
    badge: 'IMAX FEATURE',
    metric: 'All Ages • 142 Min',
    headline: 'Superman Brings a Bold New Era of Hope to Theatres This Month',
    video: '/superman.mp4',
  },
  {
    id: 4,
    badge: 'SCI-FI EPIC',
    metric: '13+ • 165 Min',
    headline: 'Dune: Part Three Continues the Arrakis Saga in Stunning Scale',
    video: '/dune 3.mp4',
  },
  {
    id: 3,
    badge: 'FAN FAVORITE',
    metric: 'All Ages • 148 Min',
    headline: 'Spider-Man: Brand New Day Swings Into Weekend Prime Slots',
    video: '/spider man.mp4',
  },
  {
    id: 5,
    badge: 'ACTION THRILLER',
    metric: '17+ • 150 Min',
    headline: 'James Bond: No Time Left Delivers High-Stakes Espionage',
    video: '/james bond.mp4',
  },
  {
    id: 6,
    badge: 'SPECIAL SCREENING',
    metric: '17+ • 138 Min',
    headline: 'Breaking Bad: The Movie Hits Selected Studios for Limited Run',
    video: '/breaking bad.mp4',
  },
];

const featuredEditorialNews = [
  {
    id: 1,
    title: 'Avengers: Doomsday — The Biggest Sci-Fi Event Showing This December',
    date: 'Now Playing • December 2026',
    excerpt:
      'Doctor Doom steps into the spotlight as Earth’s mightiest heroes face their gravest multiversal threat yet. Reserve your studio seats early for prime evening screenings.',
    genre: 'Action • Sci-Fi',
    duration: '158 min',
    video: '/dr doom.mp4',
  },
  {
    id: 4,
    title: 'Dune: Part Three — Experience the Desert Empire on the Big Screen',
    date: 'Now Playing • December 2026',
    excerpt:
      'Visually breathtaking and packed with political intrigue, Dune: Part Three stands out as one of this month’s highest-rated theatrical experiences.',
    genre: 'Adventure • Sci-Fi',
    duration: '165 min',
    video: '/dune 3.mp4',
  },
  {
    id: 2,
    title: 'Superman — High-Flying Action for Every Generation of Moviegoers',
    date: 'Now Playing • December 2026',
    excerpt:
      'Rated for all audiences, Superman combines heart, spectacle, and crisp sound design across all four daily showtimes at bar.movie.',
    genre: 'Action • Adventure',
    duration: '142 min',
    video: '/superman.mp4',
  },
];

const moreThisMonthList = [
  {
    id: 3,
    title: "Spider-Man: Brand New Day Lights Up December's Action Lineup",
    meta: 'Action • Superhero • 148 min • SU',
  },
  {
    id: 5,
    title: 'James Bond: No Time Left Brings Non-Stop Thriller Intensity',
    meta: 'Action • Thriller • 150 min • 17+',
  },
  {
    id: 6,
    title: 'Breaking Bad: The Movie Exclusive Theatrical Screening This Month',
    meta: 'Crime • Drama • 138 min • 17+',
  },
  {
    id: 1,
    title: 'Evening Showtimes (19:15 & 21:45) Now Open for All 6 Titles',
    meta: 'Daily Schedule • Studio 1–6',
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + spotlightItems.length) % spotlightItems.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % spotlightItems.length);
  };

  const visibleSpotlights = [0, 1, 2].map(
    (offset) => spotlightItems[(activeSlide + offset) % spotlightItems.length]
  );

  const handlePreviewEnter = (e) => {
    e.currentTarget.play().catch(() => {});
  };

  const handlePreviewLeave = (e) => {
    e.currentTarget.pause();
    e.currentTarget.currentTime = 0;
  };

  return (
    <div className="bg-white">
      {/* SECTION 1: FEATURED TRAILERS */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#b88928] uppercase">
              FEATURED TRAILERS • 16:9 PREVIEW
            </p>
            <h1 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[#001b3a] sm:text-3xl">
              NOW SHOWING IN CINEMAS
            </h1>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#001b3a] uppercase transition hover:text-[#b88928]"
          >
            LIHAT SEMUA FILM (6) <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredTrailers.map((movie) => (
            <div
              key={movie.id}
              className="group relative aspect-video overflow-hidden rounded-3xl border border-slate-200 bg-[#001b3a] shadow-sm"
            >
              <video
                src={movie.video}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001b3a]/95 via-[#001b3a]/30 to-transparent" />

              <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold tracking-wider text-[#dfb55b] uppercase backdrop-blur-sm">
                  ▶ OFFICIAL TRAILER
                </span>
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-[#001b3a] shadow">
                  {movie.rating}
                </span>
              </div>

              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-[#dfb55b] uppercase">
                    {movie.genre}
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {movie.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium tracking-wider text-slate-200 uppercase">
                    {movie.subtitle}
                  </p>
                </div>

                <Link
                  to={`/products/${movie.id}`}
                  className="shrink-0 rounded-full bg-[#dfb55b] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#001b3a] uppercase shadow-md transition hover:bg-[#caa149]"
                >
                  PESAN
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: BAR.MOVIE SPOTLIGHT (TIX ID SPOTLIGHT STYLE) */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#b88928] uppercase">
                BAR.MOVIE
              </p>
              <h2 className="font-display mt-0.5 text-2xl font-extrabold tracking-tight text-[#001b3a] uppercase sm:text-3xl">
                SPOTLIGHT
              </h2>
            </div>

            <span className="hidden rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 sm:inline-block">
              December 2026 Highlights
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleSpotlights.map((item) => (
              <Link
                key={`${item.id}-${item.badge}`}
                to={`/products/${item.id}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#001b3a] shadow-sm">
                  <video
                    src={item.video}
                    preload="metadata"
                    muted
                    loop
                    playsInline
                    onMouseEnter={handlePreviewEnter}
                    onMouseLeave={handlePreviewLeave}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001b3a]/90 via-[#001b3a]/25 to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="rounded-md bg-[#dfb55b] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#001b3a] uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-white">
                    <span className="text-xs font-bold tracking-wide text-[#dfb55b]">
                      {item.metric}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-200 group-hover:underline">
                      Book Seat →
                    </span>
                  </div>
                </div>

                <h3 className="font-display mt-3.5 line-clamp-2 text-base leading-snug font-bold text-[#001b3a] transition group-hover:text-[#b88928]">
                  {item.headline}
                </h3>
              </Link>
            ))}
          </div>

          {/* Carousel Controls: Left Arrow, Dots, Right Arrow */}
          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous spotlight"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-bold text-[#001b3a] shadow-xs transition hover:border-[#001b3a] hover:bg-[#001b3a] hover:text-white"
            >
              ←
            </button>

            <div className="flex items-center gap-2">
              {spotlightItems.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to spotlight ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    activeSlide === index
                      ? 'w-6 bg-[#001b3a]'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next spotlight"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-bold text-[#001b3a] shadow-xs transition hover:border-[#001b3a] hover:bg-[#001b3a] hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: NOW SHOWING THIS MONTH (TIX NOW STYLE) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#b88928] uppercase">
              DECEMBER 2026 LINEUP
            </p>
            <h2 className="font-display mt-0.5 text-2xl font-extrabold tracking-tight text-[#001b3a] uppercase sm:text-3xl">
              NOW SHOWING THIS MONTH
            </h2>
          </div>

          <Link
            to="/products"
            className="text-xs font-bold tracking-wider text-[#001b3a] uppercase transition hover:text-[#b88928]"
          >
            EXPLORE ALL MOVIES →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Featured Movie Stories */}
          <div className="space-y-8 lg:col-span-8">
            {featuredEditorialNews.map((story) => (
              <article
                key={story.id}
                className="group flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-slate-300 sm:flex-row sm:items-center"
              >
                <Link
                  to={`/products/${story.id}`}
                  className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-[#001b3a] sm:w-64"
                >
                  <video
                    src={story.video}
                    preload="metadata"
                    muted
                    loop
                    playsInline
                    onMouseEnter={handlePreviewEnter}
                    onMouseLeave={handlePreviewLeave}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#dfb55b] uppercase">
                    {story.duration}
                  </span>
                </Link>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#b88928]">{story.genre}</span>
                    <span>•</span>
                    <span>{story.date}</span>
                  </div>

                  <Link to={`/products/${story.id}`}>
                    <h3 className="font-display mt-1.5 text-lg leading-snug font-bold text-[#001b3a] transition group-hover:text-[#b88928]">
                      {story.title}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {story.excerpt}
                  </p>

                  <div className="mt-3">
                    <Link
                      to={`/products/${story.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#001b3a] uppercase transition hover:text-[#b88928]"
                    >
                      Select Showtime & Seats <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Right Column: MORE THIS MONTH Sidebar */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
              <div className="border-b-2 border-[#001b3a] pb-3">
                <h3 className="font-display text-sm font-extrabold tracking-widest text-[#001b3a] uppercase">
                  MORE THIS MONTH
                </h3>
              </div>

              <div className="divide-y divide-slate-200">
                {moreThisMonthList.map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    to={`/products/${item.id}`}
                    className="group block py-4 first:pt-4 last:pb-1"
                  >
                    <h4 className="font-display text-sm leading-snug font-bold text-[#001b3a] transition group-hover:text-[#b88928]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs font-medium text-slate-500">
                      {item.meta}
                    </p>
                  </Link>
                ))}
              </div>

              <Link
                to="/products"
                className="mt-6 block w-full rounded-xl bg-[#001b3a] py-3 text-center text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[#002957]"
              >
                View Full December Catalog
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Animasi Pop-Out Doctor Doom khusus halaman Home */}
      <DoomEasterEgg />
    </div>
  );
}