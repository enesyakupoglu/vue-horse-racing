import { useUiPreferences } from './useUiPreferences'
import { COPY } from '@/i18n/copy'

export function useAppCopy() {
  const { locale } = useUiPreferences()

  function t(key, params) {
    const pack = COPY[locale.value] || COPY.en
    let s = pack[key] ?? COPY.en[key] ?? key
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        s = s.replaceAll(`{${k}}`, String(v))
      }
    }
    return s
  }

  return { t, locale }
}
