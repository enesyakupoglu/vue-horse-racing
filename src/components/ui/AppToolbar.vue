<template>
  <div class="app-toolbar" role="toolbar" aria-label="Display preferences">
    <div
      v-if="isRacing"
      class="app-toolbar__live"
      aria-live="polite"
    >
      <span class="app-toolbar__live-dot" aria-hidden="true" />
      <span class="app-toolbar__live-text">{{ t('live') }}</span>
    </div>

    <button
      type="button"
      class="app-toolbar__icon-btn"
      :class="{ 'app-toolbar__icon-btn--on': soundOn }"
      :aria-pressed="soundOn"
      :title="t('soundTooltip')"
      @click="toggleSound"
    >
      <span class="app-toolbar__icon" aria-hidden="true">🔊</span>
      <span class="visually-hidden">{{ t('soundTooltip') }}</span>
    </button>

    <label
      class="app-toolbar__lang"
      :title="t('languageTitle')"
    >
      <span
        class="app-toolbar__lang-globe"
        aria-hidden="true"
      >🌐</span>
      <span class="visually-hidden">{{ t('languageLabel') }}</span>
      <select
        v-model="localeModel"
        class="app-toolbar__select"
        @change="onPreferenceChange"
      >
        <option value="en">{{ t('langOptionEn') }}</option>
        <option value="tr">{{ t('langOptionTr') }}</option>
      </select>
    </label>

    <button
      type="button"
      class="app-toolbar__theme"
      role="switch"
      :aria-checked="isDarkTheme"
      :aria-label="t('themeAria')"
      @click="toggleTheme"
    >
      <span class="app-toolbar__theme-track" aria-hidden="true">
        <span class="app-toolbar__theme-thumb">
          {{ isDarkTheme ? '🌙' : '☀️' }}
        </span>
      </span>
    </button>

    <div
      v-if="toastMessage"
      class="app-toolbar__toast"
      role="status"
      aria-live="polite"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
import { useUiPreferences } from '@/composables/useUiPreferences'
import { useAppCopy } from '@/composables/useAppCopy'

const store = useStore()
const { theme, locale, soundOn, setTheme, setLocale } = useUiPreferences()
const { t } = useAppCopy()

const isRacing = computed(() => store.getters['race/isRacing'])

const isDarkTheme = computed(() => theme.value === 'dark')

const localeModel = computed({
  get: () => locale.value,
  set: (v) => setLocale(v),
})

const toastMessage = ref('')
let toastTimer = null

function showToast(msg) {
  if (toastTimer) clearTimeout(toastTimer)
  toastMessage.value = msg
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
    toastTimer = null
  }, 1600)
}

function toggleTheme() {
  setTheme(isDarkTheme.value ? 'light' : 'dark')
  showToast(t('prefsToast'))
}

function onPreferenceChange() {
  showToast(t('prefsToast'))
}

function toggleSound() {
  soundOn.value = !soundOn.value
  showToast(t('soundToast'))
}
</script>

<style lang="scss" scoped>
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.app-toolbar {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: $spacing-sm;
}

.app-toolbar__live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px $spacing-sm;
  border-radius: 999px;
  background: color-mix(in srgb, var(--color-accent) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 35%, transparent);
  font-size: $font-size-xs;
  font-weight: 600;
  color: var(--color-accent);
}

.app-toolbar__live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: 0 0 10px var(--color-accent);
  animation: app-toolbar-pulse 1.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.9;
  }
}

.app-toolbar__live-text {
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.65rem;
}

.app-toolbar__icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 32px;
  border-radius: $border-radius-sm;
  border: 1px solid var(--color-border);
  background: var(--color-bg-tertiary);
  opacity: 0.75;
  transition: opacity $transition-fast, border-color $transition-fast,
    background $transition-fast;

  &--on {
    opacity: 1;
    border-color: var(--color-accent);
    background: color-mix(in srgb, var(--color-accent) 12%, var(--color-bg-tertiary));
  }

  &:hover {
    opacity: 1;
  }
}

.app-toolbar__icon {
  font-size: 1rem;
  line-height: 1;
}

.app-toolbar__lang {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 2px 0 $spacing-xs;
  border-radius: $border-radius-sm;
  border: 1px solid var(--color-border);
  background: var(--color-bg-tertiary);
  box-sizing: border-box;
  cursor: pointer;

  &:focus-within {
    border-color: color-mix(in srgb, var(--color-accent) 45%, var(--color-border));
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--color-accent) 25%, transparent);
  }
}

.app-toolbar__lang-globe {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1.5rem;
  font-size: 1rem;
  line-height: 1;
  opacity: 0.9;
  user-select: none;
}

.app-toolbar__select {
  height: 100%;
  min-height: 28px;
  padding: 0 $spacing-xs 0 0;
  border: none;
  border-radius: $border-radius-sm;
  background: transparent;
  color: var(--color-text-primary);
  font-size: $font-size-xs;
  font-weight: 600;
  cursor: pointer;
  min-width: 7.5rem;
  flex: 1;

  &:focus {
    outline: none;
  }
}

.app-toolbar__theme {
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
}

.app-toolbar__theme-track {
  display: flex;
  align-items: center;
  width: 52px;
  height: 28px;
  padding: 3px;
  border-radius: 999px;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  box-sizing: border-box;
}

.app-toolbar__theme-thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--color-bg-secondary);
  font-size: 0.75rem;
  line-height: 1;
  transition: transform $transition-base;
  transform: translateX(0);
}

.app-toolbar__theme[aria-checked='false'] .app-toolbar__theme-thumb {
  transform: translateX(22px);
}

.app-toolbar__toast {
  position: fixed;
  bottom: $spacing-lg;
  right: $spacing-lg;
  z-index: 9999;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-sm;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-size: $font-size-xs;
  font-weight: 500;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  pointer-events: none;

  html[data-theme='light'] & {
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  }
}

@keyframes app-toolbar-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.65;
    transform: scale(0.92);
  }
}
</style>
