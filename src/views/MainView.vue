<template>
  <div class="app-layout">
    <header class="app-header">
      <h1 class="app-title">{{ t('appTitle') }}</h1>
      <AppToolbar />
    </header>

    <main class="app-main">
      <div class="app-dashboard">
        <section class="panel panel--horses panel--dash panel--enter">
          <h2 class="panel__title">{{ t('horsesTitle') }}</h2>
          <p class="panel__subtitle">
            {{ t('horsesSubtitle', { n: totalHorses }) }}
          </p>
          <HorseList />
        </section>

        <section class="panel panel--track panel--dash panel--enter">
          <div class="panel__header">
            <h2 class="panel__title">{{ t('raceTrackTitle') }}</h2>
            <RaceControls />
          </div>
          <p class="panel__subtitle panel__subtitle--flush">
            {{ t('raceTrackSubtitle') }}
          </p>
          <RaceTrack />
        </section>

        <section class="panel panel--program-results panel--dash panel--enter">
          <ProgramResultsPanel />
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useStore } from 'vuex'
import { onMounted } from 'vue'
import { TOTAL_HORSES } from '@/constants'
import HorseList from '@/components/horse/HorseList.vue'
import RaceControls from '@/components/controls/RaceControls.vue'
import RaceTrack from '@/components/race/RaceTrack.vue'
import ProgramResultsPanel from '@/components/race/ProgramResultsPanel.vue'
import AppToolbar from '@/components/ui/AppToolbar.vue'
import { useUiPreferences } from '@/composables/useUiPreferences'
import { useAppCopy } from '@/composables/useAppCopy'

const store = useStore()
const { initPreferences } = useUiPreferences()
const { t } = useAppCopy()

const totalHorses = TOTAL_HORSES

onMounted(() => {
  initPreferences()
  store.dispatch('horses/generateHorses')
})
</script>

<style lang="scss" scoped>
.app-layout {
  min-height: 100vh;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
}

.app-header {
  @include flex-between;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-sm $spacing-lg;
  background: color-mix(in srgb, var(--color-bg-secondary) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
  box-sizing: border-box;
  width: 100%;
  flex-shrink: 0;

  @include respond-to($breakpoint-md) {
    padding: $spacing-sm $spacing-md;
  }
}

.app-title {
  font-size: $font-size-lg;
  font-weight: 700;
  color: var(--color-accent);
  letter-spacing: -0.5px;
  flex-shrink: 0;
  min-width: 0;
}

.app-main {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: $spacing-md $spacing-lg;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;

  @include respond-to($breakpoint-md) {
    padding: $spacing-sm $spacing-md;
  }
}

.panel {
  @include card;

  &__title {
    font-size: $font-size-xs;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--color-text-secondary);
    margin: 0 0 $spacing-xs 0;
  }

  &__subtitle {
    margin: 0 0 $spacing-sm 0;
    font-size: $font-size-xs;
    font-weight: 400;
    line-height: 1.45;
    color: var(--color-text-muted);
    text-transform: none;
    letter-spacing: normal;

    &--flush {
      margin-top: calc(-1 * #{$spacing-xs});
    }
  }
}

.panel__header {
  @include flex-between;
  margin-bottom: $spacing-xs;
  flex-wrap: wrap;
  gap: $spacing-xs;

  .panel__title {
    margin-bottom: 0;
  }
}

.app-dashboard {
  flex: 1;
  min-height: 0;
  min-width: 0;
  width: 100%;
  max-width: 100%;
  display: grid;
  gap: $spacing-sm;
  grid-template-columns: minmax(0, 1fr);
  align-items: stretch;

  @include respond-from($breakpoint-md + 1px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto auto;

    .panel--horses {
      grid-column: 1;
      grid-row: 1;
    }

    .panel--track {
      grid-column: 2;
      grid-row: 1;
    }

    .panel--program-results {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }

  @include respond-from($breakpoint-xl + 1px) {
    grid-template-columns:
      minmax(0, 1fr)
      minmax(0, 2.35fr)
      minmax(0, 1.9fr);
    grid-template-rows: minmax(0, 1fr);

    .panel--horses {
      grid-column: 1;
      grid-row: 1;
    }

    .panel--track {
      grid-column: 2;
      grid-row: 1;
    }

    .panel--program-results {
      grid-column: 3;
      grid-row: 1;
    }
  }
}

.panel--dash {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  > .panel__title {
    flex-shrink: 0;
  }

  > .panel__subtitle {
    flex-shrink: 0;
  }

  > .panel__header {
    flex-shrink: 0;
  }
}

.panel--track {
  min-width: 0;
}

.panel--horses {
  min-width: 0;
  max-width: 100%;

  > .panel__title {
    margin-bottom: $spacing-xs;
  }

  > .panel__subtitle {
    margin-bottom: $spacing-md;
  }
}

.panel--enter {
  animation: panel-enter 0.55s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}

.panel--horses.panel--enter {
  animation-delay: 0.05s;
}

.panel--track.panel--enter {
  animation-delay: 0.12s;
}

.panel--program-results.panel--enter {
  animation-delay: 0.2s;
}

@keyframes panel-enter {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
