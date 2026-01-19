"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"

export function HeritageSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6])

  const stats = [
    { value: "1847", label: "Founded" },
    { value: "5", label: "Generations" },
    { value: "200+", label: "Hours per Piece" },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 -top-24 -bottom-24">
        <Image
          src="/italian-atelier-workshop-artisan-crafting-luxury-l.jpg"
          alt="Heritage craftsmanship in Italian atelier"
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 bg-foreground/70" 
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-8 py-28 lg:py-40">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="text-xs tracking-[0.4em] uppercase text-background/60 mb-8 block">
              Our Heritage
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-background mb-10 leading-[1.1] text-balance">
              Crafted with Intention,
              <br />
              <span className="italic">Made in Italy</span>
            </h2>
            
            <p className="text-background/70 text-base lg:text-xl leading-relaxed max-w-2xl mx-auto mb-16">
              For over five generations, our artisans have perfected the art of quiet luxury. 
              Each piece is meticulously crafted in our Florence atelier, where tradition meets contemporary vision.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-16 lg:gap-24 mb-16">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <span className="font-serif text-5xl lg:text-6xl text-background block mb-3">
                    {stat.value}
                  </span>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-background/50">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link
                href="/heritage"
                className="group inline-flex items-center gap-4"
              >
                <span className="text-sm tracking-[0.25em] uppercase text-background/80 hover:text-background transition-colors duration-300">
                  Discover Our Story
                </span>
                <motion.span 
                  className="w-10 h-10 border border-background/30 flex items-center justify-center text-background/80 group-hover:border-background/60 group-hover:text-background transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-background/20 to-transparent" />
    </section>
  )
}
