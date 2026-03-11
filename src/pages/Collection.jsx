import React from 'react';

const Collection = () => {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-black py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">
            Collection
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            The Quark Tees Collection
          </h1>
        </header>
        <p className="max-w-xl text-sm text-slate-400">
          This page is wired into the router and ready for backend integration.
          Future APIs will stream live product data, filters, and real-time
          availability into this grid.
        </p>
      </div>
    </section>
  );
};

export default Collection;

