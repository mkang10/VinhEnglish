"use client"

import { useState } from "react"
import { AnimatedSection } from "./animated-section"
import { Button } from "./UI/button"
import { Badge } from "./UI/badge"
import { CheckCircle, Clock, Users, BookOpen, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./UI/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./UI/dialog"

const coursePackages = [
  {
    id: 1,
    title: "Gói Cơ Bản - Foundation",
    description: "Phù hợp cho người mới bắt đầu học tiếng Anh",
    price: "2,500,000",
    duration: "3 tháng",
    students: "1-5 học viên",
    rating: 4.8,
    features: [
      "24 buổi học (2 buổi/tuần)",
      "Tài liệu học tập miễn phí",
      "Kiểm tra định kỳ hàng tuần",
      "Hỗ trợ qua email",
      "Chứng chỉ hoàn thành",
    ],
    lessons: [
      { title: "Bài 1: Giới thiệu bản thân", duration: "60 phút", completed: false },
      { title: "Bài 2: Gia đình và bạn bè", duration: "60 phút", completed: false },
      { title: "Bài 3: Hoạt động hàng ngày", duration: "60 phút", completed: false },
      { title: "Bài 4: Thời gian và lịch trình", duration: "60 phút", completed: false },
    ],
  },
  {
    id: 2,
    title: "Gói Nâng Cao - Advanced",
    description: "Dành cho học viên có nền tảng tiếng Anh",
    price: "4,200,000",
    duration: "4 tháng",
    students: "1-3 học viên",
    rating: 4.9,
    features: [
      "32 buổi học (2 buổi/tuần)",
      "Tài liệu chuyên sâu",
      "Luyện thi IELTS/TOEIC",
      "Hỗ trợ 24/7",
      "Mock test hàng tuần",
      "Chứng chỉ quốc tế",
    ],
    lessons: [
      { title: "Bài 1: Business English", duration: "90 phút", completed: false },
      { title: "Bài 2: Academic Writing", duration: "90 phút", completed: false },
      { title: "Bài 3: Presentation Skills", duration: "90 phút", completed: false },
      { title: "Bài 4: IELTS Speaking", duration: "90 phút", completed: false },
    ],
  },
  {
    id: 3,
    title: "Gói VIP - Premium",
    description: "Học 1-1 với giáo viên, tùy chỉnh hoàn toàn",
    price: "6,800,000",
    duration: "6 tháng",
    students: "1 học viên",
    rating: 5.0,
    features: [
      "48 buổi học 1-1",
      "Lộ trình cá nhân hóa",
      "Tài liệu độc quyền",
      "Hỗ trợ 24/7",
      "Coaching chuyên sâu",
      "Đảm bảo đầu ra",
      "Chứng chỉ quốc tế",
    ],
    lessons: [
      { title: "Bài 1: Đánh giá trình độ", duration: "120 phút", completed: false },
      { title: "Bài 2: Xây dựng lộ trình", duration: "120 phút", completed: false },
      { title: "Bài 3: Intensive Speaking", duration: "120 phút", completed: false },
      { title: "Bài 4: Advanced Grammar", duration: "120 phút", completed: false },
    ],
  },
]

export function CoursePackagesSection() {
  const [selectedPackage, setSelectedPackage] = useState<(typeof coursePackages)[0] | null>(null)
  const [completedLessons, setCompletedLessons] = useState<{ [key: string]: boolean }>({})

  const toggleLessonCompletion = (packageId: number, lessonIndex: number) => {
    const key = `${packageId}-${lessonIndex}`
    setCompletedLessons((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-cyan-50">
      <div className="container mx-auto px-4">
        <AnimatedSection direction="up" delay={0.2}>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Các Gói Khóa Học</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chọn gói học phù hợp với trình độ và mục tiêu của bạn. Mỗi gói đều được thiết kế để mang lại hiệu quả học
              tập tối ưu.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursePackages.map((pkg, index) => (
            <AnimatedSection
              key={pkg.id}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={0.3 + index * 0.1}
            >
              <Card className="h-full flex flex-col hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg group">
                {/* Header */}
                <CardHeader className="text-center pb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(pkg.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                            }`}
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">({pkg.rating})</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-cyan-800 group-hover:text-cyan-600 transition-colors">
                    {pkg.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 mt-2">
                    {pkg.description}
                  </CardDescription>
                  <div className="text-3xl font-bold text-emerald-600 mt-4">
                    {pkg.price.toLocaleString()}đ
                  </div>
                </CardHeader>

                {/* Content - fill space */}
                <CardContent className="flex flex-col justify-between flex-1 space-y-4">
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {pkg.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {pkg.students}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Button luôn ở cuối */}
                  <Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                          onClick={() => setSelectedPackage(pkg)}
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          Xem Chi Tiết Bài Học
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold text-cyan-800">{pkg.title}</DialogTitle>
                          <DialogDescription className="text-gray-600">
                            Chi tiết các bài học trong gói khóa học
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6 mt-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-cyan-50 p-4 rounded-lg">
                              <div className="text-2xl font-bold text-cyan-800">{pkg.price.toLocaleString()}đ</div>
                              <div className="text-sm text-gray-600">Tổng chi phí</div>
                            </div>
                            <div className="bg-emerald-50 p-4 rounded-lg">
                              <div className="text-2xl font-bold text-emerald-600">{pkg.duration}</div>
                              <div className="text-sm text-gray-600">Thời gian học</div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-lg mb-4 text-gray-900">Danh sách bài học:</h4>
                            <div className="space-y-3">
                              {pkg.lessons.map((lesson, idx) => {
                                const isCompleted = completedLessons[`${pkg.id}-${idx}`]
                                return (
                                  <div
                                    key={idx}
                                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${isCompleted
                                      ? "bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
                                      : "bg-white border-gray-200 hover:border-cyan-300 hover:bg-cyan-50"
                                      }`}
                                    onClick={() => toggleLessonCompletion(pkg.id, idx)}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <div
                                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isCompleted ? "bg-emerald-500 border-emerald-500" : "border-gray-300"
                                            }`}
                                        >
                                          {isCompleted && <CheckCircle className="w-4 h-4 text-white" />}
                                        </div>
                                        <div>
                                          <div
                                            className={`font-medium ${isCompleted ? "text-emerald-800" : "text-gray-900"}`}
                                          >
                                            {lesson.title}
                                          </div>
                                          <div className="text-sm text-gray-600 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {lesson.duration}
                                          </div>
                                        </div>
                                      </div>
                                      <Badge
                                        variant={isCompleted ? "default" : "secondary"}
                                        className={isCompleted ? "bg-emerald-500" : ""}
                                      >
                                        {isCompleted ? "Hoàn thành" : "Chưa học"}
                                      </Badge>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>

                          <div className="bg-gradient-to-r from-cyan-50 to-emerald-50 p-6 rounded-lg">
                            <h4 className="font-semibold text-lg mb-3 text-gray-900">Tính năng đặc biệt:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {pkg.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                                  <span className="text-sm text-gray-700">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Button className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white font-semibold py-3 text-lg">
                            Đăng Ký Ngay - {pkg.price.toLocaleString()}đ
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </Dialog>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection direction="up" delay={0.8}>
          <div className="text-center mt-16">
            <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Không chắc chọn gói nào?</h3>
              <p className="text-gray-600 mb-6">
                Liên hệ với tôi để được tư vấn miễn phí và chọn gói học phù hợp nhất với trình độ của bạn.
              </p>
              <Button
                className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white px-8 py-3 text-lg font-semibold"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Tư Vấn Miễn Phí
              </Button>

            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
