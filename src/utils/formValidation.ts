export function validateEmail(email: string): string | null {
  if (!email.trim()) {
    return 'Email is required'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email)) {
    return 'Please enter a valid email address'
  }

  return null
}

export function validateRequired(value: string): string | null {
  if (!value.trim()) {
    return 'This field is required'
  }

  return null
}