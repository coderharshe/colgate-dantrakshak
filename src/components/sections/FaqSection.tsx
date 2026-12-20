'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/product';
import { FAQItem } from '@/types';

const CATEGORIES: Array<'All' | FAQItem['category']> = [
  'All',
  'Usage',
  'Ingredients',
  'Packaging',
  'Availability',
  'Purchase',
];

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FAQItem['category']>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filtered =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="faqs" className="bg-white py-20 text-zinc-900 sm:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-red-50 px-4 py-1 text-xs font-bold tracking-wider text-[#E11D2E] uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-zinc-900 sm:text-4xl">
            Everything You Need to Know
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Questions covering usage, ingredients, pack sizes, availability, and ordering.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#E11D2E] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:border-red-200 hover:text-[#E11D2E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="mt-8 space-y-3">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-[#E11D2E] uppercase">
                      {item.category}
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-zinc-900 sm:text-base">
                      {item.question}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform ${
                      isOpen ? 'rotate-180 text-[#E11D2E]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-zinc-100 bg-zinc-50/70 px-6 py-4 text-sm leading-relaxed text-zinc-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
