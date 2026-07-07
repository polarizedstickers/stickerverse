"use client"

import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import Link from "next/link"

interface Order {
  id: string
  customerName: string
  customerEmail: string
  total: number
  status: string
  createdAt: string
  items: { id: string; name: string; quantity: number; price: number }[]
}

interface Collection {
  id: string
  name: string
}

export default function AdminDashboardPage() {
  const { data: session } = useSession()
  const [collections, setCollections] = useState<Collection[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [colRes, ordRes] = await Promise.all([
          fetch("/api/collections"),
          fetch("/api/orders"),
        ])
        const [colData, ordData] = await Promise.all([
          colRes.json(),
          ordRes.json(),
        ])
        setCollections(Array.isArray(colData) ? colData : colData.collections || [])
        setOrders(Array.isArray(ordData) ? ordData : ordData.orders || [])
      } catch (err) {
        console.error("Failed to fetch dashboard data", err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalOrders = orders.length
  const pendingOrders = orders.filter((o) => o.status === "pending").length
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0)
  const recentOrders = orders
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const stats = [
    { label: "Total Collections", value: collections.length, color: "bg-accent", textColor: "text-white" },
    { label: "Total Orders", value: totalOrders, color: "bg-primary", textColor: "text-white" },
    { label: "Pending Orders", value: pendingOrders, color: "bg-secondary", textColor: "text-dark" },
    { label: "Revenue", value: `KES ${revenue.toLocaleString()}`, color: "bg-green-500", textColor: "text-white" },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-dark mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Welcome back, {session?.user?.name || "Admin"}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className={`${stat.color} ${stat.textColor} rounded-xl p-6 shadow-lg`}>
            <p className="text-sm font-medium opacity-80">{stat.label}</p>
            <p className="text-3xl font-extrabold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-dark">Recent Orders</h2>
          <Link href="/admin/orders" className="text-primary hover:underline font-semibold text-sm">
            View All
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-gray-400 py-8 text-center">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-gray-100 text-sm text-gray-500">
                  <th className="pb-3 font-semibold">Order</th>
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Total</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 font-mono text-sm">#{order.id.slice(0, 8)}</td>
                    <td className="py-3">{order.customerName}</td>
                    <td className="py-3 font-semibold">KES {order.total.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                        order.status === "confirmed" ? "bg-blue-100 text-blue-800" :
                        order.status === "shipped" ? "bg-purple-100 text-purple-800" :
                        order.status === "delivered" ? "bg-green-100 text-green-800" :
                        "bg-red-100 text-red-800"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
