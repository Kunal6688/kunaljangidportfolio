"use client"

import { motion } from "framer-motion"
import { GraduationCap, Briefcase } from "lucide-react"
import NextImage from "next/image"

import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"

// --- Data ---
const education = [
    { year: "2022 - 2026", title: "B.Tech in AI & Data Science", subtitle: "College of Technology and Engineering, Udaipur" },
]

const experience = [
    { year: "Aug 2025 - Present", title: "Full Stack Developer", subtitle: "AIMPLE AI" },
    { year: "Jul 2025 - Sep 2025", title: "Web Developer", subtitle: "Freelancing" },
]

const workingSkills = [
    { label: "React & Next.js", percent: 95 },
    { label: "UI/UX Design", percent: 90 },
    { label: "TypeScript", percent: 88 },
    { label: "FastAPI", percent: 90 },
    { label: "Node.js / Express.js", percent: 85 },
    { label: "Shopify", percent: 85 },
]

const knowledges = [
    "User Experience (UX)", "Client Relations", "Business Growth Strategy",
    "Analytics & Insights", "Conversion Optimization", "Social Media Marketing",
    "SEO / SEM", "Trend Forecasting", "Branding Identity",
    "Customer Journey Mapping", "Agile Methodology", "Project Management"
]

const platforms = [
    { name: "GitHub", percent: "95%", color: "#181717", icon: "/images/platforms/github.svg" },
    { name: "ChatGPT (AI)", percent: "92%", color: "#10A37F", icon: "/images/platforms/chatgpt.svg" },
    { name: "Cursor", percent: "98%", color: "#000000", icon: "/images/platforms/cursor.svg" },
    { name: "Vercel", percent: "90%", color: "#000000", icon: "/images/platforms/vercel.svg" },
    { name: "Shopify", percent: "85%", color: "#96BF48", icon: "/images/platforms/shopify.svg" },
]

export function Resume() {
    return (
        <Section id="resume" className="py-20 relative overflow-hidden transition-colors duration-300" style={{ backgroundColor: "var(--resume-bg)" }}>

            {/* Top Bar Accent */}
            <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: "var(--resume-border)" }} />

            <Container>
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold font-serif tracking-wide"
                        style={{ fontFamily: '"Playfair Display", serif', color: "var(--resume-text-secondary)" }}
                    >
                        Resume
                    </motion.h2>
                </div>

                {/* Info Cards - Education & Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
                    {/* Education */}
                    <Column title="My Education" icon={GraduationCap} data={education} delay={0} />
                    {/* Experience */}
                    <Column title="My Experience" icon={Briefcase} data={experience} delay={0.1} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-20">
                    {/* Working Skills - Progress Bars */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-bold uppercase tracking-wider relative inline-block" style={{ color: "var(--resume-text-primary)" }}>
                            Working Skills
                            <span className="absolute -bottom-2 left-0 w-12 h-1" style={{ backgroundColor: "var(--resume-text-secondary)" }} />
                        </h3>
                        <div className="space-y-6">
                            {workingSkills.map((skill, i) => (
                                <div key={i}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-medium" style={{ color: "var(--resume-text-primary)" }}>{skill.label}</span>
                                        <span className="font-bold" style={{ color: "var(--resume-text-secondary)" }}>{skill.percent}%</span>
                                    </div>
                                    <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--resume-progress-bg)" }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.percent}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: 0.2 }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: "var(--resume-progress-fill)" }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Knowledge - Tags */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-bold uppercase tracking-wider relative inline-block" style={{ color: "var(--resume-text-primary)" }}>
                            Knowledges
                            <span className="absolute -bottom-2 left-0 w-12 h-1" style={{ backgroundColor: "var(--resume-text-secondary)" }} />
                        </h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-3">
                            {knowledges.map((item, i) => (
                                <span key={i} className="px-4 py-2 rounded-lg text-sm font-medium border"
                                    style={{
                                        color: "var(--resume-text-primary)",
                                        backgroundColor: "var(--resume-card)",
                                        borderColor: "var(--resume-border)"
                                    }}>
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Platform Icons Row */}
                <div className="border-t pt-16" style={{ borderColor: "var(--resume-border)" }}>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
                        {platforms.map((platform, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center gap-3 text-center group"
                            >
                                <div
                                    className="w-16 h-16 rounded-full flex items-center justify-center shadow-sm transition-transform group-hover:scale-110 relative overflow-hidden p-3"
                                    style={{ backgroundColor: platform.color }}
                                >
                                    <div className="relative w-full h-full">
                                        <NextImage
                                            src={platform.icon}
                                            alt={platform.name}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xl font-bold" style={{ color: "var(--resume-text-secondary)" }}>{platform.percent}</div>
                                    <div className="text-sm font-medium" style={{ color: "var(--resume-text-primary)" }}>{platform.name}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </Container>
        </Section>
    )
}

function Column({ title, icon: Icon, data, delay }: { title: string, icon: any, data: any[], delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="space-y-6"
        >
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--resume-card)", color: "var(--resume-text-secondary)" }}>
                    <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold" style={{ color: "var(--resume-text-primary)" }}>{title}</h3>
            </div>

            <div className="space-y-4">
                {data.map((item, i) => (
                    <div key={i} className="p-5 rounded-2xl border transition-colors"
                        style={{
                            backgroundColor: "var(--resume-card)",
                            borderColor: "var(--resume-border)"
                        }}
                    >
                        <span className="text-xs font-medium block mb-1" style={{ color: "var(--resume-text-muted)" }}>{item.year}</span>
                        <h4 className="font-bold text-sm tracking-wide uppercase mb-1" style={{ color: "var(--resume-text-secondary)" }}>{item.title}</h4>
                        <p className="text-xs" style={{ color: "var(--resume-text-muted)" }}>{item.subtitle}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}
