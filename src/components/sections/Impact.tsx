"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"

export function Impact() {
    return (
        <Section id="impact" className="relative py-20 md:py-32 bg-[hsl(var(--primary))/10]">
            <Container className="max-w-[900px]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center space-y-8 md:space-y-10"
                >
                    {/* Top Icon */}
                    <div className="w-16 h-16 rounded-full bg-linear-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
                        <Quote className="w-7 h-7 text-white ml-0.5" />
                    </div>

                    {/* Quote Text */}
                    <div className="space-y-6 text-lg md:text-2xl font-medium leading-relaxed text-[hsl(var(--foreground))]">
                        <p>
                            Great design begins with understanding the heart of a brand. I believe in creating visuals that go beyond aesthetics, carrying meaning and purpose.
                        </p>
                        <p>
                            Each element I design is carefully shaped to connect with your audience. My process transforms complex ideas into simple, beautiful solutions. The goal is always to create an experience that leaves a lasting impact.
                        </p>
                    </div>

                    {/* Separator */}
                    <div className="w-16 h-1.5 rounded-full bg-[hsl(var(--primary))]" />

                    {/* Signature */}
                    <div className="pt-2">
                        <span className="font-serif italic text-4xl md:text-5xl text-[hsl(var(--foreground))] opacity-80">
                            Kunal Jangid
                        </span>
                    </div>

                </motion.div>
            </Container>
        </Section>
    )
}
