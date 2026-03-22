import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { generateRaceSchedule, calculateTickSpeed } from './raceEngine'
import {
  TOTAL_ROUNDS,
  HORSES_PER_ROUND,
  ROUND_DISTANCES,
  BASE_SPEED,
  CONDITION_SPEED_WEIGHT,
  RANDOM_SPEED_FACTOR,
} from '@/constants'

function mockHorses(count = 20) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Horse ${i + 1}`,
    color: '#000000',
    condition: 50,
  }))
}

describe('generateRaceSchedule', () => {
  it('creates 6 rounds with correct distances and 10 unique horse ids each', () => {
    const horses = mockHorses(20)
    const schedule = generateRaceSchedule(horses)

    expect(schedule).toHaveLength(TOTAL_ROUNDS)

    schedule.forEach((round, i) => {
      expect(round.round).toBe(i + 1)
      expect(round.distance).toBe(ROUND_DISTANCES[i])
      expect(round.horseIds).toHaveLength(HORSES_PER_ROUND)
      const unique = new Set(round.horseIds)
      expect(unique.size).toBe(HORSES_PER_ROUND)
      round.horseIds.forEach((id) => {
        expect(id).toBeGreaterThanOrEqual(1)
        expect(id).toBeLessThanOrEqual(20)
      })
    })
  })

  it('returns empty horse lists when no horses provided', () => {
    const schedule = generateRaceSchedule([])
    expect(schedule).toHaveLength(TOTAL_ROUNDS)
    schedule.forEach((round) => {
      expect(round.horseIds).toHaveLength(0)
    })
  })
})

describe('calculateTickSpeed', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('applies condition, randomness, and distance scaling (1200m baseline)', () => {
    const condition = 100
    const distance = 1200
    const randomness = 0.5 * RANDOM_SPEED_FACTOR
    const expected =
      (BASE_SPEED + condition * CONDITION_SPEED_WEIGHT + randomness) * (1200 / distance)

    expect(calculateTickSpeed(condition, distance)).toBeCloseTo(expected, 10)
  })

  it('slows tick relative to longer distances', () => {
    const condition = 80
    const short = calculateTickSpeed(condition, 1200)
    const long = calculateTickSpeed(condition, 2200)
    expect(long).toBeLessThan(short)
  })
})
