"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"

interface Rate {
  id: string
  name: string
  price: number
  description: string
}

export default function AdminRatesPage() {
  const [rates, setRates] = useState<Rate[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [formName, setFormName] = useState("")
  const [formPrice, setFormPrice] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [formError, setFormError] = useState("")
  const [formSaving, setFormSaving] = useState(false)

  async function fetchRates() {
    try {
      const res = await fetch("/api/rates")
      const data = await res.json()
      setRates(Array.isArray(data) ? data : data.rates || [])
    } catch (err) {
      console.error("Failed to fetch rates", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRates()
  }, [])

  function resetForm() {
    setFormName("")
    setFormPrice("")
    setFormDescription("")
    setFormError("")
    setEditingId(null)
    setShowForm(false)
  }

  function openEdit(rate: Rate) {
    setFormName(rate.name)
    setFormPrice(String(rate.price))
    setFormDescription(rate.description)
    setEditingId(rate.id)
    setShowForm(true)
    setFormError("")
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError("")
    setFormSaving(true)

    const body = {
      name: formName,
      price: parseFloat(formPrice),
      description: formDescription,
    }

    try {
      const url = editingId ? `/api/rates/${editingId}` : "/api/rates"
      const method = editingId ? "PATCH" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (res.ok) {
        resetForm()
        fetchRates()
      } else {
        const data = await res.json()
        setFormError(data.error || "Failed to save rate")
      }
    } catch {
      setFormError("Failed to save rate")
    } finally {
      setFormSaving(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this rate?")) return
    try {
      const res = await fetch(`/api/rates/${id}`, { method: "DELETE" })
      if (res.ok) fetchRates()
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
          <h1 className="text-3xl font-extrabold text-dark">Rates</h1>
          <p className="text-gray-500 mt-1">Manage pricing rates</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true) }}
          className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-colors"
        >
          + Add Rate
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 mb-8 border-t-4 border-accent">
          <h2 className="text-xl font-bold text-dark mb-4">
            {editingId ? "Edit Rate" : "Add New Rate"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
                placeholder="e.g. Standard"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Price (KES)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
                required
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
                placeholder="e.g. 500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
              <input
                type="text"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
                placeholder="Optional description"
              />
            </div>
          </div>
          {formError && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm font-medium mb-4">
              {formError}
            </div>
          )}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={formSaving}
              className="px-6 py-2 bg-accent hover:bg-accent-dark text-white font-bold rounded-lg transition-colors disabled:opacity-50"
            >
              {formSaving ? "Saving..." : editingId ? "Update" : "Create"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-2 text-gray-600 font-semibold hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {rates.length === 0 && !showForm ? (
          <p className="text-gray-400 py-12 text-center">No rates defined. Add your first rate.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-100 text-sm text-gray-500">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Description</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((rate) => (
                <tr key={rate.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-semibold text-dark">{rate.name}</td>
                  <td className="p-4">KES {rate.price.toLocaleString()}</td>
                  <td className="p-4 text-gray-500">{rate.description || "—"}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(rate)}
                        className="px-3 py-1.5 text-sm font-semibold text-accent hover:bg-accent/10 rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(rate.id)}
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
