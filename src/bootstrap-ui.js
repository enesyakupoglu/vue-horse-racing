const THEME_KEY = 'hr-theme'
const LOCALE_KEY = 'hr-locale'

// Call from main.js before createApp — applies saved or system theme.
export function initThemeFromStorage() {
  const stored = localStorage.getItem(THEME_KEY)
  if (stored === 'light' || stored === 'dark') {
    document.documentElement.dataset.theme = stored
    return
  }
  const light = window.matchMedia('(prefers-color-scheme: light)').matches
  document.documentElement.dataset.theme = light ? 'light' : 'dark'
}

export function readStoredLocale() {
  const v = localStorage.getItem(LOCALE_KEY)
  return v === 'tr' ? 'tr' : 'en'
}

export { THEME_KEY, LOCALE_KEY }
