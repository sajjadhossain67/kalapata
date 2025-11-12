"use client"

import React from "react"
import { useState } from "react"
import { MapPin, ChevronDown } from "lucide-react"

const BRANCHES = [
  {
    id: "mograpara",
    name: "Mograpara",
    area: "Mograpara",
    address: "Mograpara, Sonargaon",
    phone: "01234-567890",
    deliveryTime: "25-35 mins",
    email: "mograpara-kolapata@gmail.com",
  },
  {
    id: "uddabganj",
    name: "Uddabganj",
    area: "Uddabganj",
    address: "Uddabganj, Sonargaon",
    phone: "01234-567891",
    deliveryTime: "20-30 mins",
    email: "uddabgan-kolapata@gmail.com",
  },
  {
    id: "rupgang-meghna",
    name: "Rupgang Meghna",
    area: "Rupgang Meghna",
    address: "Rupgang Meghna, Sonargaon",
    phone: "01234-567892",
    deliveryTime: "30-40 mins",
    email: "rupgang-kolapata@gmail.com",
  },
  {
    id: "gazaria",
    name: "Gazaria",
    area: "Gazaria",
    address: "Gazaria, Sonargaon",
    phone: "01234-567893",
    deliveryTime: "25-35 mins",
    email: "gazaria-kolapata@gmail.com",
  },
  {
    id: "sonargaon-market",
    name: "Sonargaon Market",
    area: "Sonargaon Market",
    address: "Sonargaon Market, Sonargaon",
    phone: "01234-567894",
    deliveryTime: "15-25 mins",
    email: "market-kolapata@gmail.com",
  },
]

interface LocationSelectorProps {
  onLocationSelect: (location: any) => void
}

export default function LocationSelector({ onLocationSelect }: LocationSelectorProps) {
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0])
  const [expanded, setExpanded] = useState(false)

  React.useEffect(() => {
    onLocationSelect(selectedBranch)
  }, [])

  const handleSelectBranch = (branch: any) => {
    setSelectedBranch(branch)
    onLocationSelect(branch)
    setExpanded(false)
  }

  return (
    <section className="bg-card border-b border-border py-6 px-4 sticky top-16 z-40">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="text-primary" size={20} />
          <h2 className="text-lg font-semibold text-primary">Select Delivery Area</h2>
        </div>

        <div className="relative">
          {selectedBranch && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-full bg-primary/10 border-2 border-primary rounded-lg p-4 cursor-pointer hover:bg-primary/20 transition flex items-center justify-between text-left"
            >
              <div>
                <p className="font-semibold text-primary">{selectedBranch.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{selectedBranch.address}</p>
              </div>
              <ChevronDown
                size={20}
                className={`text-primary transition-transform flex-shrink-0 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          )}

          {expanded && (
            <div className="absolute top-full left-0 right-0 bg-card border border-border rounded-lg shadow-xl mt-2 space-y-2 p-3 z-50 max-h-96 overflow-y-auto">
              {BRANCHES.map((branch) => (
                <button
                  key={branch.id}
                  onClick={() => handleSelectBranch(branch)}
                  className={`w-full border-2 rounded-lg p-4 cursor-pointer transition text-left ${
                    selectedBranch?.id === branch.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary hover:bg-primary/5"
                  }`}
                >
                  <h3 className="font-semibold text-foreground mb-2">{branch.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{branch.address}</p>
                  <p className="text-sm text-primary font-semibold mb-2">📞 {branch.phone}</p>
                  <p className="text-xs text-muted-foreground">⏱️ Delivery: {branch.deliveryTime}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
