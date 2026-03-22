import { TOTAL_HORSES, CONDITION_MIN, CONDITION_MAX } from '@/constants'
import { getHorseColor } from './colorPalette'
import { getHorseName } from './nameGenerator'

function randomCondition() {
  return Math.floor(Math.random() * (CONDITION_MAX - CONDITION_MIN + 1)) + CONDITION_MIN
}

export function createHorse(id) {
  return {
    id,
    name: getHorseName(id - 1),
    color: getHorseColor(id - 1),
    condition: randomCondition(),
  }
}

export function generateAllHorses() {
  return Array.from({ length: TOTAL_HORSES }, (_, i) => createHorse(i + 1))
}
