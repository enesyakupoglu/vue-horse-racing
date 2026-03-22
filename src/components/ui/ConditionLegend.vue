<template>
  <div class="condition-legend" role="note" aria-label="Form score color guide">
    <p class="condition-legend__title">{{ t('formScaleTitle') }}</p>
    <ul class="condition-legend__list">
      <li
        v-for="tier in CONDITION_TIER_LEGEND"
        :key="tier.label"
        class="condition-legend__item"
      >
        <span
          class="condition-legend__swatch"
          :style="{ backgroundColor: tier.color }"
          aria-hidden="true"
        />
        <span class="condition-legend__label">{{ tier.label }}</span>
        <span class="condition-legend__range">{{ tier.min }}–{{ tier.max }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { CONDITION_TIER_LEGEND } from '@/utils/conditionTiers'
import { useAppCopy } from '@/composables/useAppCopy'

const { t } = useAppCopy()
</script>

<style lang="scss" scoped>
.condition-legend {
  margin: 0;
  padding: 0 0 $spacing-sm 0;
  border: none;
  border-bottom: 1px solid var(--color-border-light);

  &__title {
    font-size: $font-size-xs;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--color-text-secondary);
    margin: 0 0 $spacing-sm 0;
    line-height: 1.3;
  }

  &__list {
    display: flex;
    flex-wrap: nowrap;
    align-items: stretch;
    justify-content: space-between;
    gap: $spacing-xs;
    width: 100%;
    min-width: 0;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__item {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 4px;
    font-size: $font-size-xs;
    color: var(--color-text-secondary);
  }

  &__swatch {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 1px solid var(--color-border);
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.2);
  }

  &__label {
    font-weight: 600;
    color: var(--color-text-primary);
    font-size: 0.625rem;
    line-height: 1.15;
    max-width: 100%;
    word-break: break-word;
    hyphens: auto;
  }

  &__range {
    font-size: 9px;
    line-height: 1.2;
    color: var(--color-text-muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
}
</style>
