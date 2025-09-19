"use client"

import { BookOpen, Users, Award, Globe } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import { Card, CardContent } from "./UI/card"
import Image from "next/image"

export function AboutSection() {
  const highlights = [
    {
      icon: BookOpen,
      title: "8+ Năm Kinh Nghiệm",
      description: "Giảng dạy tiếng Anh cho học sinh ở mọi trình độ và xuất thân",
    },
    {
      icon: Users,
      title: "500+ Học Sinh",
      description: "Đã hướng dẫn thành công học sinh đạt được mục tiêu ngôn ngữ",
    },
    {
      icon: Award,
      title: "Chứng Chỉ TESOL",
      description: "Bằng cấp giảng dạy được công nhận quốc tế",
    },
    {
      icon: Globe,
      title: "Tầm Nhìn Toàn Cầu",
      description: "Kinh nghiệm giảng dạy học sinh từ nhiều nền văn hóa khác nhau",
    },
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-black">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <AnimatedSection direction="up" delay={100}>
            <div className="text-center mb-16">
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-primary mb-6 text-balance hover:text-primary/90 transition-colors duration-300">
                Về Tôi
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
                Đam mê giúp học sinh khai phá tiềm năng thông qua kỹ năng giao tiếp tiếng Anh hiệu quả.
              </p>
            </div>
          </AnimatedSection>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <AnimatedSection direction="left" delay={200}>
              <div>
                <p className="text-lg leading-relaxed mb-6 text-pretty">
                  Với hơn 8 năm kinh nghiệm giảng dạy, tôi chuyên tạo ra những trải nghiệm học tập cá nhân hóa giúp
                  tiếng Anh trở nên dễ tiếp cận và thú vị cho mọi người. Phương pháp của tôi kết hợp các phương pháp sư
                  phạm đã được chứng minh với công nghệ hiện đại để đảm bảo kết quả học tập hiệu quả.
                </p>
                <p className="text-lg leading-relaxed text-pretty">
                  Tôi tin rằng mỗi học sinh đều có những điểm mạnh và phong cách học tập riêng biệt. Sứ mệnh của tôi là
                  xác định những điểm mạnh này và phát triển chúng để tạo ra những người nói tiếng Anh tự tin, thành
                  thạo, có thể thành công trong cuộc sống cá nhân và nghề nghiệp.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={400}>
              <div>
                <Image
                  src="https://res.cloudinary.com/dvbbfcxdz/image/upload/v1751862255/IMG_2436_xwbt7o.jpg"
                  alt="Môi trường giảng dạy"
                  width={1200}   // đặt width phù hợp, ví dụ 1200px
                  height={800}   // đặt height phù hợp, ví dụ 800px
                  className="rounded-lg shadow-lg w-full h-auto hover:shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer"
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <AnimatedSection key={index} direction="up" delay={600 + index * 100}>
                <Card className="h-full flex flex-col text-center hover:shadow-lg hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group">
                  <CardContent className="flex flex-col items-center justify-start p-6 h-full">

                    {/* Icon */}
                    <div className="mb-4 h-20 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center 
                            bg-gradient-to-br from-cyan-600 to-emerald-600 
                            group-hover:from-cyan-700 group-hover:to-emerald-700 
                            transition-all duration-300">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                    </div>

                    {/* Title (cố định chiều cao) */}
                    <h3
                      className="font-semibold text-lg mb-2 text-card-foreground group-hover:text-primary transition-colors duration-300 
             min-h-[56px] flex items-center justify-center text-center"
                    >
                      {item.title}
                    </h3>


                    {/* Description (tự co giãn) */}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>


        </div>
      </div>
    </section>
  )
}
