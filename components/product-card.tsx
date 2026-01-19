"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import Link from "next/link"

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  hoverImage: string
  category: string
  index: number
}

export function ProductCard({ id, name, price, image, hoverImage, category, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/product/${id}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-6">
          {/* Primary image */}
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className={`object-cover transition-all duration-1000 ease-out ${
              isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
          />
          {/* Secondary hover image */}
          <Image
            src={hoverImage || "/placeholder.svg"}
            alt={`${name} alternate view`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className={`object-cover transition-all duration-1000 ease-out ${
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
          
          {/* Subtle overlay on hover */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-foreground/5"
          />
          
          {/* Quick view indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-4 left-4 right-4"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/80 bg-background/90 backdrop-blur-sm px-4 py-2 block text-center">
              Quick View
            </span>
          </motion.div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.3em] uppercase text-accent">{category}</p>
          <h3 className="font-serif text-lg lg:text-xl text-foreground group-hover:text-muted-foreground transition-colors duration-300">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground tracking-wider">
            ${price.toLocaleString()}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
