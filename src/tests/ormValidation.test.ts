import { describe, expect, it } from 'vitest'
import { validateEmail, validateRequired } from '../utils/formValidation'

describe('Form validation', () => {
  it('shows an error when email is empty', () => {
    expect(validateEmail('')).toBe('Email is required')
  })

  it('shows an error for an invalid email', () => {
    expect(validateEmail('invalid-email')).toBe(
      'Please enter a valid email address',
    )
  })

  it('accepts a valid email', () => {
    expect(validateEmail('student@example.com')).toBeNull()
  })

  it('shows an error when a required field is empty', () => {
    expect(validateRequired('')).toBe('This field is required')
  })

  it('accepts a filled required field', () => {
    expect(validateRequired('CleanTech')).toBeNull()
  })
})