<template>
  <div class="race-controls">
    <div class="race-controls__group" role="group" aria-label="Race flow">
      <BaseButton
        :disabled="!canGenerate"
        :disabled-hint="generateDisabledHint"
        @click="handleGenerate"
      >
        {{ t('generateProgram') }}
      </BaseButton>

      <BaseButton
        :disabled="!canStart"
        :disabled-hint="startDisabledHint"
        @click="handleStart"
      >
        {{ t('startRace') }}
      </BaseButton>
    </div>

    <BaseButton
      v-if="showReset"
      class="race-controls__reset"
      variant="secondary"
      @click="handleReset"
    >
      {{ t('reset') }}
    </BaseButton>

    <span v-if="statusText" class="race-controls__status" :class="statusClass">
      {{ statusText }}
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import BaseButton from '@/components/ui/BaseButton.vue'
import { TOTAL_ROUNDS } from '@/constants'
import { useAppCopy } from '@/composables/useAppCopy'

const store = useStore()
const { t } = useAppCopy()

const canGenerate = computed(() => store.getters['race/canGenerate'])
const canStart = computed(() => store.getters['race/canStart'])
const isIdle = computed(() => store.getters['race/isIdle'])
const isRacing = computed(() => store.getters['race/isRacing'])
const isPaused = computed(() => store.getters['race/isPaused'])
const isFinished = computed(() => store.getters['race/isFinished'])
const isScheduled = computed(() => store.getters['race/isScheduled'])
const currentRound = computed(() => store.getters['race/currentRound'])

const generateDisabledHint = computed(() => {
  if (canGenerate.value) return ''
  if (isRacing.value) return 'Cannot change program while a round is running.'
  if (isPaused.value) return 'Round is starting — wait or use Reset.'
  if (isScheduled.value) {
    return 'A program is already ready. Use Reset to generate a new one.'
  }
  return ''
})

const startDisabledHint = computed(() => {
  if (canStart.value) return ''
  if (isIdle.value) return 'Generate a program first.'
  if (isFinished.value) {
    return 'Race finished. Use Reset, then generate a new program.'
  }
  if (isRacing.value) return 'A round is already in progress.'
  return 'Program is not ready to start.'
})

const showReset = computed(() =>
  isFinished.value || isScheduled.value
)

const statusText = computed(() => {
  if (isRacing.value) return `Round ${currentRound.value + 1} / ${TOTAL_ROUNDS} in progress...`
  if (isPaused.value) return `Round ${currentRound.value + 1} / ${TOTAL_ROUNDS} starting...`
  if (isFinished.value) return 'Race finished!'
  return ''
})

const statusClass = computed(() => ({
  'race-controls__status--racing': isRacing.value,
  'race-controls__status--paused': isPaused.value,
  'race-controls__status--finished': isFinished.value,
}))

function handleGenerate() {
  store.dispatch('race/generateSchedule')
}

function handleStart() {
  store.dispatch('race/startRace')
}

function handleReset() {
  store.dispatch('race/resetGame')
}
</script>

<style lang="scss" scoped>
.race-controls {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  flex-wrap: wrap;
  justify-content: flex-end;

  &__group {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: $spacing-xs;
  }

  &__reset {
    flex-shrink: 0;
  }

  &__status {
    font-size: $font-size-xs;
    font-weight: 500;
    padding: $spacing-xs $spacing-sm;
    border-radius: $border-radius-sm;

    &--racing {
      color: var(--color-warning);
      animation: pulse 1.5s ease-in-out infinite;
    }

    &--paused {
      color: var(--color-accent-secondary);
    }

    &--finished {
      color: var(--color-accent);
      font-weight: 600;
    }
  }
}
</style>
