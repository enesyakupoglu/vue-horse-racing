import { describe, it, expect, vi, afterEach } from 'vitest'
import { createHorse, generateAllHorses } from './horseFactory'
import { TOTAL_HORSES, CONDITION_MIN, CONDITION_MAX } from '@/constants'

describe('createHorse', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('assigns id, name, color, and condition in valid range', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999)
    const horse = createHorse(7)
    expect(horse.id).toBe(7)
    expect(horse.name).toBeTruthy()
    expect(horse.color).toMatch(/^#/)
    expect(horse.condition).toBe(CONDITION_MAX)
  })

  it('uses minimum condition when random is 0', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const horse = createHorse(1)
    expect(horse.condition).toBe(CONDITION_MIN)
  })
})

describe('generateAllHorses', () => {
  it('creates exactly TOTAL_HORSES entries with unique ids', () => {
    const list = generateAllHorses()
    expect(list).toHaveLength(TOTAL_HORSES)
    const ids = list.map((h) => h.id)
    expect(new Set(ids).size).toBe(TOTAL_HORSES)
    list.forEach((h) => {
      expect(h.condition).toBeGreaterThanOrEqual(CONDITION_MIN)
      expect(h.condition).toBeLessThanOrEqual(CONDITION_MAX)
    })
  })
})
