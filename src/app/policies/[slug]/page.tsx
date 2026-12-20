import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { POLICY_DOCUMENTS } from '@/data/policies';

export function generateStaticParams() {
  return Object.keys(POLICY_DOCUMENTS).map((slug) => ({ slug }));
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = POLICY_DOCUMENTS[slug];

  if (!doc) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-20 text-zinc-900">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-[#E11D2E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <article className="mt-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-2xs sm:p-10">
          <span className="text-xs font-bold tracking-widest text-[#E11D2E] uppercase">
            Store Policy &amp; Information
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-zinc-900 sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm text-zinc-600">{doc.subtitle}</p>
          <p className="mt-2 text-xs text-zinc-400">Last Updated: {doc.lastUpdated}</p>

          <div className="mt-8 space-y-8 border-t border-zinc-200 pt-8">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-zinc-900">{section.heading}</h2>
                <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-zinc-600">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
