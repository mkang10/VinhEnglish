import { Mail, Phone, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-4">Vinh English</h3>
              <p className="text-primary-foreground/80 leading-relaxed text-pretty">
                Giáo viên tiếng Anh chuyên nghiệp, tận tâm giúp học viên đạt được sự lưu loát và tự tin trong giao tiếp tiếng Anh.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Về Tôi
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Kinh Nghiệm Giảng Dạy
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Liên Hệ
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Tư Vấn Miễn Phí
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Liên Hệ</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  <span className="text-primary-foreground/80 text-sm">phamquangvinh@email.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  <span className="text-primary-foreground/80 text-sm">+84 912 345 678</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-6">
                <a
                  href="#"
                  className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-primary-foreground/20 pt-8 text-center">
            <p className="text-primary-foreground/60 text-sm">
              © 2025 Vinh English. All rights reserved. | Empowering students through English education.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
