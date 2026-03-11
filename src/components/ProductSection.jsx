import React, { useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard.jsx';
import { featuredProducts } from '../data/products.js';

const ProductSection = () => {
  const containerRef = useRef(null);
  const [visibleIds, setVisibleIds] = useState(() => new Set());

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll('[data-product-id]'));

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleIds((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('data-product-id');
              if (id) next.add(id);
            }
          });
          return next;
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -10% 0px'
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="featured" className="relative py-32 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">
            Featured products
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Engineered for the curious mind.
          </h2>
          <p className="mx-auto max-w-xl text-sm text-slate-400">
            These drops are powered by mock data for now. Real-time inventory,
            personalization, and checkout flows will connect here once the
            backend is wired in.
          </p>
        </div>

        <div
          ref={containerRef}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featuredProducts.map((product) => (
            <div key={product.id} data-product-id={product.id} className="product-wrapper">
              <ProductCard
                product={product}
                isVisible={visibleIds.has(product.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;

