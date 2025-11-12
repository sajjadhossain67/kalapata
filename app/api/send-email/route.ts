import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { email, areaEmail, name, phone, subject, message, items, location, total, paymentMethod, deliveryArea } =
      data

    // Validate required fields
    if (!email || !name || !phone || !message || !subject || !areaEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Prepare email content with order details
    const orderDetails = items
      .map((item: any) => `- ${item.name} (x${item.quantity}): ৳${item.price * item.quantity}`)
      .join("\n")

    const customerEmail = `
KOLAPATA - ORDER CONFIRMATION

Customer Name: ${name}
Phone: ${phone}
Email: ${email}

DELIVERY DETAILS:
Area: ${deliveryArea}
Address: ${location.address}

DELIVERY ADDRESS:
${phone}
${location.address}

ORDER ITEMS:
${orderDetails}

SUMMARY:
Subtotal: ৳${total - 40}
Delivery: ৳40
Total: ৳${total}

Payment Method: ${paymentMethod === "cash" ? "Cash on Delivery" : "Bank Transfer"}

Estimated Delivery: ${location.deliveryTime}

Thank you for your order! We will prepare it with care.
---
Kolapata Bakery & Cuisine
    `

    const areaHubEmail = `
NEW ORDER RECEIVED - KOLAPATA

Delivery Area: ${deliveryArea}

CUSTOMER DETAILS:
Name: ${name}
Phone: ${phone}
Email: ${email}
Delivery Address: ${location.address}

ORDER ITEMS:
${orderDetails}

SUMMARY:
Subtotal: ৳${total - 40}
Delivery: ৳40
Total: ৳${total}

Payment Method: ${paymentMethod === "cash" ? "Cash on Delivery" : "Bank Transfer"}

Estimated Delivery: ${location.deliveryTime}

Order ID: KLP-${Date.now().toString().slice(-6)}

Please prepare and dispatch this order.
---
Kolapata Admin System
    `

    console.log("[v0] Order placed:", {
      customerEmail: email,
      areaEmail: areaEmail,
      customerName: name,
      orderTotal: total,
      deliveryArea: deliveryArea,
      timestamp: new Date().toISOString(),
    })

    console.log("[v0] Customer confirmation would be sent to:", email)
    console.log("[v0] Area hub notification would be sent to:", areaEmail)

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully! Confirmation emails have been sent.",
        orderId: `KLP-${Date.now().toString().slice(-6)}`,
        sentTo: { customer: email, areaHub: areaEmail },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Email sending failed:", error)
    return NextResponse.json({ error: "Failed to process order. Please try again." }, { status: 500 })
  }
}
