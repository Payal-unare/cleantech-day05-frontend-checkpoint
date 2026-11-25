import { describe, expect, it } from 'vitest'
import { filterList } from '../utils/listFiltering'

const users = [
  { name: 'Asha', role: 'Admin' },
  { name: 'Rahul', role: 'Intern' },
  { name: 'Priya', role: 'Developer' },
]

describe('List filtering', () => {
  it('returns matching users', () => {
    const result = filterList(users, 'rahul', (user) => user.name)

    expect(result).toEqual([{ name: 'Rahul', role: 'Intern' }])
  })

  it('searches without case sensitivity', () => {
    const result = filterList(users, 'ASHA', (user) => user.name)

    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Asha')
  })

  it('returns all users when search is empty', () => {
    const result = filterList(users, '', (user) => user.name)

    expect(result).toHaveLength(3)
  })

  it('returns an empty array when no user matches', () => {
    const result = filterList(users, 'unknown', (user) => user.name)

    expect(result).toEqual([])
  })
})