import React from 'react';
import { Store, HeartHandshake, Sparkles } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 text-zinc-900 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-amber-50 px-4 py-1 text-xs font-bold tracking-wider text-amber-800 uppercase">
              About the Brand Story
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              From Neighbourhood Kirana Shelves to Modern Everyday Homes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              For generations across India, the neighbourhood kirana store has been the first stop
              for daily household trust—where shopkeepers know every family by name and recommend
              only what has stood the test of time.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Colgate has been an enduring presence on those wooden shelves, earning everyday
              confidence through consistent oral care. Colgate Power Dant Raksh honors that
              familiar heritage while delivering clean, modern daily tooth protection.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
            <div className="flex items-start gap-4 rounded-2xl border border-zinc-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <Store className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900">Rooted in Kirana Culture</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Built to celebrate the warmth, familiarity, and everyday reliability of local
                  Indian retail stores.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-zinc-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-[#E11D2E]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900">Transparent Product Standards</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  We present only verified brand positioning and encourage checking physical
                  packaging for batch-level details and MRP.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-zinc-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900">Consistent Daily Routine</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  Designed for twice-daily brushing to support clean teeth and everyday oral
                  freshness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
