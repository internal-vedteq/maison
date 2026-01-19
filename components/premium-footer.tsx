"use client"

import React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Instagram, Facebook, ArrowRight } from "lucide-react"

export function PremiumFooter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        setEmail("")
      }, 3000)
    }
  }

  const footerLinks = {
    shop: [
      { label: "New Arrivals", href: "/shop/new" },
      { label: "Women", href: "/shop/women" },
      { label: "Men", href: "/shop/men" },
      { label: "Accessories", href: "/shop/accessories" },
      { label: "Timepieces", href: "/shop/timepieces" },
    ],
    about: [
      { label: "Our Heritage", href: "/heritage" },
      { label: "Craftsmanship", href: "/craftsmanship" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
    support: [
      { label: "Contact Us", href: "/contact" },
      { label: "Shipping & Returns", href: "/shipping" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Care Instructions", href: "/care" },
    ],
  }

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter section */}
      <div className="border-b border-background/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-md"
            >
              <h3 className="font-serif text-2xl lg:text-3xl mb-3">Stay Connected</h3>
              <p className="text-background/50 text-sm leading-relaxed">
                Subscribe for exclusive access to new collections, private events, and artisan stories.
              </p>
            </motion.div>
            
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              onSubmit={handleSubmit}
              className="flex-1 max-w-md lg:ml-auto"
            >
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent border-b border-background/20 py-4 pr-12 text-sm placeholder:text-background/30 focus:outline-none focus:border-background/50 transition-colors duration-300"
                  disabled={isSubmitted}
                />
                <button 
                  type="submit"
                  className="absolute right-0 p-2 text-background/60 hover:text-background transition-colors duration-300 disabled:opacity-50"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <span className="text-xs tracking-wider">Thank you</span>
                  ) : (
                    <ArrowRight className="h-5 w-5" />
                  )}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2 md:col-span-1"
          >
            <Link href="/" className="font-serif text-2xl tracking-[0.3em] uppercase mb-6 inline-block">
              Maison
            </Link>
            <p className="text-background/40 text-sm leading-relaxed max-w-xs">
              Timeless elegance, modern refinement. Crafted in Italy since 1847.
            </p>
          </motion.div>

          {/* Shop links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-[10px] tracking-[0.3em] uppercase mb-8 text-background/40">Shop</h4>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-background/60 hover:text-background transition-colors duration-300 luxury-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* About links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-[10px] tracking-[0.3em] uppercase mb-8 text-background/40">About</h4>
            <ul className="space-y-4">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-background/60 hover:text-background transition-colors duration-300 luxury-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-[10px] tracking-[0.3em] uppercase mb-8 text-background/40">Support</h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-background/60 hover:text-background transition-colors duration-300 luxury-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <a 
              href="https://instagram.com" 
              className="p-2 text-background/40 hover:text-background transition-colors duration-300" 
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5 stroke-[1.25]" />
            </a>
            <a 
              href="https://facebook.com" 
              className="p-2 text-background/40 hover:text-background transition-colors duration-300" 
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5 stroke-[1.25]" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-[11px] tracking-wider text-background/30">
            <Link href="/privacy" className="hover:text-background/60 transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-background/60 transition-colors duration-300">
              Terms of Service
            </Link>
            <span>© 2026 Maison. All rights reserved.</span>
          </div>
        </div>
      </div>

      {/* Large decorative brand name */}
      <div className="relative overflow-hidden py-12 lg:py-16 border-t border-background/5">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <span className="font-serif text-[12vw] lg:text-[10vw] tracking-[0.2em] uppercase text-background/[0.03] select-none">
            Maison
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
