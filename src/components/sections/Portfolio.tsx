"use client"

import { motion } from "framer-motion"
import { MousePointer2, ExternalLink } from "lucide-react"
import Image from "next/image"
import React from "react"

import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"
import { Card } from "@/components/ui/Card"
// Badge import removed

const projects = [
    {
        title: "Bloom Scents",
        desc: "Discover the essence of elegance with fragrances crafted to inspire confidence and charm.",
        client: "Michael Jonas",
        date: "01 Jan 2024",
        location: "Berlin",
        budget: "$3700",
        image: "/images/project-1.jpg", // Placeholder
        color: "bg-[#1E40AF]", // Fallback or specific Blue
    },
    {
        title: "PixelForge Media",
        desc: "Discover the essence of elegance with fragrances crafted to inspire confidence and charm.",
        client: "Michael Jonas",
        date: "05 Jun 2024",
        location: "Berlin",
        budget: "$3700",
        image: "/images/project-2.jpg",
        color: "bg-[#3B82F6]",
    },
    {
        title: "StepEase Footwear",
        desc: "Discover the essence of elegance with fragrances crafted to inspire confidence and charm.",
        client: "Michael Jonas",
        date: "01 Jan 2024",
        location: "Berlin",
        budget: "$3700",
        image: "/images/project-3.jpg",
        color: "bg-[#2563EB]",
    },
]

export function Portfolio() {
    const scrollRef = React.useRef<HTMLDivElement>(null)
    const [isPaused, setIsPaused] = React.useState(false)

    React.useEffect(() => {
        const scrollContainer = scrollRef.current
        if (!scrollContainer || window.innerWidth >= 768) return // Don't auto-scroll on desktop

        const scroll = () => {
            if (isPaused || !scrollContainer) return

            const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth
            const nextScroll = scrollContainer.scrollLeft + scrollContainer.clientWidth

            if (scrollContainer.scrollLeft >= maxScroll - 10) {
                // Reset to start if at end
                scrollContainer.scrollTo({ left: 0, behavior: 'smooth' })
            } else {
                // Scroll to next
                scrollContainer.scrollTo({ left: nextScroll, behavior: 'smooth' })
            }
        }

        const intervalId = setInterval(scroll, 3000)
        return () => clearInterval(intervalId)
    }, [isPaused])

    return (
        <Section id="projects" className="relative py-24 md:py-32 bg-[hsl(var(--primary))] text-white">
            <Container>
                {/* Section Heading */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold tracking-tight inline-block"
                    >
                        Projects
                    </motion.h2>
                </div>

                {/* Projects Grid / Carousel */}
                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-8 md:pb-0 scrollbar-hide"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onTouchStart={() => setIsPaused(true)}
                    onTouchEnd={() => setIsPaused(false)}
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="min-w-[85vw] md:min-w-0 snap-center"
                        >
                            <Card className="h-full overflow-hidden border-none rounded-4xl bg-white shadow-xl flex flex-col group">
                                {/* Image Area */}
                                <div className="relative h-[250px] bg-gray-100 flex items-center justify-center overflow-hidden">
                                    {/* Placeholder for actual image */}
                                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                                    <span className="relative z-10 text-gray-400 font-medium">Project Image</span>
                                </div>

                                {/* Content Area - Blue */}
                                <div className="flex-1 bg-[hsl(var(--primary))] p-6 relative">
                                    {/* Cursor Icon */}
                                    <div className="absolute top-6 right-6">
                                        <MousePointer2 className="w-6 h-6 text-sky-200 fill-current opacity-80 rotate-[-15deg]" />
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                            <p className="text-blue-100 text-sm leading-relaxed">
                                                {project.desc}
                                            </p>
                                        </div>

                                        {/* Details Grid */}
                                        <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-4 border-t border-white/10">
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold mb-0.5">Client</p>
                                                <p className="text-sm font-medium text-white">{project.client}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold mb-0.5">Date</p>
                                                <p className="text-sm font-medium text-white">{project.date}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold mb-0.5">Location</p>
                                                <p className="text-sm font-medium text-white">{project.location}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-blue-200 font-semibold mb-0.5">Budget</p>
                                                <p className="text-sm font-medium text-white">{project.budget}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    )
}
