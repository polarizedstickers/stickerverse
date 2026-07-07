"use client"

import Link from "next/link"

const featuredCollections = [
  {
    id: "animals",
    name: "Animal Squad",
    description: "Cute critters and wild beasts for your laptop",
    gradient: "from-emerald-400 to-teal-500",
    emoji: "🐾",
  },
  {
    id: "space",
    name: "Cosmic Dreams",
    description: "Explore the galaxy with these stellar designs",
    gradient: "from-purple-500 to-indigo-600",
    emoji: "🚀",
  },
  {
    id: "food",
    name: "Foodie Fun",
    description: "Deliciously cute stickers for every taste bud",
    gradient: "from-orange-400 to-red-500",
    emoji: "🍕",
  },
]

const features = [
  {
    title: "Premium Quality",
    description: "Vinyl waterproof stickers that last for years",
    emoji: "✨",
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Fast Shipping",
    description: "Free shipping on orders over $25",
    emoji: "⚡",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Happy Customers",
    description: "Over 10,000 5-star reviews worldwide",
    emoji: "💖",
    color: "bg-blue-100 text-blue-600",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ff6b9d] to-[#ffd93d] px-6 py-24 text-center text-white sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            Welcome to <span className="text-[#6bcbff] drop-shadow-md">StickerVerse</span>
          </h1>
          <p className="mt-6 text-xl font-medium text-pink-100 sm:text-2xl">
            Thousands of unique stickers to express your vibe. Find your perfect match today!
          </p>
          <Link
            href="/collections"
            className="mt-8 inline-block rounded-full bg-[#6bcbff] px-10 py-4 text-lg font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            Shop Collections 🛍️
          </Link>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-extrabold text-gray-900">
            Featured Collections 🌟
          </h2>
          <p className="mt-2 text-center text-lg text-gray-500">
            Our most popular sticker packs
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCollections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.id}`}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${col.gradient} p-8 text-white shadow-lg transition-all hover:scale-[1.03] hover:shadow-2xl`}
              >
                <span className="text-5xl">{col.emoji}</span>
                <h3 className="mt-4 text-2xl font-bold">{col.name}</h3>
                <p className="mt-2 text-white/80">{col.description}</p>
                <span className="mt-4 inline-block font-semibold text-white/90 group-hover:underline">
                  Explore &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-br from-[#6bcbff]/10 to-[#ff6b9d]/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-extrabold text-gray-900">
            Why StickerVerse? 🤔
          </h2>
          <p className="mt-2 text-center text-lg text-gray-500">
            We make sticking things awesome
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all hover:shadow-lg"
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-2xl ${f.color}`}
                >
                  {f.emoji}
                </div>
                <h3 className="mt-4 text-xl font-bold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-gray-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
