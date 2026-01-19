"use client"

import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, Minus, Plus, ArrowRight } from "lucide-react"
import Link from "next/link"

interface MiniCartProps {
  isOpen: boolean
  onClose: () => void
}

const cartItems = [
  {
    id: "1",
    name: "The Atelier Coat",
    price: 2450,
    quantity: 1,
    size: "M",
    image: "/luxury-wool-coat-product-image.jpg",
  },
  {
    id: "2",
    name: "Cashmere Knit",
    price: 890,
    quantity: 1,
    size: "S",
    image: "/luxury-cashmere-sweater-front-view-editorial-fashi.jpg",
  },
]

export function MiniCart({ isOpen, onClose }: MiniCartProps) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
          />

          {/* Cart panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 lg:p-8 border-b border-border">
              <div>
                <h2 className="font-serif text-xl lg:text-2xl">Shopping Bag</h2>
                <p className="text-xs text-muted-foreground mt-1">{cartItems.length} items</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-foreground hover:text-muted-foreground transition-colors duration-300"
                aria-label="Close cart"
              >
                <X className="h-5 w-5 stroke-[1.25]" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 lg:p-8">
              <div className="space-y-8">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-5"
                  >
                    <div className="w-24 h-32 bg-secondary flex-shrink-0 relative overflow-hidden">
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
                        <p className="text-[11px] tracking-wider text-muted-foreground uppercase">Size: {item.size}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 border border-border">
                          <button className="p-2.5 hover:bg-secondary transition-colors duration-300" aria-label="Decrease quantity">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <button className="p-2.5 hover:bg-secondary transition-colors duration-300" aria-label="Increase quantity">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm tracking-wider">${item.price.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-border p-6 lg:p-8 space-y-6 bg-card">
              <div className="flex justify-between items-center">
                <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Subtotal</span>
                <span className="font-serif text-xl">${subtotal.toLocaleString()}</span>
              </div>
              <p className="text-[11px] text-muted-foreground tracking-wide">
                Shipping and taxes calculated at checkout
              </p>
              <Link 
                href="/checkout" 
                onClick={onClose}
                className="flex items-center justify-center gap-3 w-full py-4 bg-foreground text-background text-sm tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors duration-300"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={onClose}
                className="w-full text-center text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300 luxury-underline py-2"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
