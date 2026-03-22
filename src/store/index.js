import { createStore } from 'vuex'
import horses from './modules/horses'
import race from './modules/race'

const store = createStore({
  modules: {
    horses,
    race,
  },
})

export default store
