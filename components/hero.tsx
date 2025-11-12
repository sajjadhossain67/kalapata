"use client"

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-primary/20 to-transparent py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">প্রামাণিক বাঙালি স্বাদ</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Authentic Bengali Sweets, Biscuits, Biryani & More - Delivered Fresh to Your Door
        </p>
        <div className="grid grid-cols-3 gap-4 text-center max-w-2xl mx-auto">
          <div>
            <div className="text-3xl mb-2">🍪</div>
            <p className="text-sm font-semibold">Traditional Sweets</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🥐</div>
            <p className="text-sm font-semibold">Fresh Biscuits</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🍚</div>
            <p className="text-sm font-semibold">Aromatic Biryani</p>
          </div>
        </div>
      </div>
    </section>
  )
}
