import { Section } from "@/components/ui/Section"
import { Container } from "@/components/ui/Container"

export function Skills() {
    return (
        <Section id="skills" className="bg-muted/50">
            <Container>
                <h2 className="text-3xl font-bold mb-8">Skills</h2>
                <div className="flex flex-wrap gap-4">
                    <span className="px-4 py-2 rounded-full border bg-background">React</span>
                    <span className="px-4 py-2 rounded-full border bg-background">Next.js</span>
                    <span className="px-4 py-2 rounded-full border bg-background">TypeScript</span>
                    <span className="px-4 py-2 rounded-full border bg-background">Tailwind CSS</span>
                </div>
            </Container>
        </Section>
    )
}
