export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^(\+84|0)[3-9]\d{8}$/
  return phoneRegex.test(phone.replace(/\s/g, ""))
}

export function validatePassword(password: string): {
  isValid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push("Mật khẩu phải có ít nhất 8 ký tự")
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Mật khẩu phải có ít nhất 1 chữ hoa")
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Mật khẩu phải có ít nhất 1 chữ thường")
  }

  if (!/\d/.test(password)) {
    errors.push("Mật khẩu phải có ít nhất 1 số")
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

export function validateRequired(value: any, fieldName: string): string | null {
  if (!value || (typeof value === "string" && value.trim() === "")) {
    return `${fieldName} là bắt buộc`
  }
  return null
}
