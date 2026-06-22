'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const featuredProducts = [
  {
    id: 1,
    name: 'Icon Track Jacket',
    slug: 'icon-track-jacket',
    price: 85,
    image: '/images/short gris2.jpg',
    showOnHomepage: true,
  },
  {
    id: 2,
    name: 'Pulse Runner Sneakers',
    slug: 'pulse-runner-sneakers',
    price: 110,
    image: '/images/1-removebg-preview.png',
    showOnHomepage: true,
  },
];

export default function HomePage() {
  const visibleProducts = featuredProducts.filter((product) => product.showOnHomepage);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (visibleProducts.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % visibleProducts.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [visibleProducts.length]);

  const currentProduct = visibleProducts[currentIndex];

  return (
    <main className="min-h-screen bg-surface text-brand">
      <section className="bg-brand text-white py-24 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">
                Built for street style
              </p>
              <h1 className="mt-6 text-5xl font-black leading-tight sm:text-6xl">
                Premium streetwear for every city move.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Shop bold essentials, sleek silhouettes, and COD checkout for a fast, low-friction
                buying experience.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition hover:bg-red-500"
                >
                  Shop the drop
                </Link>
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-soft lg:p-10">
              <div className="relative">
                {currentProduct && (
                  <Link
                    href={`/product/${currentProduct.slug}`}
                    className="group block overflow-hidden rounded-3xl bg-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.name}
                      className="h-48 w-full object-cover"
                    />
                    <div className="p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Featured</p>
                      <h2 className="mt-2 text-lg font-semibold text-slate-900">
                        {currentProduct.name}
                      </h2>
                      <div className="mt-3 flex items-center justify-between">
                        <p className="text-sm font-bold text-brand">${currentProduct.price}</p>
                        <Link
                          href={`/product/${currentProduct.slug}`}
                          className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-500"
                        >
                          Shop
                        </Link>
                      </div>
                    </div>
                  </Link>
                )}
                {visibleProducts.length > 1 && (
                  <div className="mt-4 flex justify-center gap-2">
                    {visibleProducts.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 w-2 rounded-full transition ${
                          index === currentIndex ? 'bg-brand' : 'bg-slate-300'
                        }`}
                        aria-label={`Go to product ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-10 shadow-soft">
            <span className="text-sm uppercase tracking-[0.3em] text-accent">Why shop with us</span>
            <h2 className="mt-4 text-3xl font-semibold">Fast COD checkout</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Buy instantly without payment gateways, and pay when your order arrives.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-10 shadow-soft">
            <span className="text-sm uppercase tracking-[0.3em] text-accent">Built for impact</span>
            <h2 className="mt-4 text-3xl font-semibold">Premium streetwear vibes</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Modern silhouettes, rich fabrics, and urban details that convert.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-10 shadow-soft">
            <span className="text-sm uppercase tracking-[0.3em] text-accent">
              Always responsive
            </span>
            <h2 className="mt-4 text-3xl font-semibold">Designed for mobile</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              A smooth shopping experience for phones, tablets, and desktops.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-slate-950 py-20 px-6 text-white sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="uppercase tracking-[0.3em] text-accent">Customer reviews</p>
              <h2 className="mt-2 text-3xl font-semibold">Loved by the community</h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-white/80 underline underline-offset-4"
            >
              Explore all products
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              'Clean fit and premium quality.',
              'Quick ordering, perfect delivery.',
              'The best COD experience I have used.',
            ].map((text, index) => (
              <div key={index} className="rounded-3xl bg-slate-900 p-8 shadow-soft">
                <p className="text-sm leading-7 text-slate-300">"{text}"</p>
                <p className="mt-6 font-semibold text-white">Jordan P.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <a
        href="https://wa.me/+1234567890"
        className="fixed right-6 bottom-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-xl hover:bg-red-500"
      >
        WhatsApp
      </a>
    </main>
  );
}
