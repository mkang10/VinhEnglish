import { HeroSection } from "../components/hero-section"
import { AboutSection } from "../components/about-section"
import { ExperienceSection } from "../components/experience-section"
import { CoursePackagesSection } from "../components/course-packages-section"
import { ContactSection } from "../components/contact-section"
import { Footer } from "../components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <CoursePackagesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
