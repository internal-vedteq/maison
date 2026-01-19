"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface Size {
  size: string
  available: boolean
}

interface SizeSelectorProps {
  sizes: Size[]
  onSelect?: (size: string) => void
}

export function SizeSelector({ sizes, onSelect }: SizeSelectorProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (size: string, available: boolean) => {
    if (!available) return
    setSelected(size)
    onSelect?.(size)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] tracking-[0.3em] uppercase text-foreground">Size</span>
        <button className="text-[10px] tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300 luxury-underline">
          Size Guide
        </button>
      </div>
      <div className="flex flex-wrap gap-3">
        {sizes.map(({ size, available }) => (
          <motion.button
            key={size}
            onClick={() => handleSelect(size, available)}
            disabled={!available}
            whileHover={available ? { scale: 1.02 } : {}}
            whileTap={available ? { scale: 0.98 } : {}}
            className={`min-w-[3.5rem] px-5 py-3.5 text-sm tracking-wider border transition-all duration-300 ${
              selected === size
                ? "border-foreground bg-foreground text-background"
                : available
                  ? "border-border hover:border-foreground bg-transparent text-foreground"
                  : "border-border/50 text-muted-foreground/30 cursor-not-allowed line-through bg-secondary/30"
            }`}
          >
            {size}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
