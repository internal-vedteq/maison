"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"

interface Color {
  name: string
  hex: string
  available: boolean
}

interface ColorSelectorProps {
  colors: Color[]
  onSelect?: (color: string) => void
}

export function ColorSelector({ colors, onSelect }: ColorSelectorProps) {
  const [selected, setSelected] = useState<string | null>(colors.find((c) => c.available)?.name || null)

  const handleSelect = (name: string, available: boolean) => {
    if (!available) return
    setSelected(name)
    onSelect?.(name)
  }

  // Determine if color is dark for check icon visibility
  const isDarkColor = (hex: string) => {
    const color = hex.replace("#", "")
    const r = parseInt(color.substr(0, 2), 16)
    const g = parseInt(color.substr(2, 2), 16)
    const b = parseInt(color.substr(4, 2), 16)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
    return luminance < 0.5
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-foreground">Color</span>
        {selected && (
          <span className="text-[10px] tracking-wider text-muted-foreground">— {selected}</span>
        )}
      </div>
      <div className="flex flex-wrap gap-4">
        {colors.map(({ name, hex, available }) => (
          <motion.button
            key={name}
            onClick={() => handleSelect(name, available)}
            disabled={!available}
            whileHover={available ? { scale: 1.1 } : {}}
            whileTap={available ? { scale: 0.95 } : {}}
            className={`relative w-10 h-10 transition-all duration-300 ${
              !available ? "opacity-25 cursor-not-allowed" : ""
            } ${
              selected === name 
                ? "ring-1 ring-offset-4 ring-offset-background ring-foreground" 
                : "ring-0"
            }`}
            style={{ backgroundColor: hex }}
            title={name}
            aria-label={`Select ${name} color`}
          >
            {selected === name && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Check
                  className={`w-4 h-4 ${isDarkColor(hex) ? "text-white" : "text-foreground"}`}
                  strokeWidth={2.5}
                />
              </motion.span>
            )}
            {!available && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-[140%] h-px bg-foreground/50 rotate-45 absolute" />
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
