'use client';

import React from 'react';
import { Award, CheckCircle2, Info, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { PRODUCT_DATA } from '@/data/product';
import { ProductAngleViewer } from '@/components/three/ProductAngleViewer';

const ICON_MAP = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  leaf: Leaf,
  award: Award,
};

export function ProductInfoSection() {
  return (
    <section id="our-product" className="bg-white py-20 text-zinc-900 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-red-50 px-4 py-1 text-xs font-bold tracking-wider text-[#E11D2E] uppercase">
            Product Information
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            {PRODUCT_DATA.name}
          </h2>
          <p className="mt-2 text-lg font-medium text-[#E11D2E]">{PRODUCT_DATA.tagline}</p>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">{PRODUCT_DATA.overview}</p>
        </div>

        {/* Multi-angle 3D Viewer + Key Features */}
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductAngleViewer />
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div>
              <h3 className="text-xl font-bold text-zinc-900">Key Product Features</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {PRODUCT_DATA.benefits.map((benefit) => {
                  const Icon = ICON_MAP[benefit.iconName];
                  return (
                    <div
                      key={benefit.id}
                      className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 transition hover:border-red-200 hover:bg-white hover:shadow-sm"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E11D2E] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 text-sm font-bold text-zinc-900">{benefit.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Available Pack Sizes */}
            <div>
              <h3 className="text-xl font-bold text-zinc-900">Available Pack Sizes</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {PRODUCT_DATA.packSizes.map((pack) => (
                  <div
                    key={pack.id}
                    className="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-2xs"
                  >
                    <p className="text-2xl font-extrabold text-[#E11D2E]">{pack.weight}</p>
                    <p className="mt-1 text-xs font-medium text-zinc-600">{pack.label}</p>
                    <p className="mt-2 text-[11px] font-semibold text-zinc-400">SKU: {pack.sku}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients & How to Use */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Verified Packaging & Ingredients */}
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-7 lg:col-span-7">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D2E]" />
              <div>
                <h3 className="text-lg font-bold text-zinc-900">
                  Ingredients &amp; Verified Packaging Information
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {PRODUCT_DATA.ingredientsNote}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {PRODUCT_DATA.ingredients.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        item.verificationStatus === 'standard_oral_care'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {item.verificationStatus === 'standard_oral_care'
                        ? 'Verified Formula Component'
                        : 'Verify on Physical Tin'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#E11D2E]">{item.role}</p>
                  <p className="mt-1 text-xs text-zinc-600">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How to Use */}
          <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50/60 to-white p-7 lg:col-span-5">
            <h3 className="text-lg font-bold text-zinc-900">How to Use</h3>
            <p className="mt-1 text-xs text-zinc-600">
              Recommended daily brushing routine for lasting oral hygiene.
            </p>
            <ol className="mt-6 space-y-4">
              {PRODUCT_DATA.howToUse.map((step, index) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E11D2E] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-700">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Always close the flip-cap tightly after use to keep paste fresh.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
