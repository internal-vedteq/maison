"use client"

import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const timeline = [
  {
    year: "1847",
    title: "The Beginning",
    description:
      "Giuseppe Maison established our first atelier in Florence, crafting bespoke leather goods for Italian nobility. His vision was simple: create pieces that transcend time.",
  },
  {
    year: "1892",
    title: "Royal Appointment",
    description:
      "Recognized for exceptional craftsmanship, Maison received its first royal warrant, establishing a tradition of serving discerning clientele across Europe.",
  },
  {
    year: "1935",
    title: "The Signature Stitch",
    description:
      "Third-generation artisan Marco Maison perfected our distinctive hand-stitching technique, now recognized worldwide as the hallmark of authentic Maison pieces.",
  },
  {
    year: "1978",
    title: "Global Expansion",
    description:
      "While maintaining our Florence atelier as the heart of production, Maison opened boutiques in Paris, Milan, and New York, sharing Italian excellence with the world.",
  },
  {
    year: "2024",
    title: "Contemporary Vision",
    description:
      "Today, the fifth generation continues our legacy, blending centuries of tradition with contemporary design to create pieces for the modern connoisseur.",
  },
]

const values = [
  {
    title: "Artisanal Excellence",
    description:
      "Every piece is crafted by master artisans with decades of experience, ensuring unparalleled quality and attention to detail.",
    image: "/artisan-hands-crafting-leather-luxury-goods.jpg",
  },
  {
    title: "Sustainable Luxury",
    description:
      "We source only the finest materials from ethical suppliers, believing true luxury must be responsible to both people and planet.",
    image: "/premium-leather-material-sustainable-luxury.jpg",
  },
  {
    title: "Timeless Design",
    description:
      "Our designs eschew fleeting trends in favor of enduring elegance, creating pieces meant to be treasured for generations.",
    image: "/minimalist-luxury-handbag-timeless-design.jpg",
  },
]

const craftsmen = [
  {
    name: "Lorenzo Benedetti",
    role: "Master Leather Artisan",
    years: "42 years",
    image: "/elderly-italian-craftsman-portrait-luxury.jpg",
  },
  {
    name: "Sofia Marchetti",
    role: "Lead Designer",
    years: "18 years",
    image: "/elegant-italian-woman-designer-portrait.jpg",
  },
  {
    name: "Alessandro Rossi",
    role: "Quality Director",
    years: "28 years",
    image: "/distinguished-italian-man-portrait-luxury.jpg",
  },
]

export default function HeritagePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[80vh] lg:h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Image
            src="/florence-italy-aerial-view-luxury-historic.jpg"
            alt="Florence, Italy"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs tracking-[0.4em] uppercase text-background/60 mb-8 block"
          >
            Since 1847
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-background mb-8 leading-[1.05] text-balance"
          >
            Our Heritage
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-background/70 text-base lg:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Five generations of Italian craftsmanship, dedicated to the pursuit of timeless elegance.
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-px h-16 bg-background/30 relative overflow-hidden"
          >
            <motion.div
              animate={{ y: [-64, 64] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="absolute w-full h-1/2 bg-background/60"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="py-28 lg:py-40 px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-2xl lg:text-4xl text-foreground leading-relaxed text-balance"
          >
            In the heart of Florence, where the Renaissance redefined beauty and craftsmanship, our story began. What
            started as a modest workshop has evolved into a symbol of Italian excellence.
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 lg:py-40 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 lg:mb-28"
          >
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6 block">Our Journey</span>
            <h2 className="font-serif text-4xl lg:text-6xl">A Legacy of Excellence</h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16 mb-16 lg:mb-24 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                  <span className="font-serif text-5xl lg:text-6xl text-accent/30 block mb-4">
                    {item.year}
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>

                {/* Dot */}
                <div className="hidden lg:flex items-center justify-center relative z-10">
                  <div className="w-3 h-3 bg-accent" />
                </div>

                {/* Spacer */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-28 lg:py-40 px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 lg:mb-28"
          >
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6 block">Our Philosophy</span>
            <h2 className="font-serif text-4xl lg:text-6xl">Guiding Principles</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden mb-8 relative bg-secondary">
                  <Image
                    src={value.image || "/placeholder.svg"}
                    alt={value.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    className="object-cover transition-all duration-1000 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmen Section */}
      <section className="py-28 lg:py-40 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20 lg:mb-28"
          >
            <span className="text-xs tracking-[0.4em] uppercase text-background/50 mb-6 block">The Artisans</span>
            <h2 className="font-serif text-4xl lg:text-6xl">Masters of Craft</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
            {craftsmen.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="text-center group"
              >
                <div className="aspect-[3/4] overflow-hidden mb-8 grayscale group-hover:grayscale-0 transition-all duration-1000 relative">
                  <Image
                    src={person.image || "/placeholder.svg"}
                    alt={person.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-2xl mb-2">{person.name}</h3>
                <p className="text-background/60 text-sm mb-2">{person.role}</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-background/40">{person.years}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-28 lg:py-40 px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-serif text-3xl lg:text-5xl leading-[1.3] mb-10 text-balance">
              "True luxury is not about ostentation. It is about the quiet confidence that comes from knowing every
              detail has been considered, every stitch placed with intention."
            </p>
            <cite className="not-italic">
              <span className="block text-xs tracking-[0.3em] uppercase text-muted-foreground">
                — Isabella Maison, Creative Director
              </span>
            </cite>
          </motion.blockquote>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 lg:py-40 bg-background">
        <motion.div 
          className="max-w-4xl mx-auto px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6 block">Explore</span>
          <h2 className="font-serif text-4xl lg:text-6xl mb-8">Discover the Collection</h2>
          <p className="text-muted-foreground text-base lg:text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience the culmination of our heritage in every piece we create.
          </p>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-4"
          >
            <span className="text-sm tracking-[0.25em] uppercase bg-foreground text-background px-10 py-5 hover:bg-foreground/90 transition-colors duration-300">
              View Collection
            </span>
            <motion.span 
              className="w-12 h-12 border border-foreground flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-colors duration-300"
              whileHover={{ x: 5 }}
            >
              <ArrowRight className="h-5 w-5" />
            </motion.span>
          </Link>
        </motion.div>
      </section>

      <PremiumFooter />
    </main>
  )
}
