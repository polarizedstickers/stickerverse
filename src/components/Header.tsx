"use client"

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-3xl sm:text-4xl">🎨</span>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-dark leading-tight">
                StickerVerse
              </h1>
              <p className="text-xs text-gray-500 -mt-1">stickers that pop</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="font-semibold text-gray-700 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/collections"
              className="font-semibold text-gray-700 hover:text-primary transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/cart"
              className="relative font-semibold text-gray-700 hover:text-primary transition-colors"
            >
              Cart
              <span className="ml-1">🛒</span>
            </Link>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200 pt-4 flex flex-col gap-3">
            <Link href="/" className="font-semibold text-gray-700 hover:text-primary" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/collections" className="font-semibold text-gray-700 hover:text-primary" onClick={() => setMenuOpen(false)}>
              Collections
            </Link>
            <Link href="/cart" className="font-semibold text-gray-700 hover:text-primary" onClick={() => setMenuOpen(false)}>
              Cart 🛒
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
