"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react"
import Image from "next/image"

import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"

export function Contact() {
    return (
        <Section id="contact" className="relative py-20 px-6 md:px-10 transition-all duration-300 text-white"
            style={{ background: "linear-gradient(to right, var(--contact-gradient-start), var(--contact-gradient-end))" }}
        >

            <Container>
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold font-serif tracking-wide"
                        style={{ fontFamily: '"Playfair Display", serif', color: "var(--contact-title)" }}
                    >
                        Let&apos;s Work <br className="md:hidden" />
                        <span style={{ color: "var(--contact-accent)" }}>Together</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-12 items-center">

                    {/* Column 1: Illustration (30%) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-3 flex justify-center lg:justify-start md:hidden lg:block h-full"
                    >
                        <div className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden">
                            <Image
                                src="/images/contact.jpg"
                                alt="Contact Us"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </motion.div>

                    {/* Column 2: Contact Info (35%) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-4"
                    >
                        <div className="backdrop-blur-md rounded-2xl p-8 space-y-8 transition-colors duration-300"
                            style={{
                                backgroundColor: "var(--contact-card-bg)",
                                borderColor: "var(--contact-card-border)",
                                borderWidth: "1px",
                                borderStyle: "solid"
                            }}
                        >
                            {/* Phone */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--contact-icon-bg)", boxShadow: "var(--contact-icon-glow, none)" }}>
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <span className="text-sm font-medium mb-1 block" style={{ color: "var(--contact-label)" }}>Phone:</span>
                                    <p className="text-[15px]" style={{ color: "var(--contact-text)" }}>+91 9351580000</p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--contact-icon-bg)", boxShadow: "var(--contact-icon-glow, none)" }}>
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <span className="text-sm font-medium mb-1 block" style={{ color: "var(--contact-label)" }}>Email:</span>
                                    <p className="text-[15px]" style={{ color: "var(--contact-text)" }}>kunaljangid1245@gmail.com</p>

                                </div>
                            </div>

                            {/* Address */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--contact-icon-bg)", boxShadow: "var(--contact-icon-glow, none)" }}>
                                    <MapPin className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <span className="text-sm font-medium mb-1 block" style={{ color: "var(--contact-label)" }}>Address:</span>
                                    <p className="text-[15px]" style={{ color: "var(--contact-text)" }}>Alwar, Rajasthan</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Column 3: Bio & Social (35%) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-3 text-left space-y-8"
                    >
                        <div>
                            <p className="text-[15px] leading-relaxed" style={{ color: "var(--contact-text)" }}>
                                I&apos;m Kunal, a passionate full-stack developer with 2+ years of experience crafting digital experiences. I specialize in building scalable web applications that combine beautiful design with robust functionality. Let&apos;s collaborate to turn your vision into reality.
                            </p>
                        </div>

                        <div className="w-16 h-0.5" style={{ backgroundColor: "rgba(255,255,255,0.3)" }} />

                        <div>
                            <h3 className="font-bold text-2xl mb-6" style={{ color: "var(--contact-accent)" }}>Connect With Me</h3>

                            <div className="flex flex-wrap gap-4">
                                <a href="#" className="flex items-center gap-2 transition-colors text-xs px-3 py-1.5 rounded-full" style={{ color: "var(--contact-social-icon)", backgroundColor: "var(--contact-icon-bg)" }}>
                                    <Linkedin className="w-3.5 h-3.5" />
                                    @kunal_linked
                                </a>
                                <a href="#" className="flex items-center gap-2 transition-colors text-xs px-3 py-1.5 rounded-full" style={{ color: "var(--contact-social-icon)", backgroundColor: "var(--contact-icon-bg)" }}>
                                    <Facebook className="w-3.5 h-3.5" />
                                    @kunal_dev
                                </a>
                                <a href="#" className="flex items-center gap-2 transition-colors text-xs px-3 py-1.5 rounded-full" style={{ color: "var(--contact-social-icon)", backgroundColor: "var(--contact-icon-bg)" }}>
                                    <Twitter className="w-3.5 h-3.5" />
                                    @kunal_code
                                </a>
                                <a href="#" className="flex items-center gap-2 transition-colors text-xs px-3 py-1.5 rounded-full" style={{ color: "var(--contact-social-icon)", backgroundColor: "var(--contact-icon-bg)" }}>
                                    <Instagram className="w-3.5 h-3.5" />
                                    @kunal_ui
                                </a>
                            </div>
                        </div>

                        <div className="pt-8">
                            <span className="text-2xl font-bold tracking-tight" style={{ color: "var(--contact-text)" }}>
                                Kunal<span style={{ color: "var(--contact-accent)" }}>Dev</span>
                            </span>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </Section>
    )
}
