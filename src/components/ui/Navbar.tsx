'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const NAV_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#our-product', label: 'Our Product' },
  { href: '/#about', label: 'About' },
  { href: '/#faqs', label: 'FAQs' },
  { href: '/policies/contact-us', label: 'Contact' },
];

export function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolledPastHero
          ? 'border-b border-zinc-200/80 bg-white/95 text-zinc-900 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-black/70 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/#home" className="flex items-center gap-2.5">
          <span className="rounded-lg bg-[#E11D2E] px-2.5 py-1 font-serif text-lg font-bold italic text-white">
            Colgate
          </span>
          <span className="hidden text-xs font-semibold tracking-wider uppercase sm:inline">
            Super Rakshak
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium transition hover:text-[#E11D2E]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open shopping bag"
            className={`relative rounded-full p-2 transition ${
              scrolledPastHero
                ? 'hover:bg-zinc-100'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E11D2E] px-1 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <Link
            href="/shop"
            className="hidden rounded-full bg-[#E11D2E] px-5 py-2 text-xs font-bold tracking-wide text-white uppercase shadow-sm transition hover:bg-[#c81625] sm:inline-flex"
          >
            Shop Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-lg p-2 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-6 py-4 text-zinc-900 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium hover:text-[#E11D2E]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-[#E11D2E] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
