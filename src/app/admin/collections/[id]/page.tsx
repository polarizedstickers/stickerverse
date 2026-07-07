"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useRouter, useParams } from "next/navigation"

interface Collection {
  id: string
  name: string
  description: string
  imageUrl: string
  price: number
}

export default function EditCollectionPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const [collection, setCollection] = useState<Collection | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchCollection() {
      try {
        const res = await fetch(`/api/collections/${id}`)
        if (!res.ok) throw new Error("Not found")
        const data = await res.json()
        setCollection(data)
        setImageUrl(data.imageUrl || "")
      } catch {
        setError("Collection not found")
      } finally {
        setLoading(false)
      }
    }
    fetchCollection()
  }, [id])

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append("file", file)

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      const data = await res.json()
      if (res.ok) {
        setImageUrl(data.url || data.imageUrl)
      } else {
        setError(data.error || "Upload failed")
      }
    } catch {
      setError("Upload failed")
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    setSaving(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const body = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      imageUrl,
      price: parseFloat(formData.get("price") as string),
    }

    try {
      const res = await fetch(`/api/collections/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (res.ok) {
        router.push("/admin/collections")
      } else {
        const data = await res.json()
        setError(data.error || "Failed to update collection")
      }
    } catch {
      setError("Failed to update collection")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary" />
      </div>
    )
  }

  if (!collection) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-gray-400">Collection not found</p>
        <button
          onClick={() => router.push("/admin/collections")}
          className="mt-4 px-6 py-2 bg-primary text-white rounded-lg font-semibold"
        >
          Back to Collections
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-dark transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="text-3xl font-extrabold text-dark">Edit Collection</h1>
          <p className="text-gray-500 mt-1">{collection.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
            Collection Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={collection.name}
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={collection.description}
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Image</label>
          <div className="flex items-center gap-4">
            <label className="flex-1 cursor-pointer">
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center hover:border-primary transition-colors">
                {uploading ? (
                  <p className="text-gray-400">Uploading...</p>
                ) : imageUrl ? (
                  <p className="text-green-600 font-semibold">Image uploaded ✓</p>
                ) : (
                  <p className="text-gray-400">Click to upload image</p>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
            {imageUrl && (
              <img src={imageUrl} alt="Preview" className="w-20 h-20 rounded-lg object-cover border border-gray-200" />
            )}
          </div>
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-1">
            Price (KES)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            required
            defaultValue={collection.price}
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
          />
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-sm font-medium">
            {error}
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="px-8 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/collections")}
            className="px-8 py-2.5 text-gray-600 font-semibold hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
