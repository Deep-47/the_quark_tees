import React from 'react';
import { Link } from 'react-router-dom';
import StarBackground from './StarBackground.jsx';

const Hero = () => {
  return (
    <section className="relative z-0 min-h-screen flex items-center justify-center overflow-hidden">
      <StarBackground />

      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(139,92,246,0.18),_transparent_60%)]" />

      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
          Quantum-grade apparel
        </p>

        <h1 className="mb-5 bg-gradient-to-r from-sky-400 via-cyan-300 to-purple-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl md:text-6xl">
          Where Science Meets Style
        </h1>

        <p className="mb-8 max-w-xl text-sm text-slate-300/90 sm:text-base">
          The Quark Tees blends theoretical physics with premium streetwear.
          Limited-run drops, lab-level fabrics, and designs inspired by the
          particles that shape our universe.
        </p>

        <div className="flex flex-col items-center gap-6">
          <Link
            to="/collection"
            className="inline-flex items-center justify-center rounded-full border border-cyan-400/60 bg-gradient-to-r from-sky-500 via-cyan-400 to-purple-500 px-8 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgba(56,189,248,0.6)] transition hover:scale-[1.02] hover:shadow-[0_0_55px_rgba(56,189,248,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Explore Collection
          </Link>

          <div className="flex flex-col items-center gap-1 text-xs text-slate-400">
            <span className="uppercase tracking-[0.25em]">Scroll to explore</span>
            <span className="flex h-8 w-px flex-col justify-between overflow-hidden rounded-full bg-slate-600/60">
              <span className="h-2 w-px animate-[pulse_1.9s_ease-in-out_infinite] bg-cyan-300/80" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

