<template>
  <div class="race-track race-track--active">
    <div class="race-track__body">
      <div v-if="currentRoundData" class="race-track__header">
        <span class="race-track__label">
          Round {{ currentRoundData.round }}
        </span>
        <span class="race-track__distance">
          {{ currentRoundData.distance }}m
        </span>
      </div>
      <div v-else class="race-track__header">
        <span class="race-track__label">{{ t('trackReady') }}</span>
        <span class="race-track__distance race-track__distance--muted">
          {{ t('awaitingProgram') }}
        </span>
      </div>

      <p class="race-track__meta">
        {{ trackMetaLine }}
      </p>

      <div class="race-track__lanes">
        <template v-if="currentRoundData">
          <HorseLane
            v-for="(id, index) in currentRoundData.horseIds"
            :key="`${currentRoundData.round}-${id}`"
            :lane-number="index + 1"
            :horse="getHorse(id)"
            :progress="positions[id] || 0"
            :finishPosition="getFinishPosition(id)"
          />
        </template>
        <template v-else>
          <HorseLane
            v-for="n in HORSES_PER_ROUND"
            :key="`empty-lane-${n}`"
            :lane-number="n"
            :horse="null"
          />
        </template>
      </div>

      <footer class="race-track__foot" aria-live="polite">
        <span class="race-track__foot-icon" aria-hidden="true">🏁</span>
        <span class="race-track__foot-text">{{ trackFootline }}</span>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import HorseLane from './HorseLane.vue'
import { RACE_STATUS, TOTAL_ROUNDS, HORSES_PER_ROUND } from '@/constants'
import { useAppCopy } from '@/composables/useAppCopy'
import { useUiPreferences } from '@/composables/useUiPreferences'

const store = useStore()
const { t } = useAppCopy()
const { locale } = useUiPreferences()

const schedule = computed(() => store.getters['race/schedule'])
const raceStatus = computed(() => store.getters['race/raceStatus'])
const currentRoundData = computed(() => store.getters['race/currentRoundData'])
const positions = computed(() => store.getters['race/positions'])
const results = computed(() => store.getters['race/results'])
const currentRound = computed(() => store.getters['race/currentRound'])
const liveRankings = computed(() => store.getters['race/liveRankings'])

const trackMetaLine = computed(() => {
  void locale.value
  return currentRoundData.value
    ? t('trackMetaActive')
    : t('trackMetaIdle', { n: HORSES_PER_ROUND })
})

const trackFootline = computed(() => {
  const st = raceStatus.value
  const resultsCount = results.value.length

  if (st === RACE_STATUS.FINISHED) {
    return `All ${TOTAL_ROUNDS} rounds complete — full order is in Program & Results.`
  }

  if (st === RACE_STATUS.RACING && currentRoundData.value) {
    const n = liveRankings.value.length
    if (n === 0) {
      return `Race live — waiting for the first horse to cross the line.`
    }
    if (n < HORSES_PER_ROUND) {
      return `${n} of ${HORSES_PER_ROUND} across the line — watch the lanes and Results update live.`
    }
    return `Finish line — final positions locking in for round ${currentRoundData.value.round}.`
  }

  if (st === RACE_STATUS.PAUSED) {
    const next = schedule.value[currentRound.value]
    if (next) {
      return `Break — next up: Round ${next.round} · ${next.distance} m (${resultsCount}/${TOTAL_ROUNDS} done).`
    }
    return `Paused.`
  }

  if (st === RACE_STATUS.SCHEDULED) {
    return `Ready — ${TOTAL_ROUNDS} rounds · ${HORSES_PER_ROUND} horses per heat. Press Start Race.`
  }

  if (!currentRoundData.value) {
    return `Empty lanes — press Generate program to assign horses, then Start Race.`
  }

  return `${TOTAL_ROUNDS} rounds · ${HORSES_PER_ROUND} lanes — generate a program to begin.`
})

function getHorse(id) {
  return store.getters['horses/getHorseById'](id)
}

function getFinishPosition(id) {
  const roundResult = results.value.find((r) => r.round === currentRound.value + 1)
  if (!roundResult) return null
  const idx = roundResult.rankings.indexOf(id)
  return idx >= 0 ? idx + 1 : null
}
</script>

<style lang="scss" scoped>
.race-track {
  flex: 1;
  min-width: 0;
  min-height: 0;
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &--active {
    padding: $spacing-sm;
    background: color-mix(in srgb, var(--color-bg-secondary) 65%, transparent);
    border: 1px solid var(--color-border);
    border-radius: $border-radius-sm;
  }

  &__body {
    flex: 1;
    min-height: 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  &__header {
    @include flex-between;
    align-items: center;
    gap: $spacing-sm;
    flex-shrink: 0;
    margin-bottom: $spacing-xs;
    padding-bottom: $spacing-xs;
    border-bottom: 1px solid var(--color-border);
  }

  &__label {
    font-size: $font-size-sm;
    font-weight: 700;
    color: var(--color-accent);
    letter-spacing: -0.02em;
  }

  &__distance {
    font-size: $font-size-xs;
    color: var(--color-text-secondary);
    background: var(--color-bg-tertiary);
    padding: 2px $spacing-xs;
    border-radius: $border-radius-sm;
    border: 1px solid var(--color-border);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;

    &--muted {
      color: var(--color-text-muted);
      font-weight: 500;
    }
  }

  &__meta {
    flex-shrink: 0;
    margin: 0 0 $spacing-sm;
    font-size: 0.6875rem;
    line-height: 1.35;
    color: var(--color-text-muted);
  }

  &__lanes {
    flex: 0 0 auto;
    display: flex;
    flex-direction: column;
    gap: $track-lane-gap;
    align-items: stretch;
    min-width: 0;
    overflow-x: hidden;
  }

  &__foot {
    flex-shrink: 0;
    margin-top: auto;
    display: flex;
    align-items: flex-start;
    gap: $spacing-sm;
    padding-top: $spacing-sm;
    border-top: 1px solid color-mix(in srgb, var(--color-border) 85%, transparent);
  }

  &__foot-icon {
    flex-shrink: 0;
    font-size: 0.9rem;
    line-height: 1.4;
    opacity: 0.85;
  }

  &__foot-text {
    flex: 1;
    min-width: 0;
    font-size: 0.6875rem;
    line-height: 1.45;
    color: var(--color-text-muted);
  }
}
</style>
