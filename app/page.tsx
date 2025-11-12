"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import MenuSection from "@/components/menu-section"
import LocationSelector from "@/components/location-selector"
import CartPreview from "@/components/cart-preview"
import Footer from "@/components/footer"

export default function Home() {
  const [cartItems, setCartItems] = useState([])
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [showCart, setShowCart] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const addToCart = (item: any) => {
    setCartItems((prev) => {
      const existing = prev.find((x) => x.id === item.id)
      if (existing) {
        return prev.map((x) => (x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x))
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId: number) => {
    setCartItems((prev) => prev.filter((x) => x.id !== itemId))
  }

  const updateQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
    } else {
      setCartItems((prev) => prev.map((x) => (x.id === itemId ? { ...x, quantity } : x)))
    }
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-background">
      <Header cartCount={cartItems.length} onCartClick={() => setShowCart(!showCart)} />
      {showCart && (
        <CartPreview
          items={cartItems}
          location={selectedLocation}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onClose={() => setShowCart(false)}
        />
      )}
      <Hero />
      <LocationSelector onLocationSelect={setSelectedLocation} />
      <MenuSection addToCart={addToCart} location={selectedLocation} />
      <Footer />
    </main>
  )
}
