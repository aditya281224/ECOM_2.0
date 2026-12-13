import { useState, useEffect } from "react";
import { Link } from "react-router";

const SLIDES = [
  {
    eyebrow: "Autumn / Winter Editorial",
    quote: "Style is the quiet architecture of confidence.",
    subtext:
      "Minimal silhouettes, timeless textures, and deliberate craftsmanship built for everyday presence.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "Obsidian & Gold Capsule",
    quote: "Wear what speaks before you say a word.",
    subtext:
      "Curated pieces from independent creators—refined in detail, effortless in motion.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "Modern Atelier",
    quote: "Luxury lives in restraint, not excess.",
    subtext:
      "Discover limited-run essentials designed to outlast every passing season.",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[current];

  return (
    <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-2xl overflow-hidden border border-[#27272a] bg-[#131313]">
      {/* Slides */}
      {SLIDES.map((item, idx) => (
        <div
          key={item.eyebrow}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={item.image}
            alt={item.eyebrow}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e]/95 via-[#0e0e0e]/70 to-[#0e0e0e]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e]/85 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end sm:justify-center px-6 sm:px-12 lg:px-16 pb-16 sm:pb-0 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-400 mb-3">
          {slide.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#e5e2e1] leading-[1.15] mb-4">
          &ldquo;{slide.quote}&rdquo;
        </h1>
        <p className="text-sm sm:text-[0.9375rem] leading-6 text-[#d8c3ad] max-w-lg mb-7">
          {slide.subtext}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0e0e0e] text-sm font-semibold transition-all duration-200 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]"
          >
            <span>Explore Collection</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-8 z-10 flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={prevSlide}
          className="w-9 h-9 rounded-full bg-[#0e0e0e]/80 backdrop-blur-md border border-[#27272a] hover:border-amber-500/60 text-[#e5e2e1] flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={nextSlide}
          className="w-9 h-9 rounded-full bg-[#0e0e0e]/80 backdrop-blur-md border border-[#27272a] hover:border-amber-500/60 text-[#e5e2e1] flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Indicator dots */}
      <div className="absolute bottom-6 left-6 sm:left-12 lg:left-16 z-10 flex items-center gap-2">
        {SLIDES.map((item, idx) => (
          <button
            key={item.eyebrow}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === current
                ? "w-7 bg-amber-500"
                : "w-2 bg-[#e5e2e1]/30 hover:bg-[#e5e2e1]/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
