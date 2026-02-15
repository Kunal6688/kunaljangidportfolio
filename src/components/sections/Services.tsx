"use client"

import { motion } from "framer-motion"
import { Target, ShoppingCart, Palette, Globe, BarChart, Video } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"
import { Card } from "@/components/ui/Card"

const services = [
    {
        icon: <Target className="w-8 h-8 text-[hsl(var(--primary))]" />,
        title: "Brand Strategy",
        desc: "Crafting a unique identity and positioning that sets your business apart in a crowded market.",
    },
    {
        icon: <ShoppingCart className="w-8 h-8 text-[hsl(var(--primary))]" />,
        title: "E-commerce Solutions",
        desc: "Custom online store development with smooth checkout, secure payments, and user-friendly shopping.",
    },
    {
        icon: <Palette className="w-8 h-8 text-[hsl(var(--primary))]" />,
        title: "Graphic Design",
        desc: "Creative, eye-catching designs that help your brand communicate clearly and attractively.",
    },
    {
        icon: <Globe className="w-8 h-8 text-[hsl(var(--primary))]" />,
        title: "Web Development",
        desc: "Modern, responsive, and fast-loading websites tailored to your business needs.",
    },
    {
        icon: <BarChart className="w-8 h-8 text-[hsl(var(--primary))]" />,
        title: "SEO & Digital Marketing",
        desc: "Driving organic traffic and sales through powerful search optimization and online campaigns.",
    },
    {
        icon: <Video className="w-8 h-8 text-[hsl(var(--primary))]" />,
        title: "Video Editing & Motion Graphics",
        desc: "Engaging videos and animations that tell your story and connect with your audience.",
    },
]

export function Services() {
    return (
        <Section id="services" className="relative py-24 md:py-32 bg-[hsl(var(--background))]">
            <Container className="max-w-[1200px]">
                {/* Section Heading */}
                <div className="flex flex-col items-center text-center space-y-4 mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold tracking-tight text-[hsl(var(--primary))]"
                    >
                        What I Offer!
                    </motion.h2>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <Card className="h-full p-8 rounded-[2rem] border-none bg-[hsl(var(--primary))/10] hover:bg-[hsl(var(--primary))/15] transition-colors duration-300 shadow-sm hover:shadow-md">
                                <div className="flex flex-col items-start gap-4">
                                    <div className="p-0">
                                        {service.icon}
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-xl font-bold text-[hsl(var(--foreground))]">
                                            {service.title}
                                        </h3>
                                        <p className="text-base text-muted-foreground leading-relaxed">
                                            {service.desc}
                                        </p>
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
