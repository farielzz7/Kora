import { HeroSection } from "@/components/home/hero-section"
import { PainsSection } from "@/components/home/pains-section"
import { ServicesSection } from "@/components/home/services-section"
import { PlansSection } from "@/components/home/plans-section"
import { ProcessSection } from "@/components/home/process-section"
import { ProjectsSection } from "@/components/home/projects-section"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div className="pt-16">
      <HeroSection />
      <PainsSection />
      <ServicesSection />
      <PlansSection />
      <ProcessSection />
      <ProjectsSection />
      <CtaSection />
    </div>
  )
}
