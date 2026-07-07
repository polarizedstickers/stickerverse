export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-secondary mb-3">StickerVerse</h3>
            <p className="text-gray-400 text-sm">
              Premium quality stickers that bring your vibe to life. Made with love.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <a href="/collections" className="hover:text-primary transition-colors">Collections</a>
              <a href="/cart" className="hover:text-primary transition-colors">Cart</a>
              <a href="/admin/login" className="hover:text-primary transition-colors">Admin</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Follow Us</h4>
            <div className="flex gap-4">
              <span className="text-2xl cursor-pointer hover:scale-110 transition-transform">📸</span>
              <span className="text-2xl cursor-pointer hover:scale-110 transition-transform">🎵</span>
              <span className="text-2xl cursor-pointer hover:scale-110 transition-transform">💬</span>
              <span className="text-2xl cursor-pointer hover:scale-110 transition-transform">🐦</span>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} StickerVerse. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
