"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "./UI/button"
import { Input } from "postcss"
import { Textarea } from "./UI/textarea"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./UI/card"
import { FormInput } from "./UI/form-input"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "phamquangvinh@email.com",
      description: "Cách tốt nhất để liên hệ với tôi",
    },
    {
      icon: Phone,
      title: "Điện thoại",
      value: "+84 912 345 678",
      description: "Liên hệ trong giờ hành chính",
    },
    {
      icon: MapPin,
      title: "Địa điểm",
      value: "HCM, Việt Nam",
      description: "Dạy học trực tuyến toàn cầu",
    },
    {
      icon: Clock,
      title: "Thời gian",
      value: "Thứ 2 - Thứ 6, 9h - 18h",
      description: "Có thể sắp xếp linh hoạt",
    },

  ]

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
              Liên hệ            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
              Bạn đã sẵn sàng bắt đầu hành trình học tiếng Anh của mình chưa? Tôi rất mong được lắng nghe và trao đổi cùng bạn về cách tôi có thể giúp bạn đạt được mục tiêu của mình.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-foreground">Thông tin liên hệ</h3>

              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <info.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                      <p className="text-foreground font-medium mb-1">{info.value}</p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-lg mb-2">Tư Vấn Miễn Phí</h4>
                  <p className="text-primary-foreground/90 text-sm leading-relaxed">
                    Đặt lịch tư vấn 15 phút để trao đổi về mục tiêu học tiếng Anh của bạn 
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">Gửi tin nhắn cho tôi</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2 text-card-foreground">
                        Tên Đầy Đủ
                      </label>
                      <FormInput
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Tên đầy đủ của bạn"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2 text-card-foreground">
                        Địa Chỉ Email
                      </label>
                      <FormInput
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2 text-card-foreground">
                      Tiêu Đề
                    </label>
                    <FormInput
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Bạn muốn trao đổi về điều gì?"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-card-foreground">
                      Tin Nhắn
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hãy chia sẻ với tôi về mục tiêu học tiếng Anh của bạn và tôi có thể hỗ trợ bạn như thế nào..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    <Send className="mr-2 h-5 w-5" />
                    Gửi Tin Nhắn
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
