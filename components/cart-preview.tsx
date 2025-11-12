"use client"

import { useState } from "react"
import { X, Minus, Plus } from "lucide-react"
import CheckoutModal from "./checkout-modal"

interface CartPreviewProps {
  items: any[]
  location: any
  onUpdateQuantity: (id: number, qty: number) => void
  onRemove: (id: number) => void
  onClose: () => void
}

export default function CartPreview({ items, location, onUpdateQuantity, onRemove, onClose }: CartPreviewProps) {
  const [showCheckout, setShowCheckout] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryCharge = 40
  const total = subtotal + deliveryCharge

  if (items.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
        <div className="bg-card w-full rounded-t-2xl p-6 animate-in slide-in-from-bottom">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Your Cart</h2>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg">
              <X size={24} />
            </button>
          </div>
          <p className="text-muted-foreground text-center py-8">Your cart is empty</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-card w-full rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Your Cart ({items.length} items)</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg">
            <X size={24} />
          </button>
        </div>

        {location && (
          <div className="bg-primary/10 border border-primary rounded-lg p-3 mb-4">
            <p className="text-sm font-semibold text-primary">{location.name}</p>
            <p className="text-xs text-muted-foreground">{location.address}</p>
          </div>
        )}

        <div className="space-y-3 mb-6">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between bg-muted p-3 rounded-lg">
              <div className="flex-1">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted-foreground">৳ {item.price} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="p-1 hover:bg-background rounded"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="p-1 hover:bg-background rounded"
                >
                  <Plus size={16} />
                </button>
                <button
                  onClick={() => onRemove(item.id)}
                  className="ml-2 p-1 hover:bg-destructive hover:text-destructive-foreground rounded"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-4 space-y-2 mb-6">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span className="font-semibold">৳ {subtotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Delivery Charge:</span>
            <span className="font-semibold">৳ {deliveryCharge}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-primary pt-2 border-t border-border">
            <span>Total:</span>
            <span>৳ {total}</span>
          </div>
        </div>

        {location ? (
          <button
            onClick={() => setShowCheckout(true)}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition mb-2"
          >
            Proceed to Checkout
          </button>
        ) : (
          <button
            disabled
            className="w-full bg-muted text-muted-foreground py-3 rounded-lg font-semibold opacity-50 mb-2 cursor-not-allowed"
          >
            Select Location to Checkout
          </button>
        )}
        <button
          onClick={onClose}
          className="w-full bg-muted text-muted-foreground py-3 rounded-lg font-semibold hover:bg-secondary transition"
        >
          Continue Shopping
        </button>

        {showCheckout && location && (
          <CheckoutModal items={items} location={location} total={total} onClose={() => setShowCheckout(false)} />
        )}
      </div>
    </div>
  )
}
