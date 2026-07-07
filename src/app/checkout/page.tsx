"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"

interface FormData {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  notes: string
}

export default function CheckoutPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    notes: "",
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")

  const required: (keyof FormData)[] = ["name", "email", "address", "city", "state", "zip"]

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {}
    for (const field of required) {
      if (!form[field].trim()) {
        errs[field] = "This field is required"
      }
    }
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      errs.email = "Invalid email address"
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
          })),
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          zip: form.zip,
          message: form.notes,
        }),
      })

      if (!res.ok) throw new Error("Order failed")

      const data = await res.json()
      setOrderNumber(data.orderNumber ?? `STICKER-${Date.now()}`)
      setConfirmed(true)
      clearCart()
    } catch {
      alert("Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmed) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="max-w-lg text-center">
          <span className="text-7xl">🎉</span>
          <h1 className="mt-4 text-4xl font-extrabold text-gray-900">Order Confirmed!</h1>
          <p className="mt-3 text-lg text-gray-500">
            Thank you for your purchase. Your order number is:
          </p>
          <p className="mt-2 text-2xl font-bold text-[#ff6b9d]">{orderNumber}</p>
          <p className="mt-2 text-gray-500">
            You&apos;ll receive a confirmation email shortly.
          </p>
          <Link
            href="/collections"
            className="mt-6 inline-block rounded-full bg-[#ff6b9d] px-8 py-3 text-lg font-bold text-white shadow-lg transition-all hover:scale-105"
          >
            Continue Shopping 🛍️
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-extrabold text-gray-900">Checkout 💳</h1>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-3">
          {/* Form */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">Shipping Information</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Full Name *" name="name" form={form} setForm={setForm} error={errors.name} />
                <Field label="Email *" name="email" type="email" form={form} setForm={setForm} error={errors.email} />
                <Field label="Phone" name="phone" type="tel" form={form} setForm={setForm} error={errors.phone} />
                <div className="sm:col-span-2">
                  <Field label="Address *" name="address" form={form} setForm={setForm} error={errors.address} />
                </div>
                <Field label="City *" name="city" form={form} setForm={setForm} error={errors.city} />
                <Field label="State *" name="state" form={form} setForm={setForm} error={errors.state} />
                <Field label="ZIP Code *" name="zip" form={form} setForm={setForm} error={errors.zip} />
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Order Notes</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none transition focus:border-[#ff6b9d] focus:ring-2 focus:ring-[#ff6b9d]/20"
                    placeholder="Any special requests..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Summary sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-gray-900">Order Summary</h2>
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate">
                      {item.name} &times; {item.quantity}
                    </span>
                    <span className="font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <hr />
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Shipping</span>
                  <span>{totalPrice >= 25 ? "FREE" : "$4.99"}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-extrabold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#ff6b9d]">
                    ${(totalPrice + (totalPrice >= 25 ? 0 : 4.99)).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#ff6b9d] py-3 text-lg font-bold text-white shadow-md transition-all hover:bg-[#e85d8a] disabled:opacity-50"
              >
                {submitting ? "Placing Order..." : "Place Order 🚀"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

function Field({
  label,
  name,
  type = "text",
  form,
  setForm,
  error,
}: {
  label: string
  name: keyof FormData
  type?: string
  form: FormData
  setForm: (v: FormData) => void
  error?: string
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className={`mt-1 w-full rounded-xl border px-4 py-2 text-sm outline-none transition focus:ring-2 focus:ring-[#ff6b9d]/20 ${
          error ? "border-red-400 focus:border-red-400" : "border-gray-200 focus:border-[#ff6b9d]"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}
