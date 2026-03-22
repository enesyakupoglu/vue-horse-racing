import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import { initThemeFromStorage } from './bootstrap-ui'
import './assets/styles/main.scss'

initThemeFromStorage()

const app = createApp(App)

app.use(store)
app.use(router)

app.mount('#app')
