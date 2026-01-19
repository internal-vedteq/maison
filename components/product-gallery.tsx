"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

interface ProductGalleryProps {
  images: string[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-5">
      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveIndex(index)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative w-20 h-28 lg:w-24 lg:h-32 flex-shrink-0 overflow-hidden bg-secondary transition-all duration-500 ${
              activeIndex === index 
                ? "ring-1 ring-foreground ring-offset-2 ring-offset-background" 
                : "opacity-50 hover:opacity-80"
            }`}
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`${productName} view ${index + 1}`}
              fill
              sizes="96px"
              loading="lazy"
              className="object-cover"
            />
          </motion.button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative flex-1 aspect-[3/4] bg-secondary overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[activeIndex] || "/placeholder.svg"}
              alt={productName}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={activeIndex === 0}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Image counter */}
        <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5">
          <span className="text-[10px] tracking-[0.2em] text-foreground">
            {activeIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  )
}
