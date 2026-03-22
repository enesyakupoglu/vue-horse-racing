import { describe, it, expect, beforeEach } from 'vitest'
import { createStore } from 'vuex'
import race from './race'
import horses from './horses'
import { RACE_STATUS, TOTAL_ROUNDS, HORSES_PER_ROUND } from '@/constants'

function mockHorseList() {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `H${i + 1}`,
    color: `#${(i + 1).toString(16).padStart(6, '0')}`,
    condition: 50 + (i % 10),
  }))
}

function createTestStore() {
  return createStore({
    modules: {
      horses: { ...horses, namespaced: true },
      race: { ...race, namespaced: true },
    },
  })
}

describe('race Vuex module', () => {
  let store

  beforeEach(() => {
    store = createTestStore()
    store.commit('horses/SET_HORSES', mockHorseList())
  })

  it('generateSchedule builds 6 rounds, 10 horses each, status scheduled', () => {
    store.dispatch('race/generateSchedule')

    expect(store.getters['race/raceStatus']).toBe(RACE_STATUS.SCHEDULED)
    const schedule = store.getters['race/schedule']
    expect(schedule).toHaveLength(TOTAL_ROUNDS)
    schedule.forEach((round, i) => {
      expect(round.round).toBe(i + 1)
      expect(round.horseIds).toHaveLength(HORSES_PER_ROUND)
    })
  })

  it('resetGame clears schedule and returns to idle', async () => {
    await store.dispatch('race/generateSchedule')
    await store.dispatch('race/resetGame')
    expect(store.getters['race/raceStatus']).toBe(RACE_STATUS.IDLE)
    expect(store.getters['race/schedule']).toHaveLength(0)
  })

  it('generateSchedule is no-op when horse list is empty', () => {
    store.commit('horses/SET_HORSES', [])
    store.dispatch('race/generateSchedule')
    expect(store.getters['race/schedule']).toHaveLength(0)
    expect(store.getters['race/raceStatus']).toBe(RACE_STATUS.IDLE)
  })
})
