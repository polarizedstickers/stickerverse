"use client"

import { useEffect, useState } from "react"

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  customerName: string
  customerEmail: string
  total: number
  status: string
  createdAt: string
  items: OrderItem[]
}

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"]

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [changingStatus, setChangingStatus] = useState<string | null>(null)

  async function fetchOrders() {
    try {
      const res = await fetch("/api/orders")
      const data = await res.json()
      setOrders(Array.isArray(data) ? data : data.orders || [])
    } catch (err) {
      console.error("Failed to fetch orders", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  async function handleStatusChange(orderId: string, newStatus: string) {
    setChangingStatus(orderId)
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })
      if (res.ok) fetchOrders()
    } catch (err) {
      console.error("Failed to update status", err)
    } finally {
      setChangingStatus(null)
    }
  }

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary" />
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-dark">Orders</h1>
        <p className="text-gray-500 mt-1">Manage customer orders</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {sortedOrders.length === 0 ? (
          <p className="text-gray-400 py-12 text-center">No orders yet</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-100 text-sm text-gray-500">
                <th className="p-4 font-semibold">Order ID</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Total</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-mono text-sm">#{order.id.slice(0, 8)}</td>
                  <td className="p-4">
                    <div className="font-semibold text-dark">{order.customerName}</div>
                    <div className="text-xs text-gray-400">{order.customerEmail}</div>
                  </td>
                  <td className="p-4 font-semibold">KES {order.total.toLocaleString()}</td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      disabled={changingStatus === order.id}
                      className={`px-3 py-1 rounded-full text-xs font-bold border-0 cursor-pointer ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-800"}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                      className="px-3 py-1.5 text-sm font-semibold text-accent hover:bg-accent/10 rounded-lg transition-colors"
                    >
                      {expandedId === order.id ? "Hide" : "View Items"}
                    </button>
                  </td>
                </tr>
              ))}
              {expandedId &&
                sortedOrders
                  .filter((o) => o.id === expandedId)
                  .map((order) => (
                    <tr key={`items-${order.id}`}>
                      <td colSpan={6} className="p-4 bg-gray-50">
                        <div className="text-sm">
                          <p className="font-semibold text-dark mb-2">Order Items</p>
                          <table className="w-full text-left">
                            <thead>
                              <tr className="text-xs text-gray-500 border-b border-gray-200">
                                <th className="pb-2 font-semibold">Item</th>
                                <th className="pb-2 font-semibold">Qty</th>
                                <th className="pb-2 font-semibold">Price</th>
                                <th className="pb-2 font-semibold text-right">Subtotal</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(order.items || []).map((item) => (
                                <tr key={item.id} className="border-b border-gray-100 last:border-0">
                                  <td className="py-2">{item.name}</td>
                                  <td className="py-2">{item.quantity}</td>
                                  <td className="py-2">KES {item.price.toLocaleString()}</td>
                                  <td className="py-2 text-right font-semibold">
                                    KES {(item.price * item.quantity).toLocaleString()}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <div className="flex items-center justify-end gap-4 mt-3 pt-3 border-t border-gray-200">
                            <button
                              onClick={() => setExpandedId(null)}
                              className="text-sm text-gray-500 hover:text-dark transition-colors"
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
