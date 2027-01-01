// something, then @, then something, a dot and something, with no spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8

// each one gives back an error message, or an empty string if its fine

export function validateEmail(email: string): string {
  if (email.trim() === '') {
    return 'Enter your email.'
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Enter an email like name@example.com.'
  }
  return ''
}

export function validatePassword(password: string): string {
  if (password === '') {
    return 'Enter your password.'
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `The password needs at least ${MIN_PASSWORD_LENGTH} characters.`
  }
  return ''
}
