"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import Image from "next/image"

import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"

const testimonials = [
    {
        name: "AARAV PATEL",
        image: "/images/avatar-1.jpg",
        quote: "Excellent customer service, and the product works perfectly, highly recommended!",
    },
    {
        name: "PRIYA SHARMA",
        image: "/images/avatar-2.jpg",
        quote: "The attention to detail in the design is outstanding. Truly exceeded my expectations.",
    },
    {
        name: "ROHAN GUPTA",
        image: "/images/avatar-3.jpg",
        quote: "Professional, creative, and timely. A fantastic experience from start to finish.",
    },
    {
        name: "ANANYA SINGH",
        image: "/images/avatar-4.jpg",
        quote: "I highly recommend their services. The final result was exactly what I envisioned.",
    },
]

export function Testimonials() {
    return (
        <Section id="testimonials" className="relative py-20 pb-32 text-white overflow-visible transition-all duration-300"
            style={{ background: "linear-gradient(to bottom, var(--test-bg-start), var(--test-bg-end))" }}
        >

            <Container>
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif tracking-wide"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        <span style={{ color: "var(--test-title-main)" }}>What Our</span> <br />
                        <span style={{ color: "var(--test-title-accent)" }}>Client&apos;s Say</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="max-w-[650px] mx-auto text-[15px] leading-relaxed mt-6"
                        style={{ color: "var(--test-subtitle)" }}
                    >
                        Discover how our products are making a difference in the lives of people like you. Real feedback that drives our passion to improve
                    </motion.p>
                </div>

                {/* Testimonials Grid / Carousel */}
                <div className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-20 pb-8 md:pb-0 scrollbar-hide">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="min-w-[85vw] md:min-w-0 snap-center"
                        >
                            <div className="h-full rounded-2xl p-6 pt-16 pb-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300"
                                style={{ backgroundColor: "var(--test-card)", border: "1px solid var(--test-card-border, transparent)" }}
                            >


                                {/* Quote Icon */}
                                <div className="flex justify-center mb-4">
                                    <div className="w-9 h-9 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#90CAF9] dark:bg-slate-700 dark:text-blue-400">
                                        <Quote className="w-4 h-4 fill-current" />
                                    </div>
                                </div>

                                {/* Quote Text */}
                                <p className="text-[13px] leading-relaxed mb-4" style={{ color: "var(--test-quote)" }}>
                                    &quot;{item.quote}&quot;
                                </p>

                                {/* Stars */}
                                <div className="flex justify-center gap-1 mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5" style={{ fill: "var(--test-stars)", color: "var(--test-stars)" }} />
                                    ))}
                                </div>

                                {/* Name */}
                                <h4 className="font-bold text-sm tracking-wider uppercase" style={{ color: "var(--test-name)" }}>
                                    {item.name}
                                </h4>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </Container>
        </Section>
    )
}
