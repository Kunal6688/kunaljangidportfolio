"use client"

import Link from "next/link"
import React from "react"
import { usePathname } from "next/navigation"
import { Layers } from "lucide-react"

import { useScroll } from "@/hooks/useScroll"
import { cn } from "@/lib/utils"
import { Container } from "@/components/ui/Container"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { Button } from "@/components/ui/Button"
import Magnetic from "@/components/ui/Magnetic"
import MobileMenu from "@/components/layout/MobileMenu"

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" }, // Changed from Portfolio
    { name: "Skills", href: "#resume" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
]

export default function Navbar() {
    const scrolled = useScroll(40)
    const pathname = usePathname()

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 h-[80px] flex items-center",
                scrolled
                    ? "bg-background/80 backdrop-blur-md shadow-sm"
                    : "bg-transparent"
            )}
        >
            <Container className="flex items-center justify-between h-full">
                {/* Logo - FolioFlow Style */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-[hsl(var(--primary))] text-primary-foreground p-1.5 rounded-lg group-hover:scale-105 transition-transform duration-300">
                        <Layers className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                        Kunal's<span className="text-[hsl(var(--primary))]"> Portfolio</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Magnetic key={link.name}>
                            <Link
                                href={link.href}
                                className={cn(
                                    "text-base font-medium text-muted-foreground transition-colors hover:text-foreground relative block px-2 py-1",
                                    pathname === link.href && "text-foreground"
                                )}
                            >
                                {link.name}
                            </Link>
                        </Magnetic>
                    ))}
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4">

                    <div className="hidden md:block">
                        <Button
                            variant="outline"
                            className="rounded-full border-[hsl(var(--primary))] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-white px-6 font-semibold transition-all duration-300"
                        >
                            Hire Me!
                        </Button>
                    </div>

                    <ThemeToggle />

                    <MobileMenu />
                </div>
            </Container>
        </header>
    )
}
