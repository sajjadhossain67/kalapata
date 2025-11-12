"use client"

import type React from "react"

import { useState } from "react"
import { Send, AlertCircle } from "lucide-react"

const DELIVERY_AREAS = [
  { id: "mograpara", name: "Mograpara", email: "mograpara-kolapata@gmail.com" },
  { id: "uddabganj", name: "Uddabganj", email: "uddabgan-kolapata@gmail.com" },
  { id: "rupgang-meghna", name: "Rupgang Meghna", email: "rupgang-kolapata@gmail.com" },
  { id: "gazaria", name: "Gazaria", email: "gazaria-kolapata@gmail.com" },
  { id: "sonargaon-market", name: "Sonargaon Market", email: "market-kolapata@gmail.com" },
]

interface CheckoutModalProps {
  items: any[]
  location: any
  total: number
  onClose: () => void
}

export default function CheckoutModal({ items, location, total, onClose }: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    deliveryArea: location?.id || "mograpara",
    paymentMethod: "cash",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.deliveryArea) {
        throw new Error("Please fill all required fields")
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        throw new Error("Please enter a valid email address")
      }

      const selectedAreaEmail = DELIVERY_AREAS.find((area) => area.id === formData.deliveryArea)?.email

      const orderSummary = items
        .map((item) => `${item.name} x${item.quantity} - ৳${item.price * item.quantity}`)
        .join("\n")

      const emailContent = `
Order Confirmation - Kolapata

Customer Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Delivery Address: ${formData.address}

Delivery Area: ${DELIVERY_AREAS.find((a) => a.id === formData.deliveryArea)?.name}

Order Items:
${orderSummary}

Total Amount: ৳${total}
Payment Method: ${formData.paymentMethod === "cash" ? "Cash on Delivery" : "Bank Transfer"}

Estimated Delivery Time: ${location?.deliveryTime || "30-45 mins"}

Thank you for your order!
We will confirm your order shortly.

Kolapata Team
📞 ${location?.phone || "01234-567890"}
      `

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          areaEmail: selectedAreaEmail,
          name: formData.name,
          phone: formData.phone,
          subject: `Order Confirmation - Kolapata (Order #${Date.now().toString().slice(-6)})`,
          message: emailContent,
          items,
          location,
          total,
          paymentMethod: formData.paymentMethod,
          deliveryArea: formData.deliveryArea,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to place order")
      }

      setSuccess(true)
      setTimeout(() => {
        window.location.href = "/"
      }, 3000)
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl p-8 text-center max-w-md">
          <div className="text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-primary mb-2">Order Confirmed!</h2>
          <p className="text-muted-foreground mb-4">A confirmation email has been sent to {formData.email}</p>
          <p className="text-sm text-muted-foreground mb-2">
            Order will be sent to: {DELIVERY_AREAS.find((a) => a.id === formData.deliveryArea)?.name} Hub
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            Your order will be delivered in approximately {location?.deliveryTime || "30-45 mins"}
          </p>
          <button
            onClick={onClose}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>

        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-3 mb-4 flex gap-2">
            <AlertCircle size={20} className="text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-border rounded-lg px-3 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-border rounded-lg px-3 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-border rounded-lg px-3 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="01234-567890"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Delivery Address *</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-border rounded-lg px-3 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Your delivery address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Delivery Area *</label>
            <select
              name="deliveryArea"
              value={formData.deliveryArea}
              onChange={handleChange}
              className="w-full border-2 border-primary rounded-lg px-3 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
              required
            >
              <option value="">-- Select Delivery Area --</option>
              {DELIVERY_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
            </select>
            {formData.deliveryArea && (
              <p className="text-xs text-primary mt-2 font-semibold">
                ✓ Confirmation will be sent to: {DELIVERY_AREAS.find((a) => a.id === formData.deliveryArea)?.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Payment Method</label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full border border-border rounded-lg px-3 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="cash">Cash on Delivery</option>
              <option value="bank">Bank Transfer</option>
            </select>
          </div>

          <div className="bg-muted p-3 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Order Total: <span className="font-bold text-primary text-lg">৳ {total}</span>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Send size={18} />
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  )
}
