"use client"

import { Button } from "./UI/button"
import { ArrowDown, Mail } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import Image from "next/image"

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-black">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <AnimatedSection direction="fade" delay={200}>
            <div className="mb-8">
              <Image
                src="https://res.cloudinary.com/dvbbfcxdz/image/upload/v1751862255/IMG_2436_xwbt7o.jpg"
                alt="Vinh English - Giáo Viên Tiếng Anh"
                width={192} // tương đương w-48
                height={192} // tương đương h-48
                className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-primary/20 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer"
              />
            </div>
          </AnimatedSection>

          {/* Main Heading */}
          <AnimatedSection direction="up" delay={400}>
            <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl font-bold text-primary mb-6 text-balance hover:text-primary/90 transition-colors duration-300">
              Vinh English
            </h1>
          </AnimatedSection>

          {/* Subtitle */}
          <AnimatedSection direction="up" delay={600}>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 text-balance">
              Giáo Viên Tiếng Anh Chuyên Nghiệp
            </p>
          </AnimatedSection>

          {/* Description */}
          <AnimatedSection direction="up" delay={800}>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
              Giúp học sinh đạt được sự thành thạo và tự tin trong tiếng Anh thông qua các phương pháp giảng
              dạy cá nhân hóa và kết quả đã được chứng minh.
            </p>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection direction="up" delay={1000}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 hover:scale-105 hover:shadow-lg transition-all duration-300"
                onClick={scrollToContact}
              >
                <Mail className="mr-2 h-5 w-5" />
                Liên Hệ Với Tôi
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 bg-transparent hover:bg-primary/5 hover:scale-105 hover:shadow-lg transition-all duration-300"
                onClick={scrollToExperience}
              >
                Xem Kinh Nghiệm
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:scale-110 transition-transform duration-300 cursor-pointer"
        onClick={() => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }}
      >
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>


    </section>
  )
}
