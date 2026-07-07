"use client"

import Link from "next/link"

export default function CheckoutCancelPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <span className="text-7xl">😕</span>
        <h1 className="mt-4 text-4xl font-extrabold text-gray-900">Payment Cancelled</h1>
        <p className="mt-3 text-lg text-gray-500">
          Your payment was not processed. No worries &mdash; your cart is still saved.
        </p>
        <Link
          href="/cart"
          className="mt-6 inline-block rounded-full bg-[#ff6b9d] px-8 py-3 text-lg font-bold text-white shadow-lg transition-all hover:scale-105"
        >
          Return to Cart 🛒
        </Link>
      </div>
    </div>
  )
}
