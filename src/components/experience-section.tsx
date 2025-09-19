"use client"

import { GraduationCap, Users, Target, BookOpen } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import { Card, CardContent, CardHeader, CardTitle } from "./UI/card"
import { Badge } from "./UI/badge"

export function ExperienceSection() {
  const experiences = [
    {
      icon: GraduationCap,
      title: "Chuyên Gia Luyện Thi IELTS",
      period: "2020 - Hiện tại",
      description:
        "Đào tạo chuyên sâu cho kỳ thi IELTS với tỷ lệ 95% học viên đạt được mục tiêu điểm số.",
      skills: [
        "IELTS Speaking",
        "Viết Học Thuật",
        "Chiến Lược Làm Bài",
        "Cải Thiện Điểm Số",
      ],
    },
    {
      icon: Users,
      title: "Huấn Luyện Viên Tiếng Anh Giao Tiếp",
      period: "2018 - Hiện tại",
      description:
        "Các buổi học cá nhân và nhóm giúp học viên tự tin hơn trong giao tiếp tiếng Anh hàng ngày.",
      skills: [
        "Phát Âm",
        "Xây Dựng Độ Trôi Chảy",
        "Ngữ Cảnh Văn Hóa",
        "Tăng Sự Tự Tin",
      ],
    },
    {
      icon: Target,
      title: "Giảng Viên Tiếng Anh Thương Mại",
      period: "2019 - Hiện tại",
      description:
        "Chương trình đào tạo cho nhân sự doanh nghiệp, giúp nâng cao kỹ năng tiếng Anh để thăng tiến sự nghiệp.",
      skills: [
        "Kỹ Năng Thuyết Trình",
        "Viết Email Chuyên Nghiệp",
        "Điều Phối Cuộc Họp",
        "Giao Tiếp Công Sở",
      ],
    },
    {
      icon: BookOpen,
      title: "Giảng Viên Tiếng Anh Tổng Quát",
      period: "2016 - Hiện tại",
      description:
        "Giảng dạy tiếng Anh toàn diện cho học viên từ trình độ cơ bản đến nâng cao.",
      skills: [
        "Ngữ Pháp",
        "Từ Vựng",
        "Đọc Hiểu",
        "Kỹ Năng Viết",
      ],
    },
  ]


  const certifications = [
    "TESOL Certificate - International TEFL Academy",
    "IELTS Teacher Training - British Council",
    "Business English Certificate - Cambridge",
    "Master's in Applied Linguistics - University of London",
  ]

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-cyan-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <AnimatedSection direction="up" delay={100}>
            <div className="text-center mb-16">
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-primary mb-6 text-balance hover:text-primary/90 transition-colors duration-300">
                Kinh nghiệm giảng dạy
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
                Kinh nghiệm giảng dạy đa dạng trong nhiều lĩnh vực tiếng Anh, mang lại kết quả rõ ràng
              </p>
            </div>
          </AnimatedSection>

          {/* Experience Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {experiences.map((exp, index) => (
              <AnimatedSection
                key={index}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={200 + index * 150}
              >
                <Card className="flex flex-col h-full hover:shadow-lg hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group">
                  <CardHeader className="flex-1">
                    <div className="flex items-start gap-4">
                      {/* Icon với nền gradient */}
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center 
                        bg-gradient-to-br from-cyan-600 to-emerald-600 
                        group-hover:from-cyan-700 group-hover:to-emerald-700 
                        transition-all duration-300"
                      >
                        <exp.icon className="h-7 w-7 text-white" />
                      </div>

                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2 text-card-foreground group-hover:text-primary transition-colors duration-300">
                          {exp.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground font-medium">
                          {exp.period}
                        </p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-col justify-between flex-1">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Skills badges */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {exp.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors duration-300 cursor-pointer"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>


          {/* Certifications */}
          <AnimatedSection direction="up" delay={800}>
            <Card className="bg-card hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-card-foreground hover:text-primary transition-colors duration-300">
                  Chứng chỉ & Bằng cấp
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted/70 hover:scale-105 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0 group-hover:scale-150 transition-transform duration-300"></div>
                      <p className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors duration-300">
                        {cert}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
