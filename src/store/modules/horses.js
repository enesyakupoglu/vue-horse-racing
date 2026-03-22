import { generateAllHorses } from '@/utils/horseFactory'

const state = () => ({
  list: [],
})

const getters = {
  allHorses: (state) => state.list,
  getHorseById: (state) => (id) => state.list.find((h) => h.id === id),
}

const mutations = {
  SET_HORSES(state, horses) {
    state.list = horses
  },
}

const actions = {
  generateHorses({ commit }) {
    const horses = generateAllHorses()
    commit('SET_HORSES', horses)
  },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions,
}
