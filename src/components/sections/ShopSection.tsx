'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Minus, Plus, ShieldCheck, ShoppingBag, Zap } from 'lucide-react';
import { PRODUCT_DATA } from '@/data/product';
import { useCart } from '@/context/CartContext';
import { PackSize } from '@/types';

export function ShopSection() {
  const router = useRouter();
  const { addItem, openDrawer } = useCart();
  const [selectedPack, setSelectedPack] = useState<PackSize>(PRODUCT_DATA.packSizes[1]);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(selectedPack, quantity);
    setJustAdded(true);
    openDrawer();
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(selectedPack, quantity);
    router.push('/shop');
  };

  return (
    <section
      id="shop-section"
      className="border-y border-zinc-200 bg-zinc-50 py-20 text-zinc-900 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm lg:grid-cols-12 lg:p-12">
          {/* Product Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-md">
              <img
                src={PRODUCT_DATA.imageUrl}
                alt={PRODUCT_DATA.name}
                className="h-64 w-auto object-contain drop-shadow-md transition-transform duration-300 hover:scale-105"
              />
              <p className="mt-3 text-center text-xs font-semibold tracking-widest text-[#E11D2E] uppercase">
                {selectedPack.weight} Tin Pack • SKU: {selectedPack.sku}
              </p>
            </div>
          </div>

          {/* Purchase Controls */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-widest text-[#E11D2E] uppercase">
              Official Storefront
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-zinc-900">
              {PRODUCT_DATA.name}
            </h2>
            <p className="mt-2 text-sm text-zinc-600">{PRODUCT_DATA.shortDescription}</p>

            {/* Price (Verified-only policy) */}
            <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
              <p className="text-xs font-medium text-zinc-500">Price / MRP</p>
              <p className="mt-0.5 text-lg font-bold text-zinc-900">
                {selectedPack.verifiedPriceInr !== null
                  ? `₹${selectedPack.verifiedPriceInr}`
                  : selectedPack.priceDisplay}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                Inclusive of all taxes once verified MRP is synced from authorized retail catalog.
              </p>
            </div>

            {/* Pack Size Selector */}
            <div className="mt-6">
              <label className="text-xs font-bold tracking-wider text-zinc-700 uppercase">
                Select Pack Size
              </label>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {PRODUCT_DATA.packSizes.map((pack) => {
                  const active = pack.id === selectedPack.id;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPack(pack)}
                      className={`rounded-2xl border p-3 text-left transition ${
                        active
                          ? 'border-[#E11D2E] bg-red-50/70 ring-1 ring-[#E11D2E]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <p className="text-sm font-bold text-zinc-900">{pack.weight}</p>
                      <p className="text-[11px] text-zinc-500">{pack.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-zinc-300 bg-white px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-zinc-600 hover:text-zinc-900"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-zinc-600 hover:text-zinc-900"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E11D2E] bg-white px-6 py-3 text-sm font-bold text-[#E11D2E] transition hover:bg-red-50 sm:flex-initial"
              >
                {justAdded ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                {justAdded ? 'Added to Bag' : 'Add to Cart'}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E11D2E] px-7 py-3 text-sm font-bold text-white shadow-md shadow-red-600/20 transition hover:bg-[#c81625] sm:flex-initial"
              >
                <Zap className="h-4 w-4" />
                Buy Now
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Checkout ready for verified UPI, Cards, NetBanking &amp; Cash on Delivery.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
