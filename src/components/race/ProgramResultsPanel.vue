<template>
  <div class="program-results">
    <div class="program-results__headers">
      <div class="program-results__head program-results__head--program">
        <h2 class="panel__title program-results__title">{{ t('programTitle') }}</h2>
        <p class="panel__subtitle program-results__subtitle">
          {{ t('programSubtitle', { n: totalRounds }) }}
        </p>
      </div>
      <div class="program-results__head program-results__head--results">
        <h2 class="panel__title program-results__title">{{ t('resultsTitle') }}</h2>
        <p class="panel__subtitle program-results__subtitle">
          {{ t('resultsSubtitle') }}
        </p>
      </div>
    </div>

    <div v-if="schedule.length === 0" class="program-results__empty">
      <p class="program-results__empty-title">{{ t('noProgramTitle') }}</p>
      <ol class="program-results__empty-steps">
        <li>{{ t('noProgramStep1') }}</li>
        <li>{{ t('noProgramStep2') }}</li>
        <li>{{ t('noProgramStep3') }}</li>
      </ol>
    </div>

    <div v-else class="program-results__body">
      <div
        v-for="n in totalRounds"
        :key="n"
        class="program-results__row"
      >
        <div
          class="program-results__cell program-results__cell--program"
          :class="scheduleRowClass(n)"
        >
          <template v-if="roundFor(n)">
            <div
              class="program-results__schedule-card"
              :aria-labelledby="`pr-schedule-${n}`"
            >
              <div class="program-results__card-header">
                <h3
                  :id="`pr-schedule-${n}`"
                  class="program-results__card-title"
                >
                  {{ t('roundShort', { n, total: totalRounds }) }}
                  <span class="program-results__card-sep" aria-hidden="true">·</span>
                  <span class="program-results__card-distance">{{ roundFor(n).distance }} m</span>
                </h3>
                <div class="program-results__card-badges">
                  <span
                    v-if="isRoundActive(n)"
                    class="program-results__pill program-results__pill--live"
                  >
                    {{ t('live') }}
                  </span>
                  <span
                    v-else-if="isRoundCompleted(n)"
                    class="program-results__pill program-results__pill--done"
                  >
                    {{ t('done') }}
                  </span>
                </div>
              </div>
              <ul class="program-results__line-list">
                <li
                  v-for="id in roundFor(n).horseIds"
                  :key="id"
                  class="program-results__line-row program-results__line-row--program"
                >
                  <span
                    class="program-results__line-dot"
                    :style="{ backgroundColor: getHorseColor(id) }"
                    aria-hidden="true"
                  />
                  <span class="program-results__line-text">{{ getHorseName(id) }}</span>
                </li>
              </ul>
            </div>
          </template>
        </div>

        <div class="program-results__cell program-results__cell--results">
          <template v-if="resultFor(n)">
            <div class="program-results__result-card fade-in">
              <div class="program-results__card-header">
                <h3 class="program-results__card-title">
                  {{ t('roundShort', { n: resultFor(n).round, total: totalRounds }) }}
                  <span class="program-results__card-sep" aria-hidden="true">·</span>
                  <span class="program-results__card-distance">{{ resultFor(n).distance }} m</span>
                </h3>
              </div>
              <ul class="program-results__line-list">
                <li
                  v-for="(horseId, index) in resultFor(n).rankings"
                  :key="horseId"
                  class="program-results__line-row program-results__line-row--program program-results__line-row--live-finish program-results__line-row--results-side"
                  :aria-label="`${index + 1}. ${getHorseName(horseId)}`"
                >
                  <span class="program-results__live-rank">{{ index + 1 }}</span>
                  <span
                    class="program-results__line-dot"
                    :style="{ backgroundColor: getHorseColor(horseId) }"
                    aria-hidden="true"
                  />
                  <span class="program-results__line-text program-results__line-text--results">
                    <span class="program-results__result-name">{{ getHorseName(horseId) }}</span>
                    <span
                      v-if="index < 3"
                      class="program-results__medal"
                      aria-hidden="true"
                    >{{ medalEmoji(index) }}</span>
                  </span>
                </li>
              </ul>
            </div>
          </template>
          <template v-else-if="isRoundCurrentlyRacing(n)">
            <div
              class="program-results__result-card program-results__result-card--live"
            >
              <div class="program-results__card-header">
                <h3 class="program-results__card-title program-results__card-title--live">
                  {{ t('roundShort', { n, total: totalRounds }) }}
                  <span class="program-results__card-sep" aria-hidden="true">·</span>
                  <span class="program-results__card-distance">{{ roundFor(n)?.distance }} m</span>
                </h3>
                <span class="program-results__pill program-results__pill--live">{{ t('live') }}</span>
              </div>
              <ul
                v-if="liveRankings.length"
                class="program-results__line-list"
              >
                <li
                  v-for="(horseId, index) in liveRankings"
                  :key="horseId"
                  class="program-results__line-row program-results__line-row--program program-results__line-row--live-finish program-results__line-row--results-side fade-in"
                  :aria-label="`${index + 1}. ${getHorseName(horseId)}`"
                >
                  <span class="program-results__live-rank">{{ index + 1 }}</span>
                  <span
                    class="program-results__line-dot"
                    :style="{ backgroundColor: getHorseColor(horseId) }"
                    aria-hidden="true"
                  />
                  <span class="program-results__line-text program-results__line-text--results">
                    <span class="program-results__result-name">{{ getHorseName(horseId) }}</span>
                    <span
                      v-if="index < 3"
                      class="program-results__medal"
                      aria-hidden="true"
                    >{{ medalEmoji(index) }}</span>
                  </span>
                </li>
              </ul>
              <p
                v-else
                class="program-results__live-wait"
              >
                {{ t('waitingFirstFinisher') }}
              </p>
            </div>
          </template>
          <div
            v-else
            class="program-results__result-placeholder"
            :class="{ 'program-results__result-placeholder--muted': !roundFor(n) }"
          >
            <template v-if="roundFor(n)">
              <span class="program-results__placeholder-label">{{ t('pending') }}</span>
              <span class="program-results__placeholder-hint">{{ t('pendingHint') }}</span>
            </template>
            <template v-else>
              <span class="program-results__placeholder-hint">—</span>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { TOTAL_ROUNDS } from '@/constants'
import { useAppCopy } from '@/composables/useAppCopy'

const store = useStore()
const { t } = useAppCopy()
const totalRounds = TOTAL_ROUNDS

const schedule = computed(() => store.getters['race/schedule'])
const results = computed(() => store.getters['race/results'])
const currentRound = computed(() => store.getters['race/currentRound'])
const isRacing = computed(() => store.getters['race/isRacing'])
const isPaused = computed(() => store.getters['race/isPaused'])
const liveRankings = computed(() => store.getters['race/liveRankings'])

const scheduleByRound = computed(() => {
  const m = {}
  for (const r of schedule.value) {
    m[r.round] = r
  }
  return m
})

function roundFor(n) {
  return scheduleByRound.value[n] || null
}

function resultFor(n) {
  return results.value.find((r) => r.round === n) || null
}

function isRoundActive(roundNumber) {
  return (isRacing.value || isPaused.value) && roundNumber === currentRound.value + 1
}

function isRoundCurrentlyRacing(roundNumber) {
  return isRacing.value && roundNumber === currentRound.value + 1
}

function isRoundCompleted(roundNumber) {
  return results.value.some((r) => r.round === roundNumber)
}

function scheduleRowClass(roundNumber) {
  return {
    'program-results__cell--active': isRoundActive(roundNumber),
    'program-results__cell--completed': isRoundCompleted(roundNumber),
  }
}

function getHorse(id) {
  return store.getters['horses/getHorseById'](id)
}

function getHorseColor(id) {
  return getHorse(id)?.color || '#ccc'
}

function getHorseName(id) {
  return getHorse(id)?.name || `Horse ${id}`
}

function medalEmoji(index) {
  if (index === 0) return '🥇'
  if (index === 1) return '🥈'
  if (index === 2) return '🥉'
  return ''
}
</script>

<style lang="scss" scoped>
.program-results {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.program-results__title {
  font-size: $font-size-xs;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-secondary);
  margin: 0 0 $spacing-xs 0;
}

.program-results__subtitle {
  margin: 0 0 $spacing-sm 0;
  font-size: $font-size-xs;
  font-weight: 400;
  line-height: 1.45;
  color: var(--color-text-muted);
}

.program-results__headers {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: $spacing-sm;
  flex-shrink: 0;
  margin-bottom: $spacing-xs;
  padding-bottom: $spacing-xs;
  border-bottom: 1px solid var(--color-border);
}

.program-results__empty {
  flex: 1;
  min-height: 80px;
  padding: $spacing-sm 0;
  color: var(--color-text-muted);
  font-size: $font-size-xs;
  line-height: 1.5;
}

.program-results__empty-title {
  margin: 0 0 $spacing-sm 0;
  font-weight: 600;
  color: var(--color-text-secondary);
  font-size: $font-size-sm;
}

.program-results__empty-steps {
  margin: 0;
  padding-left: 1.15rem;

  li {
    margin-bottom: $spacing-xs;
  }
}

.program-results__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  @include scrollbar;
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.program-results__row {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1fr);
  gap: $spacing-sm;
  align-items: stretch;
  min-width: 0;
}

.program-results__cell {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.program-results__cell--program.program-results__cell--active .program-results__schedule-card {
  border-color: color-mix(in srgb, var(--color-accent) 45%, transparent);
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
  box-shadow: inset 3px 0 0 var(--color-accent);
}

.program-results__cell--program.program-results__cell--completed:not(.program-results__cell--active)
  .program-results__schedule-card {
  opacity: 0.55;
}

.program-results__schedule-card,
.program-results__result-card {
  flex: 1;
  min-height: 100%;
  min-width: 0;
  border-radius: $radius-panel-row;
  border: 1px solid var(--color-border-light);
  padding: $spacing-sm;
  background: color-mix(in srgb, var(--color-bg-tertiary) 35%, transparent);
  box-sizing: border-box;

  &--live {
    border-color: color-mix(in srgb, var(--color-accent) 40%, transparent);
    background: color-mix(in srgb, var(--color-accent) 6%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-accent) 12%, transparent);
  }
}

.program-results__card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: $spacing-xs;
  margin-bottom: $spacing-sm;
  padding-bottom: $spacing-xs;
  border-bottom: 1px solid color-mix(in srgb, var(--color-border) 85%, transparent);
}

.program-results__card-title {
  margin: 0;
  font-size: $font-size-sm;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
}

.program-results__cell--active .program-results__card-title {
  color: var(--color-accent);
}

.program-results__card-title--live {
  color: var(--color-accent);
}

.program-results__live-rank {
  flex-shrink: 0;
  min-width: 1.35rem;
  font-size: $font-size-xs;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

.program-results__live-wait {
  margin: 0;
  padding: $spacing-sm $spacing-xs;
  font-size: $font-size-xs;
  color: var(--color-text-muted);
  line-height: 1.4;
}

.program-results__line-row--live-finish {
  align-items: center;

  .program-results__line-dot {
    margin-top: 0;
  }
}

.program-results__card-sep {
  margin: 0 0.35em;
  color: var(--color-text-muted);
  font-weight: 500;
}

.program-results__card-distance {
  color: var(--color-text-secondary);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  font-size: $font-size-xs;
}

.program-results__card-badges {
  flex-shrink: 0;
  display: flex;
  gap: 4px;
}

.program-results__pill {
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 3px 7px;
  border-radius: 999px;
  white-space: nowrap;

  &--live {
    background: color-mix(in srgb, var(--color-accent) 22%, transparent);
    color: var(--color-accent);
  }

  &--done {
    background: color-mix(in srgb, var(--color-text-muted) 20%, transparent);
    color: var(--color-text-secondary);
  }
}

.program-results__line-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.program-results__line-row {
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  min-width: 0;
  min-height: 28px;
  padding: 4px $spacing-xs;
  border-radius: $border-radius-sm;
  background: color-mix(in srgb, var(--color-bg-primary) 35%, transparent);
  border: 1px solid var(--color-border-light);
  box-sizing: border-box;

  &--program {
    align-items: flex-start;

    .program-results__line-dot {
      margin-top: 3px;
    }
  }

  &--results-side {
    background: color-mix(in srgb, var(--color-bg-primary) 50%, transparent);
    border-color: color-mix(in srgb, var(--color-border) 90%, transparent);
  }
}

.program-results__line-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.15),
    0 0 0 2px rgba(0, 0, 0, 0.25);
}

.program-results__line-text {
  flex: 1;
  min-width: 0;
  font-size: $font-size-xs;
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1.35;
  word-break: break-word;
  overflow-wrap: anywhere;

  &--results {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    min-width: 0;
    flex: 1;
    color: #ffffff;
    font-weight: 500;
  }
}

.program-results__result-name {
  flex: 1;
  min-width: 0;
  color: #ffffff;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.program-results__cell--results .program-results__live-rank {
  color: rgba(255, 255, 255, 0.88);
  font-weight: 700;
}

.program-results__medal {
  flex-shrink: 0;
  font-size: 1.05rem;
  line-height: 1;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
}

.program-results__result-placeholder {
  flex: 1;
  min-height: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: $spacing-xs;
  padding: $spacing-md $spacing-sm;
  border-radius: $radius-panel-row;
  border: 1px dashed color-mix(in srgb, var(--color-border) 85%, transparent);
  background: color-mix(in srgb, var(--color-bg-primary) 20%, transparent);
  box-sizing: border-box;
  text-align: center;

  &--muted {
    opacity: 0.45;
    min-height: 4rem;
  }
}

.program-results__placeholder-label {
  font-size: $font-size-xs;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
}

.program-results__placeholder-hint {
  font-size: 0.65rem;
  color: var(--color-text-muted);
  line-height: 1.35;
  max-width: 12rem;
}

@include respond-to($breakpoint-md) {
  .program-results__row {
    grid-template-columns: minmax(0, 1fr);
  }

  .program-results__headers {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

<style lang="scss">
html[data-theme='light'] {
  .program-results__line-text--results {
    color: var(--color-text-primary);
  }

  .program-results__result-name {
    color: var(--color-text-primary);
  }

  .program-results__cell--results .program-results__live-rank {
    color: var(--color-text-secondary);
  }
}
</style>
