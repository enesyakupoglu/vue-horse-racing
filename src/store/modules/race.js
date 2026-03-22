import {
  RACE_STATUS,
  TOTAL_ROUNDS,
  ANIMATION_INTERVAL_MS,
  ROUND_GAP_MS,
} from '@/constants'
import { generateRaceSchedule, calculateTickSpeed } from '@/utils/raceEngine'

let raceInterval = null
let roundTimeout = null

function clearTimers() {
  if (raceInterval !== null) {
    clearInterval(raceInterval)
    raceInterval = null
  }
  if (roundTimeout !== null) {
    clearTimeout(roundTimeout)
    roundTimeout = null
  }
}

const state = () => ({
  status: RACE_STATUS.IDLE,
  schedule: [],
  currentRound: 0,
  positions: {},
  results: [],
  liveRankings: [],
})

const getters = {
  raceStatus: (state) => state.status,
  isIdle: (state) => state.status === RACE_STATUS.IDLE,
  isScheduled: (state) => state.status === RACE_STATUS.SCHEDULED,
  isRacing: (state) => state.status === RACE_STATUS.RACING,
  isFinished: (state) => state.status === RACE_STATUS.FINISHED,
  isPaused: (state) => state.status === RACE_STATUS.PAUSED,
  canGenerate: (state) =>
    state.status === RACE_STATUS.IDLE || state.status === RACE_STATUS.FINISHED,
  canStart: (state) =>
    state.status === RACE_STATUS.SCHEDULED || state.status === RACE_STATUS.PAUSED,
  schedule: (state) => state.schedule,
  currentRound: (state) => state.currentRound,
  currentRoundData: (state) => state.schedule[state.currentRound] || null,
  positions: (state) => state.positions,
  results: (state) => state.results,
  liveRankings: (state) => state.liveRankings,
}

const mutations = {
  SET_STATUS(state, status) {
    state.status = status
  },
  SET_SCHEDULE(state, schedule) {
    state.schedule = schedule
  },
  SET_CURRENT_ROUND(state, round) {
    state.currentRound = round
  },
  UPDATE_POSITIONS(state, positions) {
    state.positions = { ...positions }
  },
  ADD_RESULT(state, result) {
    state.results.push(result)
  },
  SET_LIVE_RANKINGS(state, ids) {
    state.liveRankings = ids
  },
  RESET_RACE(state) {
    state.status = RACE_STATUS.IDLE
    state.schedule = []
    state.currentRound = 0
    state.positions = {}
    state.results = []
    state.liveRankings = []
  },
}

const actions = {
  generateSchedule({ commit, rootGetters }) {
    const horses = rootGetters['horses/allHorses']
    if (horses.length === 0) return

    const schedule = generateRaceSchedule(horses)
    commit('RESET_RACE')
    commit('SET_SCHEDULE', schedule)
    commit('SET_STATUS', RACE_STATUS.SCHEDULED)
  },

  startRace({ dispatch, state }) {
    if (
      state.status !== RACE_STATUS.SCHEDULED &&
      state.status !== RACE_STATUS.PAUSED
    ) {
      return
    }
    dispatch('runRound')
  },

  runRound({ commit, state, rootGetters, dispatch }) {
    const roundData = state.schedule[state.currentRound]
    if (!roundData) return

    commit('SET_STATUS', RACE_STATUS.RACING)

    const horseIds = roundData.horseIds
    const horses = horseIds.map((id) => rootGetters['horses/getHorseById'](id))

    const positions = {}
    horseIds.forEach((id) => (positions[id] = 0))
    commit('UPDATE_POSITIONS', positions)

    const rankings = []

    clearTimers()
    commit('SET_LIVE_RANKINGS', [])

    raceInterval = setInterval(() => {
      let allFinished = true

      horseIds.forEach((id) => {
        if (positions[id] >= 100) return

        const horse = horses.find((h) => h.id === id)
        const speed = calculateTickSpeed(horse.condition, roundData.distance)
        positions[id] = Math.min(positions[id] + speed, 100)

        if (positions[id] >= 100) {
          if (!rankings.includes(id)) {
            rankings.push(id)
          }
        } else {
          allFinished = false
        }
      })

      commit('UPDATE_POSITIONS', { ...positions })
      commit('SET_LIVE_RANKINGS', [...rankings])

      if (allFinished) {
        clearTimers()

        commit('ADD_RESULT', {
          round: roundData.round,
          distance: roundData.distance,
          rankings: [...rankings],
        })
        commit('SET_LIVE_RANKINGS', [])

        const nextRound = state.currentRound + 1

        if (nextRound < TOTAL_ROUNDS) {
          commit('SET_STATUS', RACE_STATUS.PAUSED)
          commit('SET_CURRENT_ROUND', nextRound)

          const upcoming = state.schedule[nextRound]
          if (upcoming) {
            const resetPositions = {}
            upcoming.horseIds.forEach((id) => {
              resetPositions[id] = 0
            })
            commit('UPDATE_POSITIONS', resetPositions)
          }

          roundTimeout = setTimeout(() => {
            dispatch('runRound')
          }, ROUND_GAP_MS)
        } else {
          commit('SET_STATUS', RACE_STATUS.FINISHED)
        }
      }
    }, ANIMATION_INTERVAL_MS)
  },

  resetGame({ commit }) {
    clearTimers()
    commit('RESET_RACE')
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}
