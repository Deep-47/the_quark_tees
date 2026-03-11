import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-black/40 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="h-6 w-6 rounded-full bg-gradient-to-tr from-sky-400 via-cyan-400 to-purple-500 shadow-[0_0_30px_rgba(56,189,248,0.5)]" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-[0.32em] uppercase text-slate-300">
              The Quark
            </span>
            <span className="text-sm font-medium text-slate-100">Tees</span>
          </div>
        </Link>

        <div className="flex items-center gap-4 text-slate-200">
          <Link
            to="/collection"
            className="hidden text-sm font-medium text-slate-300 hover:text-slate-50 sm:inline"
          >
            Collection
          </Link>
          <button
            type="button"
            aria-label="Cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-400/60 hover:bg-white/10"
          >
            <span className="relative block h-4 w-4">
              <span className="absolute inset-x-0 bottom-0 mx-auto h-2 w-4 rounded-sm border border-current border-t-0" />
              <span className="absolute left-0 top-0 h-2 w-1 rounded-sm border border-current border-r-0" />
              <span className="absolute right-0 top-0 h-2 w-1 rounded-sm border border-current border-l-0" />
            </span>
          </button>
          <button
            type="button"
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-400/60 hover:bg-white/10 sm:hidden"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="h-[2px] w-4 rounded-full bg-current" />
              <span className="h-[2px] w-3 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

