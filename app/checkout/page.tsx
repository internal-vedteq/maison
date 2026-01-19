"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronLeft, Lock, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const cartItems = [
  {
    id: "1",
    name: "The Atelier Coat",
    price: 2450,
    quantity: 1,
    size: "M",
    color: "Midnight",
    image: "/luxury-wool-coat-product-image.jpg",
  },
  {
    id: "2",
    name: "Cashmere Knit",
    price: 890,
    quantity: 1,
    size: "S",
    color: "Ivory",
    image: "/cashmere-sweater-ivory.jpg",
  },
]

export default function CheckoutPage() {
  const [step, setStep] = useState<"shipping" | "payment">("shipping")

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const shipping = 0 // Complimentary
  const tax = Math.round(subtotal * 0.08)
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/shop"
              className="flex items-center gap-2 text-xs tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Continue Shopping</span>
            </Link>
            <Link href="/" className="font-serif text-xl lg:text-2xl tracking-[0.35em] uppercase">
              Maison
            </Link>
            <div className="flex items-center gap-2 text-xs tracking-wider text-muted-foreground">
              <Lock className="h-4 w-4" />
              <span className="hidden sm:inline">Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Forms */}
          <div className="order-2 lg:order-1">
            {/* Steps indicator */}
            <div className="flex items-center gap-6 mb-12">
              <button
                onClick={() => setStep("shipping")}
                className={`text-xs tracking-[0.25em] uppercase transition-colors duration-300 pb-2 border-b ${
                  step === "shipping" 
                    ? "text-foreground border-foreground" 
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                Shipping
              </button>
              <div className="h-px w-10 bg-border" />
              <button
                onClick={() => setStep("payment")}
                className={`text-xs tracking-[0.25em] uppercase transition-colors duration-300 pb-2 border-b ${
                  step === "payment" 
                    ? "text-foreground border-foreground" 
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
              >
                Payment
              </button>
            </div>

            {step === "shipping" && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="font-serif text-3xl mb-10">Shipping Information</h2>

                {/* Contact */}
                <div className="mb-10">
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-5">Contact</h3>
                  <div className="space-y-5">
                    <div>
                      <Label htmlFor="email" className="text-xs tracking-wider text-foreground/80">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-xs tracking-wider text-foreground/80">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="mb-10">
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-5">Shipping Address</h3>
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <Label htmlFor="firstName" className="text-xs tracking-wider text-foreground/80">
                          First Name
                        </Label>
                        <Input id="firstName" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-xs tracking-wider text-foreground/80">
                          Last Name
                        </Label>
                        <Input id="lastName" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address" className="text-xs tracking-wider text-foreground/80">
                        Address
                      </Label>
                      <Input id="address" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                    </div>
                    <div>
                      <Label htmlFor="apartment" className="text-xs tracking-wider text-foreground/80">
                        Apartment, suite, etc. (optional)
                      </Label>
                      <Input id="apartment" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                    </div>
                    <div className="grid grid-cols-3 gap-5">
                      <div>
                        <Label htmlFor="city" className="text-xs tracking-wider text-foreground/80">
                          City
                        </Label>
                        <Input id="city" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                      </div>
                      <div>
                        <Label htmlFor="state" className="text-xs tracking-wider text-foreground/80">
                          State
                        </Label>
                        <Input id="state" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                      </div>
                      <div>
                        <Label htmlFor="zip" className="text-xs tracking-wider text-foreground/80">
                          ZIP Code
                        </Label>
                        <Input id="zip" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                      </div>
                    </div>
                  </div>
                </div>

                <motion.button 
                  onClick={() => setStep("payment")} 
                  className="group w-full py-5 bg-foreground text-background text-sm tracking-[0.25em] uppercase hover:bg-foreground/90 transition-colors duration-300 flex items-center justify-center gap-3"
                  whileTap={{ scale: 0.98 }}
                >
                  Continue to Payment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </motion.div>
            )}

            {step === "payment" && (
              <motion.div 
                initial={{ opacity: 0, x: 30 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="font-serif text-3xl mb-10">Payment Details</h2>

                <div className="space-y-5 mb-10">
                  <div>
                    <Label htmlFor="cardName" className="text-xs tracking-wider text-foreground/80">
                      Name on Card
                    </Label>
                    <Input id="cardName" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" />
                  </div>
                  <div>
                    <Label htmlFor="cardNumber" className="text-xs tracking-wider text-foreground/80">
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="expiry" className="text-xs tracking-wider text-foreground/80">
                        Expiry Date
                      </Label>
                      <Input
                        id="expiry"
                        className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm"
                        placeholder="MM / YY"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvc" className="text-xs tracking-wider text-foreground/80">
                        CVC
                      </Label>
                      <Input id="cvc" className="mt-2 border-border bg-transparent focus:border-accent focus:ring-0 text-sm" placeholder="123" />
                    </div>
                  </div>
                </div>

                <div className="border border-border p-5 mb-10">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    By placing your order, you agree to our{" "}
                    <Link href="#" className="text-foreground underline underline-offset-2 hover:no-underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-foreground underline underline-offset-2 hover:no-underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                <motion.button 
                  className="group w-full py-5 bg-foreground text-background text-sm tracking-[0.25em] uppercase hover:bg-foreground/90 transition-colors duration-300 flex items-center justify-center gap-3"
                  whileTap={{ scale: 0.98 }}
                >
                  Place Order — ${total.toLocaleString()}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>

                <button
                  onClick={() => setStep("shipping")}
                  className="w-full mt-6 text-center text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  Back to Shipping
                </button>
              </motion.div>
            )}
          </div>

          {/* Right - Order Summary */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-32 bg-card p-8 lg:p-10">
              <h2 className="font-serif text-2xl mb-8">Order Summary</h2>

              <div className="space-y-8 mb-8">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-5"
                  >
                    <div className="w-24 h-32 bg-secondary flex-shrink-0 relative">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        sizes="96px"
                        loading="lazy"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-serif text-base mb-1">{item.name}</h3>
                        <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
                          {item.color} / {item.size}
                        </p>
                        <p className="text-[11px] tracking-wider text-muted-foreground uppercase">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm tracking-wider">${item.price.toLocaleString()}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-border pt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground tracking-wider">Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground tracking-wider">Shipping</span>
                  <span className="text-accent">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground tracking-wider">Estimated Tax</span>
                  <span>${tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="text-xs tracking-[0.2em] uppercase">Total</span>
                  <span className="font-serif text-2xl">${total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 p-5 bg-secondary">
                <p className="text-[11px] text-muted-foreground leading-relaxed tracking-wide">
                  All orders include complimentary shipping and signature gift packaging. Expected delivery within 5-7
                  business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
