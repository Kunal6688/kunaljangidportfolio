"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Calendar } from "lucide-react"
import Image from "next/image"

import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"

export function About() {
    return (
        <Section id="about" className="relative py-24 md:py-32 overflow-hidden bg-[hsl(var(--primary))] text-white">

            <Container>
                {/* Section Heading */}
                <div className="text-center mb-16 md:mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold tracking-tight inline-block relative"
                    >
                        About <span className="text-sky-300">Me</span>
                    </motion.h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Column: Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative flex justify-center items-center"
                    >
                        <div className="relative w-[280px] md:w-[320px] aspect-square">
                            {/* Animated Background Glow */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="absolute -inset-4 bg-gradient-to-tr from-[hsl(var(--secondary))] to-sky-300 rounded-full blur-2xl opacity-40"
                            />

                            {/* Floating Container */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{
                                    duration: 6,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="relative w-full h-full"
                            >
                                {/* Main Image */}
                                <div className="relative w-full h-full rounded-full overflow-hidden border-[6px] border-white/20 shadow-2xl bg-white/5 backdrop-blur-sm z-10">
                                    <Image
                                        src="/images/kunal.png"
                                        alt="Profile"
                                        fill
                                        className="object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                {/* Floating Decorative Element (Orb) */}
                                <motion.div
                                    animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                                    className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 backdrop-blur-md rounded-full border border-white/30 z-20 flex items-center justify-center shadow-lg"
                                >
                                    <div className="w-8 h-8 rounded-full bg-[hsl(var(--secondary))] opacity-80" />
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <h3 className="text-3xl font-bold">Who Am I?</h3>
                            <p className="text-blue-50/90 text-lg leading-relaxed">
                                I am a Creative Designer and UI/UX Specialist based in India, focusing on both digital platforms and print solutions. I find great fulfillment in turning complex problems into designs that are not only visually attractive but also intuitive to use.
                            </p>
                            <p className="text-blue-50/90 text-lg leading-relaxed">
                                My core goal is to deliver your message and brand identity in the most engaging way possible. Throughout my career, I&apos;ve had the opportunity to collaborate with well-known brands, producing web experiences that strengthen their connection with audiences on a meaningful level.
                            </p>
                        </div>

                        <div className="space-y-6 pt-4">
                            <h3 className="text-2xl font-bold">Personal Info</h3>

                            <div className="grid sm:grid-cols-2 gap-6">
                                {[
                                    { icon: Phone, label: "Phone", value: "+91 9351580000" },
                                    { icon: Mail, label: "Email", value: "kunaljangid1245@gmail.com" },
                                    { icon: MapPin, label: "Location", value: "Rajasthan,India" },
                                    { icon: Calendar, label: "Birthday", value: "02 Nov,2004" },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4">
                                        <div className="w-12 h-12 flex items-center justify-center bg-white rounded-2xl shadow-sm shrink-0">
                                            <item.icon className="w-6 h-6 text-[hsl(var(--primary))]" />
                                        </div>
                                        <div>
                                            <p className="text-blue-100 text-sm">{item.label}</p>
                                            <p className="font-semibold text-white">{item.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </Section>
    )
}
