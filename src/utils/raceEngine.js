import {
  TOTAL_ROUNDS,
  HORSES_PER_ROUND,
  ROUND_DISTANCES,
  BASE_SPEED,
  CONDITION_SPEED_WEIGHT,
  RANDOM_SPEED_FACTOR,
} from '@/constants'

function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function generateRaceSchedule(horses) {
  return Array.from({ length: TOTAL_ROUNDS }, (_, i) => {
    const selected = shuffle(horses).slice(0, HORSES_PER_ROUND)
    return {
      round: i + 1,
      distance: ROUND_DISTANCES[i],
      horseIds: selected.map((h) => h.id),
    }
  })
}

const BASE_DISTANCE = ROUND_DISTANCES[0]

export function calculateTickSpeed(condition, distance) {
  const conditionBonus = condition * CONDITION_SPEED_WEIGHT
  const randomness = Math.random() * RANDOM_SPEED_FACTOR
  const rawSpeed = BASE_SPEED + conditionBonus + randomness
  const distanceMultiplier = BASE_DISTANCE / distance
  return rawSpeed * distanceMultiplier
}
