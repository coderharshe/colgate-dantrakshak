'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    verifiedSubtotalInr,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        aria-label="Shopping Bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white text-zinc-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#E11D2E]" />
            <h2 className="text-base font-bold">Your Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-[#E11D2E]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-zinc-900">Your bag is empty</p>
              <p className="mt-1 text-xs text-zinc-500">
                Select a pack size of Colgate Power Dant Raksh to get started.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.packSize.id}
                  className="rounded-2xl border border-zinc-200 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{item.productName}</p>
                      <p className="text-xs text-zinc-500">{item.packSize.label}</p>
                      <p className="mt-1 text-xs font-semibold text-[#E11D2E]">
                        {item.packSize.verifiedPriceInr !== null
                          ? `₹${item.packSize.verifiedPriceInr}`
                          : item.packSize.priceDisplay}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.packSize.id)}
                      aria-label={`Remove ${item.packSize.label}`}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-[#E11D2E]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-zinc-200">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.packSize.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-zinc-600 hover:text-zinc-900"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.packSize.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 text-zinc-600 hover:text-zinc-900"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-xs text-zinc-400">SKU: {item.packSize.sku}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-600">Subtotal</span>
            <span className="font-bold text-zinc-900">
              {verifiedSubtotalInr !== null
                ? `₹${verifiedSubtotalInr}`
                : 'Confirmed at checkout / pack MRP'}
            </span>
          </div>
          <Link
            href="/shop"
            onClick={closeDrawer}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#E11D2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c81625]"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
