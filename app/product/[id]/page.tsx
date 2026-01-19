"use client"

import { use } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { ProductGallery } from "@/components/product-gallery"
import { SizeSelector } from "@/components/size-selector"
import { ColorSelector } from "@/components/color-selector"
import { ProductDetailsAccordion } from "@/components/product-details-accordion"
import { RelatedProducts } from "@/components/related-products"
import { getProductById, getRelatedProducts } from "@/lib/products"
import { ChevronRight, ArrowRight } from "lucide-react"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(id, 4)

  const accordionItems = [
    {
      title: "Details",
      content: product.details,
    },
    {
      title: "Materials",
      content: product.materials,
    },
    {
      title: "Care",
      content: product.care,
    },
    {
      title: "Shipping & Returns",
      content: [
        "Complimentary shipping on all orders",
        "Express delivery available",
        "Free returns within 30 days",
        "Items must be unworn with tags attached",
      ],
    },
  ]

  const galleryImages = [
    product.image,
    product.hoverImage,
    product.image.replace("query=", "query=detail "),
    product.hoverImage.replace("query=", "query=closeup "),
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-28 lg:pt-32 pb-10">
        <nav className="flex items-center gap-2 text-[11px] tracking-wider text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors duration-300">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-foreground transition-colors duration-300">
            Shop
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors duration-300">
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductGallery images={galleryImages} productName={product.name} />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:sticky lg:top-32 lg:self-start space-y-10"
          >
            {/* Header */}
            <div className="space-y-4">
              <p className="text-[10px] tracking-[0.3em] text-accent uppercase">{product.category}</p>
              <h1 className="font-serif text-4xl md:text-5xl">{product.name}</h1>
              <p className="font-serif text-2xl text-foreground/80">${product.price.toLocaleString()}</p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-base">{product.longDescription}</p>

            {/* Color Selector */}
            {product.colors.length > 0 && <ColorSelector colors={product.colors} />}

            {/* Size Selector */}
            <SizeSelector sizes={product.sizes} />

            {/* Add to Bag */}
            <motion.button
              className="group w-full py-5 bg-foreground text-background text-sm tracking-[0.25em] uppercase hover:bg-foreground/90 transition-colors duration-300 flex items-center justify-center gap-3"
              whileTap={{ scale: 0.98 }}
            >
              Add to Bag
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            {/* Made In */}
            <p className="text-[10px] text-muted-foreground text-center tracking-[0.3em] uppercase">
              Made in {product.madeIn}
            </p>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Accordion */}
            <ProductDetailsAccordion items={accordionItems} />
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      <RelatedProducts products={relatedProducts} />

      <PremiumFooter />
    </main>
  )
}
