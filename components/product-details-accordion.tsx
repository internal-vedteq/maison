"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

interface AccordionItem {
  title: string
  content: string[]
}

interface ProductDetailsAccordionProps {
  items: AccordionItem[]
}

export function ProductDetailsAccordion({ items }: ProductDetailsAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="divide-y divide-border">
      {items.map((item, index) => (
        <div key={index} className="py-5">
          <button 
            onClick={() => toggle(index)} 
            className="flex items-center justify-between w-full text-left group"
          >
            <span className="text-[11px] tracking-[0.25em] uppercase text-foreground group-hover:text-muted-foreground transition-colors duration-300">
              {item.title}
            </span>
            <motion.span
              animate={{ rotate: openIndex === index ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {openIndex === index ? (
                <Minus className="w-4 h-4 text-muted-foreground" strokeWidth={1.25} />
              ) : (
                <Plus className="w-4 h-4 text-muted-foreground" strokeWidth={1.25} />
              )}
            </motion.span>
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ul className="pt-5 space-y-3">
                  {item.content.map((line, i) => (
                    <motion.li 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="text-sm text-muted-foreground leading-relaxed flex items-start gap-3"
                    >
                      <span className="w-1 h-1 bg-accent mt-2 flex-shrink-0" />
                      {line}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
