"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"

interface Collection {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string | null
  gradient: string
}

export default function CollectionsPage() {
  const { addItem } = useCart()
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/collections")
      .then((r) => r.json())
      .then((data) => {
        setCollections(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#ff6b9d] border-t-transparent" />
          <p className="mt-4 text-lg text-gray-500">Loading collections...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900">
            Our Collections 🎨
          </h1>
          <p className="mt-3 text-lg text-gray-500">
            Browse, pick, and stick your favorites
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => (
            <div
              key={col.id}
              className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-xl"
            >
              <Link href={`/collections/${col.id}`}>
                <div
                  className={`flex h-48 items-center justify-center bg-gradient-to-br ${col.gradient} text-6xl`}
                >
                  {col.imageUrl ? (
                    <img
                      src={col.imageUrl}
                      alt={col.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span>✨</span>
                  )}
                </div>
              </Link>
              <div className="p-6">
                <Link href={`/collections/${col.id}`}>
                  <h3 className="text-xl font-bold text-gray-900 hover:text-[#ff6b9d]">
                    {col.name}
                  </h3>
                </Link>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                  {col.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#ff6b9d]">
                    ${col.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() =>
                      addItem({
                        productId: col.id,
                        collectionId: col.id,
                        name: col.name,
                        price: col.price,
                        quantity: 1,
                        imageUrl: col.imageUrl ?? "",
                      })
                    }
                    className="rounded-full bg-[#ff6b9d] px-5 py-2 text-sm font-bold text-white transition-all hover:bg-[#e85d8a] hover:scale-105"
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
