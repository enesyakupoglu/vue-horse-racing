import { describe, it, expect } from 'vitest'
import { getConditionTierColor, CONDITION_TIER_LEGEND } from './conditionTiers'

describe('getConditionTierColor', () => {
  it.each([
    [1, '#e74c3c'],
    [39, '#e74c3c'],
    [40, '#f39c12'],
    [59, '#f39c12'],
    [60, '#2ecc71'],
    [79, '#2ecc71'],
    [80, '#22c55e'],
    [100, '#22c55e'],
  ])('value %i maps to %s', (value, color) => {
    expect(getConditionTierColor(value)).toBe(color)
  })
})

describe('CONDITION_TIER_LEGEND', () => {
  it('covers 1–100 without gaps', () => {
    let cursor = 1
    for (const tier of CONDITION_TIER_LEGEND) {
      expect(tier.min).toBe(cursor)
      expect(tier.max).toBeGreaterThanOrEqual(tier.min)
      cursor = tier.max + 1
    }
    expect(cursor - 1).toBe(100)
  })
})
