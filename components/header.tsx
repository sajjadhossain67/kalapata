"use client"

import { ShoppingCart, Phone } from "lucide-react"

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold tracking-tight">🍛 Kolapata</div>
          <span className="text-sm opacity-90">Bengali Bakery & Cuisine</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:01234567890" className="flex items-center gap-2 hover:opacity-80 transition">
            <Phone size={18} />
            <span className="hidden sm:inline text-sm">01234-567890</span>
          </a>
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-2 bg-accent text-accent-foreground px-3 py-2 rounded-lg hover:bg-opacity-90 transition"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
