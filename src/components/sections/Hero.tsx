"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Download, Facebook, Twitter, Instagram } from "lucide-react"

import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"

export function Hero() {
    return (
        <Section id="hero" className="min-h-[85vh] flex items-center pt-20 md:pt-32 pb-16 relative overflow-hidden bg-[hsl(var(--background))]">

            <Container className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Left Column: Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col gap-4 md:gap-6 items-start text-left order-2 lg:order-1"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2"
                    >
                        <h3 className="text-xl md:text-3xl font-bold text-[hsl(var(--primary))]">
                            I am Kunal
                        </h3>
                    </motion.div>

                    <div className="space-y-2 md:space-y-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-7xl font-extrabold tracking-tight text-[hsl(var(--foreground))] leading-[1.1]"
                        >
                            Web Developer + <br />
                            UX Designer
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-base md:text-lg text-muted-foreground max-w-[500px] leading-relaxed"
                        >
                            India-based UI/UX Designer, blending web development with design to create impactful user experiences. My goal is to make complex ideas simple, beautiful, and easy to use.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap items-center gap-4 md:gap-6 pt-2"
                    >
                        <Button
                            size="lg"
                            className="rounded-full h-10 md:h-12 px-6 md:px-8 text-sm md:text-base bg-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))/90] text-sky shadow-lg shadow-[hsl(var(--primary))/20] hover:-translate-y-1 transition-all duration-300"
                        >
                            Work With Me!
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>

                        <div className="flex items-center gap-4">
                            {[Facebook, Twitter, Instagram].map((Icon, i) => (
                                <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[hsl(var(--primary))/10] flex items-center justify-center text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-white transition-colors cursor-pointer">
                                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Right Column: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="relative flex items-center justify-center lg:justify-end order-1 lg:order-2 mb-8 lg:mb-0"
                >
                    <div className="relative w-[280px] h-[280px] md:w-[450px] md:h-[450px] flex items-center justify-center">
                        {/* Background Shape 1 (Darker Blue) */}
                        <div className="absolute top-0 right-4 md:right-10 w-[260px] h-[260px] md:w-[400px] md:h-[400px] bg-[#4A90E2] rounded-full -z-20 mix-blend-multiply opacity-20 animate-blob" />

                        {/* Background Shape 2 (Lighter Cyan) */}
                        <div className="absolute bottom-0 left-4 md:left-10 w-[260px] h-[260px] md:w-[400px] md:h-[400px] bg-[#B3E5FC] rounded-full -z-20 mix-blend-multiply opacity-40 animate-blob animation-delay-2000" />

                        {/* Main Circular Image Container */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="relative w-[260px] h-[260px] md:w-[400px] md:h-[400px] rounded-full border-4 md:border-8 border-white shadow-2xl overflow-hidden bg-[hsl(var(--secondary))]/20"
                        >
                            <Image
                                src="/images/kunal.png"
                                alt="Kunal Jangid"
                                fill
                                className="object-cover object-top"
                                priority
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </Container>
        </Section>
    )
}
