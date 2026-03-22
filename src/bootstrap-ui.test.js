import { describe, it, expect, beforeEach } from 'vitest'
import { readStoredLocale, LOCALE_KEY } from './bootstrap-ui'

function mockStorage() {
  let store = {}
  return {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v)
    },
    clear: () => {
      store = {}
    },
  }
}

describe('bootstrap-ui', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: mockStorage(),
      configurable: true,
    })
  })

  it('readStoredLocale returns en by default', () => {
    expect(readStoredLocale()).toBe('en')
  })

  it('readStoredLocale returns tr when stored', () => {
    localStorage.setItem(LOCALE_KEY, 'tr')
    expect(readStoredLocale()).toBe('tr')
  })

  it('readStoredLocale ignores invalid value', () => {
    localStorage.setItem(LOCALE_KEY, 'de')
    expect(readStoredLocale()).toBe('en')
  })
})
