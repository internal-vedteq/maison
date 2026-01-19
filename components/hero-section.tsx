"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Main hero area */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left content panel */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 lg:px-16 py-24 lg:py-32 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8 block"
            >
              Autumn / Winter 2026
            </motion.span>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground leading-[1.05] mb-8 text-balance">
              Optimal elegance
              <br />
              <span className="italic">meets</span> exquisite
              <br />
              design
            </h1>
            
            <p className="text-muted-foreground text-base lg:text-lg tracking-wide mb-12 max-w-md mx-auto leading-relaxed">
              Transform your wardrobe into a collection of timeless pieces with our artisan-crafted luxury essentials.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/heritage" className="group flex flex-col items-center">
                <span className="text-xs tracking-[0.25em] uppercase text-foreground mb-3">
                  Learn Our
                  <br />
                  Untold Story
                </span>
                <motion.span 
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 border border-accent flex items-center justify-center text-accent"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
              
              <Link href="/shop" className="group flex flex-col items-center">
                <span className="text-xs tracking-[0.25em] uppercase text-foreground mb-3">
                  Purchase Our
                  <br />
                  Stellar Products
                </span>
                <motion.span 
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 border border-accent flex items-center justify-center text-accent"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right image panel */}
        <div className="relative w-full lg:w-[45%] h-[50vh] lg:h-auto order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div className="absolute inset-4 lg:inset-8 bg-foreground/5">
              <Image
                src="/luxury-minimalist-fashion-model-in-elegant-dark-cl.jpg"
                alt="Elegant fashion model in dark clothing"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Scroll</span>
          <div className="w-px h-12 bg-border relative overflow-hidden">
            <motion.div
              animate={{ y: [-48, 48] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute w-full h-1/2 bg-accent"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
