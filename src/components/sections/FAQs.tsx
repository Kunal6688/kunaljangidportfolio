"use client"

import { motion } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"

const faqs = [
    {
        question: "What kind of websites can you build?",
        answer: "We design business websites, online stores, landing pages, portfolios, and custom solutions tailored to your needs.",
    },
    {
        question: "What platforms do you work with?",
        answer: "We commonly work with WordPress, Shopify, Wix, and custom-coded designs depending on the project requirements.",
    },
    {
        question: "How much time does it take to complete a website?",
        answer: "The timeline depends on the project size and features, but most websites are completed within 3-6 weeks.",
    },
    {
        question: "Do you provide mobile-friendly designs?",
        answer: "Yes! Every website we create is fully responsive and optimized to look great on mobile, tablet, and desktop.",
    },
]

export function FAQs() {
    return (
        <Section id="faqs" className="relative p-0 transition-colors duration-300" style={{ backgroundColor: "var(--faq-bg)" }}>
       
            <Container className="">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif tracking-wide"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        <span style={{ color: "var(--faq-title-dark)" }}>Frequently </span>
                        <span style={{ color: "var(--faq-title-blue)" }}>Asked Questions</span>
                    </motion.h2>
                </div>

                {/* FAQs List */}
                <div className="max-w-[900px] mx-auto space-y-8 md:space-y-10">
                    {faqs.map((faq, index) => {
                        const isEven = (index + 1) % 2 === 0
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center transition-all duration-300 rounded-2xl p-4 md:p-10"
                                style={{
                                    backgroundColor: isEven ? "var(--faq-badge-light-bg)" : "transparent",
                                    border: isEven ? "1px solid var(--faq-badge-light-border, transparent)" : "none",
                                    boxShadow: isEven ? "0 4px 6px -1px rgba(0, 0, 0, 0.1)" : "none"
                                }}
                            >
                                {/* Question Badge */}
                                <div className="inline-block mb-4">
                                    <span
                                        className="px-6 py-2.5 rounded-full text-sm md:text-base font-medium inline-block transition-colors duration-300"
                                        style={{
                                            backgroundColor: isEven ? "var(--faq-badge-light-bg)" : "var(--faq-badge-blue-bg)",
                                            color: isEven ? "var(--faq-badge-light-text)" : "var(--faq-badge-blue-text)",
                                            border: isEven ? "1px solid var(--faq-badge-light-border, transparent)" : "none"
                                        }}
                                    >
                                        {faq.question}
                                    </span>
                                </div>

                                {/* Answer */}
                                <p className="text-[14px] md:text-[15px] leading-relaxed max-w-[700px] mx-auto transition-colors duration-300"
                                    style={{ color: "var(--faq-answer)" }}
                                >
                                    {faq.answer}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>
            </Container>

            
        </Section>
    )
}
