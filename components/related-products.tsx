"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import type { Product } from "@/lib/products"
import { ArrowRight } from "lucide-react"

interface RelatedProductsProps {
  products: Product[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <section className="py-24 md:py-32 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 block">
            Complete Your Look
          </span>
          <h2 className="font-serif text-3xl md:text-4xl">You May Also Like</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/product/${product.id}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-5">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover transition-all duration-1000 group-hover:scale-105"
                  />
                  
                  {/* Quick view overlay */}
                  <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                    <span className="text-[9px] tracking-[0.25em] uppercase text-foreground/80 bg-background/90 backdrop-blur-sm px-3 py-1.5">
                      View
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[9px] tracking-[0.25em] text-accent uppercase">{product.category}</p>
                  <h3 className="font-serif text-sm md:text-base text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground tracking-wider">
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link
            href="/shop"
            className="group inline-flex items-center gap-3"
          >
            <span className="text-sm tracking-[0.2em] uppercase text-foreground luxury-underline">
              View All Products
            </span>
            <motion.span whileHover={{ x: 5 }}>
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
