"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Collection {
  id: string
  name: string
  description: string
  imageUrl: string
  price: number
  isActive: boolean
  createdAt: string
}

export default function AdminCollectionsPage() {
  const router = useRouter()
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchCollections() {
    try {
      const res = await fetch("/api/collections")
      const data = await res.json()
      setCollections(Array.isArray(data) ? data : data.collections || [])
    } catch (err) {
      console.error("Failed to fetch collections", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCollections()
  }, [])

  async function handleToggleActive(id: string, current: boolean) {
    try {
      const res = await fetch(`/api/collections/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !current }),
      })
      if (res.ok) fetchCollections()
    } catch (err) {
      console.error("Failed to toggle", err)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this collection?")) return
    try {
      const res = await fetch(`/api/collections/${id}`, { method: "DELETE" })
      if (res.ok) fetchCollections()
    } catch (err) {
      console.error("Failed to delete", err)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-dark">Collections</h1>
          <p className="text-gray-500 mt-1">Manage your sticker collections</p>
        </div>
        <Link
          href="/admin/collections/new"
          className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-colors"
        >
          + Add New Collection
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {collections.length === 0 ? (
          <p className="text-gray-400 py-12 text-center">No collections found. Create your first one!</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-100 text-sm text-gray-500">
                <th className="p-4 font-semibold">Image</th>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {collections.map((col) => (
                <tr key={col.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    {col.imageUrl ? (
                      <img
                        src={col.imageUrl}
                        alt={col.name}
                        className="w-14 h-14 rounded-lg object-cover border border-gray-200"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-2xl">
                        🎨
                      </div>
                    )}
                  </td>
                  <td className="p-4 font-semibold text-dark">{col.name}</td>
                  <td className="p-4">KES {col.price.toLocaleString()}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleActive(col.id, col.isActive)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        col.isActive
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-red-100 text-red-700 hover:bg-red-200"
                      }`}
                    >
                      {col.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => router.push(`/admin/collections/${col.id}`)}
                        className="px-3 py-1.5 text-sm font-semibold text-accent hover:bg-accent/10 rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(col.id)}
                        className="px-3 py-1.5 text-sm font-semibold text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        Delete
                      </button>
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
