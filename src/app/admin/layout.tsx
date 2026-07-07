import { auth, signOut } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import AdminSessionWrapper from "./AdminSessionWrapper"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect("/admin/login")

  return (
    <AdminSessionWrapper>
      <div className="flex min-h-screen">
        <aside className="w-64 bg-dark text-white flex flex-col">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-2xl font-extrabold text-primary">
              Sticker<span className="text-secondary">Verse</span>
            </h2>
            <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {[
              { href: "/admin/dashboard", label: "Dashboard" },
              { href: "/admin/collections", label: "Collections" },
              { href: "/admin/rates", label: "Rates" },
              { href: "/admin/orders", label: "Orders" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block px-4 py-2.5 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors font-medium"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-gray-700">
            <form
              action={async () => {
                "use server"
                await signOut()
              }}
            >
              <button className="w-full px-4 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-colors">
                Logout
              </button>
            </form>
          </div>
        </aside>
        <main className="flex-1 bg-gray-50 p-8 overflow-auto">{children}</main>
      </div>
    </AdminSessionWrapper>
  )
}
