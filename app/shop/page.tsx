"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { products, categories } from "@/lib/products"
import { ArrowRight } from "lucide-react"

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProducts = activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/shop-hero-luxury-fashion-collection.jpg"
            alt="Shop collection"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>

        <motion.div
          className="relative z-10 text-center text-background px-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs tracking-[0.4em] uppercase text-background/60 mb-6 block">
            Autumn / Winter 2026
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8">The Collection</h1>
          <p className="text-base lg:text-lg text-background/70 max-w-xl mx-auto leading-relaxed">
            Timeless pieces crafted with intention. Each item represents our commitment to exceptional quality.
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-border bg-card sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`text-xs tracking-[0.25em] uppercase transition-all duration-300 pb-2 border-b ${
                  activeCategory === category
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </nav>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20 md:py-28 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16 md:gap-x-10 md:gap-y-20"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link href={`/product/${product.id}`} className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-5">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        loading="lazy"
                        className="object-cover transition-all duration-1000 ease-out group-hover:scale-105 group-hover:opacity-0"
                      />
                      <Image
                        src={product.hoverImage || "/placeholder.svg"}
                        alt={`${product.name} alternate view`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        loading="lazy"
                        className="object-cover absolute inset-0 opacity-0 transition-all duration-1000 ease-out group-hover:opacity-100 group-hover:scale-105"
                      />
                      
                      {/* Quick view overlay */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-foreground/5 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      >
                        <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/80 bg-background/90 backdrop-blur-sm px-4 py-2">
                          Quick View
                        </span>
                      </motion.div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] tracking-[0.3em] text-accent uppercase">{product.category}</p>
                      <h3 className="font-serif text-lg lg:text-xl text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground tracking-wider">${product.price.toLocaleString()}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Heritage CTA */}
      <section className="border-t border-border py-24 md:py-32 bg-background">
        <motion.div 
          className="max-w-4xl mx-auto px-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6 block">
            Our Legacy
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8">Crafted with Purpose</h2>
          <p className="text-muted-foreground mb-12 max-w-xl mx-auto text-base lg:text-lg leading-relaxed">
            Every piece in our collection carries forward a legacy of Italian craftsmanship spanning over 175 years.
          </p>
          <Link
            href="/heritage"
            className="group inline-flex items-center gap-4"
          >
            <span className="text-sm tracking-[0.25em] uppercase text-foreground luxury-underline">
              Discover Our Heritage
            </span>
            <motion.span 
              className="w-10 h-10 border border-border flex items-center justify-center text-foreground group-hover:border-accent group-hover:text-accent transition-colors duration-300"
              whileHover={{ x: 5 }}
            >
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </Link>
        </motion.div>
      </section>

      <PremiumFooter />
    </main>
  )
}
