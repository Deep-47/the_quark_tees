import React from 'react';

const ProductCard = ({ product, isVisible }) => {
  return (
    <article
      className={`product-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-slate-900/60 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.85)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_26px_65px_rgba(15,23,42,1)] ${
        isVisible ? 'visible' : ''
      }`}
    >
      <div className="relative mb-4 overflow-hidden rounded-xl bg-slate-800">
        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 via-cyan-500/10 to-purple-500/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-56 w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-50">{product.name}</h3>
          <p className="text-sm font-semibold text-cyan-300">
            ${product.price.toFixed(0)}
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-cyan-400/50 bg-gradient-to-r from-sky-500/80 via-cyan-400/80 to-purple-500/80 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;

