"use client"

import { useState } from "react"
import MenuItem from "./menu-item"

const MENU_ITEMS = [
  {
    category: "Bengali Sweets",
    items: [
      { id: 1, name: "Sandesh", description: "Traditional cottage cheese sweet", price: 60, image: "🍮" },
      { id: 2, name: "Rasgulla", description: "Spongy ball in sugar syrup", price: 50, image: "⚪" },
      { id: 3, name: "Gulab Jamun", description: "Fried milk solids in syrup", price: 70, image: "🤎" },
      { id: 4, name: "Khichuri Pakra", description: "Crumbly semolina sweet", price: 40, image: "🟤" },
      { id: 5, name: "Kalo Jam", description: "Dark brown milk sweet", price: 55, image: "🤎" },
      { id: 6, name: "Shandesh Mishti", description: "Flavored cottage cheese", price: 65, image: "🍮" },
      { id: 7, name: "Rosogolla (Dozen)", description: "Box of fresh spongy sweets", price: 180, image: "⚪" },
      { id: 8, name: "Mishti Doi", description: "Sweetened yogurt with condensed milk", price: 80, image: "🥄" },
      { id: 9, name: "Payesh", description: "Rice pudding with condensed milk", price: 75, image: "🥣" },
    ],
  },
  {
    category: "Biscuits & Pastries",
    items: [
      { id: 10, name: "Luchi", description: "Puffed fried bread", price: 8, image: "🥐" },
      { id: 11, name: "Paratha", description: "Layered flatbread", price: 10, image: "🥘" },
      { id: 12, name: "Tea Biscuit", description: "Crispy dunking biscuit", price: 20, image: "🍪" },
      { id: 13, name: "Coconut Biscuit", description: "Tender coconut biscuit", price: 25, image: "🥜" },
      { id: 14, name: "Ginger Biscuit", description: "Spicy ginger cookie", price: 22, image: "🍪" },
      { id: 15, name: "Butter Cake", description: "Soft butter cake slice", price: 80, image: "🍰" },
      { id: 16, name: "Puri", description: "Deep-fried Indian bread", price: 6, image: "🥐" },
      { id: 17, name: "Chakli", description: "Spiral-shaped savory snack", price: 18, image: "🌀" },
      { id: 18, name: "Chikhalwali", description: "Bengali crunchy biscuit", price: 30, image: "🍪" },
      { id: 19, name: "Kaju Katli", description: "Cashew fudge", price: 120, image: "🟨" },
    ],
  },
  {
    category: "Donuts & Pastries",
    items: [
      { id: 20, name: "Glazed Donut", description: "Classic glazed donut", price: 45, image: "🍩" },
      { id: 21, name: "Chocolate Donut", description: "Rich chocolate coating", price: 50, image: "🍩" },
      { id: 22, name: "Strawberry Donut", description: "Fresh strawberry filling", price: 55, image: "🍩" },
      { id: 23, name: "Custard Pastry", description: "Creamy custard pastry", price: 60, image: "🥐" },
      { id: 24, name: "Apple Cinnamon", description: "Apple & cinnamon pastry", price: 52, image: "🍎" },
      { id: 25, name: "Cheese Danish", description: "Danish with cheese", price: 58, image: "🥐" },
      { id: 26, name: "Honey Glazed", description: "Honey & vanilla donut", price: 48, image: "🍯" },
      { id: 27, name: "Matcha Donut", description: "Green tea flavored donut", price: 55, image: "🍵" },
      { id: 28, name: "Mango Pastry", description: "Fresh mango filling", price: 60, image: "🥭" },
      { id: 29, name: "Blueberry Muffin", description: "Soft blueberry muffin", price: 50, image: "🫐" },
    ],
  },
  {
    category: "Biryani & Main Dishes",
    items: [
      { id: 30, name: "Chicken Biryani", description: "Aromatic basmati rice with chicken", price: 280, image: "🍚" },
      { id: 31, name: "Mutton Biryani", description: "Tender mutton biryani", price: 320, image: "🍚" },
      { id: 32, name: "Vegetable Biryani", description: "Mixed vegetable biryani", price: 220, image: "🍚" },
      { id: 33, name: "Prawn Biryani", description: "Fresh prawn biryani", price: 350, image: "🍚" },
      { id: 34, name: "Beef Kacchi", description: "Raw beef biryani", price: 300, image: "🍚" },
      { id: 35, name: "Mixed Biryani", description: "Chicken, mutton & vegetables", price: 350, image: "🍚" },
      { id: 36, name: "Egg Biryani", description: "Biryani with boiled eggs", price: 240, image: "🥚" },
      { id: 37, name: "Fish Biryani", description: "Fresh fish in aromatic rice", price: 330, image: "🐟" },
    ],
  },
  {
    category: "Curry & Accompaniments",
    items: [
      { id: 38, name: "Chicken Curry", description: "Spiced chicken gravy", price: 200, image: "🍛" },
      { id: 39, name: "Dal Makhani", description: "Creamy lentil curry", price: 150, image: "🍲" },
      { id: 40, name: "Mutton Curry", description: "Rich mutton gravy", price: 240, image: "🍛" },
      { id: 41, name: "Paneer Bharta", description: "Mashed paneer with spices", price: 180, image: "🍛" },
      { id: 42, name: "Vegetable Curry", description: "Mixed vegetable curry", price: 140, image: "🍛" },
      { id: 43, name: "Sambal & Condiments", description: "Lime, onion, green chili", price: 30, image: "🌶️" },
      { id: 44, name: "Beef Curry", description: "Tender beef in spiced gravy", price: 220, image: "🍖️" },
      { id: 45, name: "Fish Curry", description: "Tangy fish in coconut gravy", price: 200, image: "🐟" },
      { id: 46, name: "Prawn Curry", description: "Shrimp in aromatic gravy", price: 250, image: "🍤" },
      { id: 47, name: "Potato Curry", description: "Spiced potato preparation", price: 100, image: "🥔" },
    ],
  },
]

interface MenuSectionProps {
  addToCart: (item: any) => void
  location: any
}

export default function MenuSection({ addToCart, location }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState(0)

  if (!location) {
    return (
      <section className="py-12 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <p className="text-lg text-muted-foreground">Please select a delivery location to view menu</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-primary mb-8">Our Menu</h2>

        {/* Category tabs */}
        <div className="flex overflow-x-auto gap-2 mb-8 pb-2">
          {MENU_ITEMS.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(idx)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
                selectedCategory === idx
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MENU_ITEMS[selectedCategory].items.map((item) => (
            <MenuItem key={item.id} item={item} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
    </section>
  )
}
