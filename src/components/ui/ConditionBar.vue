<template>
  <div class="condition-bar" :aria-label="`Form ${value} percent`">
    <div class="condition-bar__track" role="presentation">
      <div
        class="condition-bar__fill"
        :style="{ width: value + '%', backgroundColor: fillColor }"
      />
    </div>
    <span class="condition-bar__value" :style="{ color: fillColor }">
      {{ value }}%
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getConditionTierColor } from '@/utils/conditionTiers'

const props = defineProps({
  value: {
    type: Number,
    required: true,
    validator: (v) => v >= 0 && v <= 100,
  },
})

const fillColor = computed(() => getConditionTierColor(props.value))
</script>

<style lang="scss" scoped>
.condition-bar {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: $spacing-sm;
  width: 100%;
  min-width: 0;
  font-size: $font-size-xs;
  line-height: 1;

  &__track {
    flex: 1 1 0;
    min-width: 0;
    align-self: center;
    height: 8px;
    background: var(--color-bg-tertiary);
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 0 0 1px var(--color-border);
    transform: translateY(0.14em);
  }

  &__fill {
    height: 100%;
    border-radius: 3px;
    transition: width $transition-base;
  }

  &__value {
    flex-shrink: 0;
    align-self: center;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: $font-size-xs;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    min-width: 2.75rem;
    text-align: center;
    line-height: 1;
  }
}
</style>
