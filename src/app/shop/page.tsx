'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCT_DATA } from '@/data/product';
import { useCart } from '@/context/CartContext';
import { PackSize, PaymentGatewayPayload } from '@/types';
import { ProductAngleViewer } from '@/components/three/ProductAngleViewer';

export default function ShopPage() {
  const { items, addItem, updateQuantity, verifiedSubtotalInr, clearCart } = useCart();
  const [selectedPack, setSelectedPack] = useState<PackSize>(PRODUCT_DATA.packSizes[1]);
  const [quantity, setQuantity] = useState(1);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentGatewayPayload['paymentMethod']>('upi');
  const [orderSubmitted, setOrderSubmitted] = useState<PaymentGatewayPayload | null>(null);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const activeItems =
      items.length > 0
        ? items
        : [
            {
              productId: PRODUCT_DATA.id,
              productName: PRODUCT_DATA.name,
              packSize: selectedPack,
              quantity,
            },
          ];

    const payload: PaymentGatewayPayload = {
      orderId: `COL-${Date.now().toString().slice(-6)}`,
      items: activeItems,
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim() || undefined,
        city: city.trim(),
        state: stateName.trim(),
        pincode: pincode.trim(),
      },
      paymentMethod,
      currency: 'INR',
      totalInr: verifiedSubtotalInr,
    };

    setOrderSubmitted(payload);
    clearCart();
  };

  return (
    <div className="min-h-screen bg-zinc-50 pt-24 pb-20 text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Link
          href="/#our-product"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-[#E11D2E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Kirana Story &amp; Product Overview
        </Link>

        {/* Main E-Commerce Product Hero */}
        <div className="mt-6 grid gap-10 rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-6">
            <ProductAngleViewer />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="inline-block rounded-full bg-red-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#E11D2E] uppercase">
                Colgate Oral Care
              </span>
              <h1 className="mt-3 font-serif text-3xl font-bold text-zinc-900 sm:text-4xl">
                {PRODUCT_DATA.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[#E11D2E]">{PRODUCT_DATA.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {PRODUCT_DATA.shortDescription}
              </p>

              {/* Verified Benefits */}
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {PRODUCT_DATA.benefits.map((b) => (
                  <li
                    key={b.id}
                    className="flex items-center gap-2 rounded-xl border border-zinc-100 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D2E]" />
                    <span>{b.title}</span>
                  </li>
                ))}
              </ul>

              {/* Pack Size & Verified Price */}
              <div className="mt-6">
                <p className="text-xs font-bold tracking-wider text-zinc-700 uppercase">
                  Choose Pack Size
                </p>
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
                        <p className="text-[11px] text-zinc-500">
                          {pack.verifiedPriceInr !== null
                            ? `₹${pack.verifiedPriceInr}`
                            : pack.priceDisplay}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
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
                  onClick={() => addItem(selectedPack, quantity)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E11D2E] px-7 py-3 text-sm font-bold text-white shadow-md shadow-red-600/20 transition hover:bg-[#c81625]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="mt-8 grid gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl bg-zinc-50 p-3.5">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D2E]" />
                <div>
                  <p className="text-xs font-bold text-zinc-900">Pan-India Delivery</p>
                  <p className="text-[11px] text-zinc-600">
                    2–5 business days in metros; 4–7 days across India.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-zinc-50 p-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-zinc-900">Authentic Packaging</p>
                  <p className="text-[11px] text-zinc-600">
                    Sealed cartons sourced from authorized distribution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secure Checkout Section */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-7 lg:p-8">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div className="flex items-center gap-2.5">
                <Lock className="h-5 w-5 text-[#E11D2E]" />
                <h2 className="text-xl font-bold text-zinc-900">Secure Checkout</h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                Gateway-Ready
              </span>
            </div>

            {orderSubmitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="h-6 w-6" />
                  <h3 className="text-lg font-bold">Order Payload Ready ({orderSubmitted.orderId})</h3>
                </div>
                <p className="mt-2 text-sm text-emerald-900">
                  Thank you, {orderSubmitted.customer.fullName}. Your order payload has been
                  prepared for payment gateway handoff ({orderSubmitted.paymentMethod.toUpperCase()}
                  ). Connect your Razorpay, PayU, or Stripe merchant key in production to complete
                  live settlement.
                </p>
                <button
                  type="button"
                  onClick={() => setOrderSubmitted(null)}
                  className="mt-4 rounded-full bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  Place Another Order
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-zinc-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-700">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91"
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-700">
                    Street Address / House No. *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-700">
                    Landmark / Locality (Optional)
                  </label>
                  <input
                    type="text"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="text-xs font-semibold text-zinc-700">City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-700">State *</label>
                    <input
                      type="text"
                      required
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-700">PIN Code *</label>
                    <input
                      type="text"
                      required
                      pattern="[0-9]{6}"
                      title="6-digit Indian PIN code"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="pt-2">
                  <p className="text-xs font-bold tracking-wider text-zinc-700 uppercase">
                    Payment Method
                  </p>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-4">
                    {(
                      [
                        { id: 'upi', label: 'UPI' },
                        { id: 'card', label: 'Card' },
                        { id: 'netbanking', label: 'NetBanking' },
                        { id: 'cod', label: 'Cash on Delivery' },
                      ] as const
                    ).map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          paymentMethod === method.id
                            ? 'border-[#E11D2E] bg-red-50 text-[#E11D2E]'
                            : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#E11D2E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-[#c81625]"
                >
                  <CreditCard className="h-4 w-4" />
                  Buy Now &amp; Proceed to Payment
                </button>
              </form>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-5 lg:p-8">
            <h2 className="text-lg font-bold text-zinc-900">Order Summary</h2>
            <div className="mt-4 space-y-3">
              {(items.length > 0
                ? items
                : [
                    {
                      productId: PRODUCT_DATA.id,
                      productName: PRODUCT_DATA.name,
                      packSize: selectedPack,
                      quantity,
                    },
                  ]
              ).map((item) => (
                <div
                  key={item.packSize.id}
                  className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50 p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-zinc-900">{item.productName}</p>
                    <p className="text-xs text-zinc-500">
                      {item.packSize.label} &times; {item.quantity}
                    </p>
                  </div>
                  {items.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.packSize.id, item.quantity - 1)}
                        className="rounded-full border border-zinc-300 p-1 text-zinc-600"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.packSize.id, item.quantity + 1)}
                        className="rounded-full border border-zinc-300 p-1 text-zinc-600"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2 border-t border-zinc-200 pt-4 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Pricing Status</span>
                <span className="font-semibold text-zinc-900">
                  {verifiedSubtotalInr !== null ? `₹${verifiedSubtotalInr}` : 'Verify MRP on pack'}
                </span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Shipping</span>
                <span className="font-medium text-emerald-700">Calculated at dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
