"use client"

import Link from "next/link"
import { useCart } from "@/lib/cart-context"

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="text-center">
          <span className="text-7xl">🛒</span>
          <h1 className="mt-4 text-3xl font-extrabold text-gray-900">Your Cart is Empty</h1>
          <p className="mt-2 text-gray-500">Looks like you haven&apos;t added any stickers yet.</p>
          <Link
            href="/collections"
            className="mt-6 inline-block rounded-full bg-[#ff6b9d] px-8 py-3 text-lg font-bold text-white shadow-lg transition-all hover:scale-105"
          >
            Shop Collections 🎨
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Your Cart 🛍️ <span className="text-lg font-normal text-gray-400">({totalItems} items)</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-nowrap"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#ff6b9d]/20 to-[#ffd93d]/20 text-2xl">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  ) : (
                    <span>✨</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <Link href={`/collections/${item.collectionId}`}>
                    <h3 className="text-lg font-bold text-gray-900 hover:text-[#ff6b9d]">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (item.quantity <= 1) {
                        removeItem(item.productId)
                      } else {
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-[#ff6b9d] hover:text-[#ff6b9d]"
                  >
                    &minus;
                  </button>
                  <span className="min-w-[2rem] text-center font-bold text-gray-900">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-[#ff6b9d] hover:text-[#ff6b9d]"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-lg font-extrabold text-[#ff6b9d]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="mt-1 text-sm text-red-400 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-gray-900">Order Summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-gray-900">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">
                    {totalPrice >= 25 ? "FREE" : "$4.99"}
                  </span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-extrabold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#ff6b9d]">
                    ${(totalPrice + (totalPrice >= 25 ? 0 : 4.99)).toFixed(2)}
                  </span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 block rounded-full bg-[#ff6b9d] py-3 text-center font-bold text-white shadow-md transition-all hover:bg-[#e85d8a]"
              >
                Proceed to Checkout &rarr;
              </Link>
              <Link
                href="/collections"
                className="mt-3 block text-center text-sm text-gray-500 hover:text-[#ff6b9d]"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
