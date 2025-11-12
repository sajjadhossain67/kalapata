"use client"

import { Plus } from "lucide-react"

interface MenuItemProps {
  item: {
    id: number
    name: string
    description: string
    price: number
    image: string
  }
  onAddToCart: (item: any) => void
}

export default function MenuItem({ item, onAddToCart }: MenuItemProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition">
      <div className="text-5xl mb-3 text-center">{item.image}</div>
      <h3 className="font-semibold text-lg text-foreground mb-1">{item.name}</h3>
      <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-primary">৳ {item.price}</span>
        <button
          onClick={() => onAddToCart(item)}
          className="bg-accent text-accent-foreground p-2 rounded-lg hover:opacity-90 transition"
        >
          <Plus size={20} />
        </button>
      </div>
    </div>
  )
}
