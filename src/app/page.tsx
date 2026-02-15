import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Services } from "@/components/sections/Services"
import { Impact } from "@/components/sections/Impact"
import { Portfolio } from "@/components/sections/Portfolio"
import { Resume } from "@/components/sections/Resume"
import { Testimonials } from "@/components/sections/Testimonials"
import { FAQs } from "@/components/sections/FAQs"
import { Contact } from "@/components/sections/Contact"

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Hero />
        <About />
        <Services />
        <Impact />
        <Portfolio />
        <Resume />
        <Testimonials />
        <FAQs />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
