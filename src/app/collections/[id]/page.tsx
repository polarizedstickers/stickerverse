"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useCart } from "@/lib/cart-context"

interface Collection {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string | null
  gradient: string
}

export default function CollectionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { addItem } = useCart()
  const [collection, setCollection] = useState<Collection | null>(null)
  const [related, setRelated] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    Promise.all([
      fetch(`/api/collections/${id}`).then((r) => r.json()),
      fetch("/api/collections").then((r) => r.json()),
    ])
      .then(([col, all]) => {
        setCollection(col)
        setRelated(all.filter((c: Collection) => c.id !== id).slice(0, 3))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#ff6b9d] border-t-transparent" />
      </div>
    )
  }

  if (!collection) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">Collection not found 😢</p>
          <Link href="/collections" className="mt-4 inline-block text-[#ff6b9d] underline">
            Back to collections
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/collections"
          className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-[#ff6b9d]"
        >
          &larr; Back to Collections
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl bg-white shadow-lg">
          <div
            className={`flex h-72 items-center justify-center bg-gradient-to-br ${collection.gradient} text-8xl sm:h-96`}
          >
            {collection.imageUrl ? (
              <img
                src={collection.imageUrl}
                alt={collection.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>✨</span>
            )}
          </div>
          <div className="p-8 sm:p-12">
            <h1 className="text-4xl font-extrabold text-gray-900">{collection.name}</h1>
            <p className="mt-3 text-lg text-gray-500">{collection.description}</p>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-4xl font-extrabold text-[#ff6b9d]">
                ${collection.price.toFixed(2)}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center overflow-hidden rounded-full border-2 border-gray-200">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-lg font-bold text-gray-600 transition-colors hover:bg-gray-100"
                >
                  &minus;
                </button>
                <span className="min-w-[3rem] text-center text-lg font-bold text-gray-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-lg font-bold text-gray-600 transition-colors hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => {
                  addItem({
                    productId: collection.id,
                    collectionId: collection.id,
                    name: collection.name,
                    price: collection.price,
                    quantity,
                    imageUrl: collection.imageUrl ?? "",
                  })
                }}
                className="rounded-full bg-[#ff6b9d] px-8 py-3 text-lg font-bold text-white shadow-md transition-all hover:bg-[#e85d8a] hover:scale-105"
              >
                Add to Cart 🛒
              </button>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-extrabold text-gray-900">
              You Might Also Like 💡
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/collections/${r.id}`}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg"
                >
                  <div
                    className={`flex h-36 items-center justify-center bg-gradient-to-br ${r.gradient} text-4xl`}
                  >
                    {r.imageUrl ? (
                      <img
                        src={r.imageUrl}
                        alt={r.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>✨</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 group-hover:text-[#ff6b9d]">
                      {r.name}
                    </h3>
                    <p className="text-sm text-gray-500">From ${r.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
