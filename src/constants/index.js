export const TOTAL_HORSES = 20
export const HORSES_PER_ROUND = 10
export const TOTAL_ROUNDS = 6

export const ROUND_DISTANCES = [1200, 1400, 1600, 1800, 2000, 2200]

export const CONDITION_MIN = 1
export const CONDITION_MAX = 100

export const RACE_STATUS = Object.freeze({
  IDLE: 'idle',
  SCHEDULED: 'scheduled',
  RACING: 'racing',
  PAUSED: 'paused',
  FINISHED: 'finished',
})

export const ANIMATION_INTERVAL_MS = 50
export const ROUND_GAP_MS = 650
export const BASE_SPEED = 0.3
export const CONDITION_SPEED_WEIGHT = 0.02
export const RANDOM_SPEED_FACTOR = 0.3
