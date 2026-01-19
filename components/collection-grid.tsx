"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { ArrowRight } from "lucide-react"

const products = [
  {
    id: "silk-evening-coat",
    name: "The Atelier Coat",
    price: 2450,
    image: "/luxury-wool-coat-front-view-editorial-fashion-phot.jpg",
    hoverImage: "/luxury-wool-coat-back-view-editorial-fashion-photo.jpg",
    category: "Outerwear",
  },
  {
    id: "cashmere-wrap-dress",
    name: "Silk Evening Dress",
    price: 1890,
    image: "/elegant-silk-evening-dress-front-view-editorial-fa.jpg",
    hoverImage: "/elegant-silk-evening-dress-detail-view-editorial-f.jpg",
    category: "Dresses",
  },
  {
    id: "merino-turtleneck",
    name: "Cashmere Knit",
    price: 890,
    image: "/luxury-cashmere-sweater-front-view-editorial-fashi.jpg",
    hoverImage: "/luxury-cashmere-sweater-texture-detail-editorial-f.jpg",
    category: "Knitwear",
  },
  {
    id: "linen-trousers",
    name: "Tailored Trousers",
    price: 680,
    image: "/luxury-tailored-trousers-front-view-editorial-fash.jpg",
    hoverImage: "/luxury-tailored-trousers-side-view-editorial-fashi.jpg",
    category: "Bottoms",
  },
  {
    id: "structured-handbag",
    name: "Leather Tote",
    price: 1650,
    image: "/luxury-leather-tote-bag-front-view-editorial-produ.jpg",
    hoverImage: "/luxury-leather-tote-bag-interior-view-editorial-pr.jpg",
    category: "Accessories",
  },
  {
    id: "leather-belt",
    name: "Heritage Watch",
    price: 4200,
    image: "/luxury-minimalist-watch-face-view-editorial-produc.jpg",
    hoverImage: "/luxury-minimalist-watch-side-profile-editorial-pro.jpg",
    category: "Timepieces",
  },
]

export function CollectionGrid() {
  return (
    <section className="py-28 lg:py-40 px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20 lg:mb-28"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6 block">
            The Collection
          </span>
          <h2 className="font-serif text-4xl lg:text-6xl xl:text-7xl mb-6 text-balance">
            Curated Selection
          </h2>
          <p className="text-muted-foreground tracking-wide max-w-lg mx-auto text-base lg:text-lg leading-relaxed">
            Each piece tells a story of meticulous craftsmanship and timeless design
          </p>
        </motion.div>

        {/* Asymmetrical product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 lg:gap-x-12 lg:gap-y-24">
          {/* First row - staggered layout */}
          <div className="lg:pt-16">
            <ProductCard {...products[0]} index={0} />
          </div>
          <div className="lg:-mt-8">
            <ProductCard {...products[1]} index={1} />
          </div>
          <div className="lg:pt-32">
            <ProductCard {...products[2]} index={2} />
          </div>

          {/* Second row - different stagger */}
          <div className="lg:-mt-8">
            <ProductCard {...products[3]} index={3} />
          </div>
          <div className="lg:pt-20">
            <ProductCard {...products[4]} index={4} />
          </div>
          <div className="lg:-mt-16">
            <ProductCard {...products[5]} index={5} />
          </div>
        </div>

        {/* View collection CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-20 lg:mt-32"
        >
          <Link
            href="/shop"
            className="group inline-flex items-center gap-4"
          >
            <span className="text-sm tracking-[0.25em] uppercase text-foreground luxury-underline">
              View Full Collection
            </span>
            <motion.span 
              className="w-10 h-10 border border-border flex items-center justify-center text-foreground group-hover:border-accent group-hover:text-accent transition-colors duration-300"
              whileHover={{ x: 5 }}
            >
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
