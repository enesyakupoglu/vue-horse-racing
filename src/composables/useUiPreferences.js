import { ref, watch } from 'vue'
import { THEME_KEY, LOCALE_KEY, readStoredLocale } from '@/bootstrap-ui'

const soundOn = ref(false)

export function useUiPreferences() {
  const theme = ref(
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const locale = ref(readStoredLocale())

  function applyTheme(value) {
    document.documentElement.dataset.theme = value
  }

  function setTheme(value) {
    theme.value = value
  }

  function setLocale(value) {
    locale.value = value === 'tr' ? 'tr' : 'en'
  }

  function initPreferences() {
    const d = document.documentElement.dataset.theme
    if (d === 'light' || d === 'dark') {
      theme.value = d
    }
    applyTheme(theme.value)
    locale.value = readStoredLocale()
  }

  watch(theme, (v) => {
    localStorage.setItem(THEME_KEY, v)
    applyTheme(v)
  })

  watch(locale, (v) => {
    localStorage.setItem(LOCALE_KEY, v)
  })

  const isDark = () => theme.value === 'dark'

  return {
    theme,
    locale,
    soundOn,
    setTheme,
    setLocale,
    initPreferences,
    applyTheme,
    isDark,
  }
}
