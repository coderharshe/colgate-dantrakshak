import React from 'react';
import Link from 'next/link';
import { POLICY_LINKS } from '@/data/policies';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="inline-block rounded-xl bg-[#E11D2E] px-3 py-1.5 font-serif text-2xl font-bold italic text-white">
              Colgate
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Super Rakshak Toothpowder — celebrating the timeless trust of Indian neighbourhood
              kirana stores with Calcium + Minerals daily oral care.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#home" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#our-product" className="hover:text-white">
                  Our Product
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#faqs" className="hover:text-white">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-red-400 hover:text-red-300">
                  Shop Now
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Policies &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POLICY_LINKS.map((policy) => (
                <li key={policy.slug}>
                  <Link href={`/policies/${policy.slug}`} className="hover:text-white">
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.instagram.com/colgatein/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/user/ColgateIndia"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/ColgateIndia/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.colgate.com/en-in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Colgate India Official
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 Colgate Power Dant Raksh Storefront Experience. All
            rights reserved.
          </p>
          <p>
            Always verify final MRP, batch details, and full ingredient list on physical product
            packaging.
          </p>
        </div>
      </div>
    </footer>
  );
}
