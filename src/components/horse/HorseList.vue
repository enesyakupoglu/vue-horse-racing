<template>
  <div class="horse-list">
    <div v-if="horses.length === 0" class="horse-list__empty">
      <p class="horse-list__empty-title">Loading the stable…</p>
      <p class="horse-list__empty-text">
        Horses appear here as soon as the app loads. If nothing shows up, refresh the page.
      </p>
    </div>
    <div v-else class="horse-list__body">
      <ConditionLegend class="horse-list__legend" />
      <div class="horse-list__grid">
        <HorseCard v-for="horse in horses" :key="horse.id" :horse="horse" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import HorseCard from './HorseCard.vue'
import ConditionLegend from '@/components/ui/ConditionLegend.vue'

const store = useStore()
const horses = computed(() => store.getters['horses/allHorses'])
</script>

<style lang="scss" scoped>
.horse-list {
  flex: 1;
  min-width: 0;
  min-height: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &__body {
    display: flex;
    flex-direction: column;
    gap: $spacing-md;
    flex: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  &__grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: max-content;
    align-content: start;
    align-items: start;
    justify-items: stretch;
    gap: $spacing-sm;
    flex: 1;
    min-width: 0;
    min-height: 0;
    max-width: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    @include scrollbar;
  }

  &__legend {
    flex-shrink: 0;
  }

  &__empty {
    flex: 1;
    min-height: 72px;
    padding: $spacing-sm 0;
    color: var(--color-text-muted);
    font-size: $font-size-xs;
    line-height: 1.5;
  }

  &__empty-title {
    margin: 0 0 $spacing-xs 0;
    font-weight: 600;
    color: var(--color-text-secondary);
    font-size: $font-size-sm;
  }

  &__empty-text {
    margin: 0;
  }
}
</style>
