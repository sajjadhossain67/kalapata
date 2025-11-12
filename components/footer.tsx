"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="text-xl font-bold mb-4">🍛 Kolapata</h3>
          <p className="text-sm opacity-90">Authentic Bengali Bakery & Cuisine</p>
          <p className="text-sm opacity-75 mt-2">
            Delivering fresh, traditional Bengali sweets and dishes to your doorstep.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-accent transition">
                Our Menu
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition">
                Delivery Areas
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-accent transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p className="text-sm mb-2">📞 01234-567890</p>
          <p className="text-sm mb-2">📍 Sonargaon, Narayanganj</p>
          <p className="text-sm">📧 info@kolapata.com</p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/30 pt-8">
        <p className="text-center text-sm opacity-75">
          © {currentYear} Kolapata. All rights reserved. | Serving authentic Bengali cuisine with love.
        </p>
      </div>
    </footer>
  )
}
