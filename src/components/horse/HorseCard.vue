<template>
  <div
    class="horse-card"
    :style="{ '--horse-color': horse.color }"
    :aria-label="`${horse.name}, horse ${horse.id}`"
  >
    <div class="horse-card__leading">
      <span class="horse-card__color" aria-hidden="true" />
      <span class="horse-card__id">{{ horse.id }}</span>
    </div>
    <span class="horse-card__name">{{ horse.name }}</span>
    <div class="horse-card__condition-row">
      <span
        class="horse-card__condition-label"
        title="Form / condition score (1–100)"
      >Form</span>
      <div class="horse-card__bar">
        <ConditionBar :value="horse.condition" />
      </div>
    </div>
  </div>
</template>

<script setup>
import ConditionBar from '@/components/ui/ConditionBar.vue'

defineProps({
  horse: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped>
$card-gap: $spacing-sm;
$leading-inner-gap: $spacing-xs;

.horse-card {
  --horse-color: var(--color-text-muted);
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  gap: $card-gap;
  align-items: center;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  height: fit-content;
  align-self: start;
  justify-self: stretch;
  padding: $card-gap;
  border-radius: $border-radius-sm;
  border-left: 3px solid var(--horse-color);
  background: var(--color-bg-secondary);
  transition: background $transition-fast, border-color $transition-fast;
  box-sizing: border-box;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: $card-gap;
    bottom: $card-gap;
    right: $card-gap;
    left: auto;
    width: clamp(36px, 24%, 52px);
    background-color: var(--horse-color);
    opacity: 0.11;
    -webkit-mask-image: url('/speed.png');
    mask-image: url('/speed.png');
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    pointer-events: none;
    z-index: 0;
    filter: saturate(0.85);
  }

  &:hover {
    background: var(--color-bg-tertiary);

    &::before {
      opacity: 0.14;
    }
  }

  > * {
    position: relative;
    z-index: 1;
  }

  &__leading {
    grid-row: 1;
    grid-column: 1;
    display: flex;
    align-items: center;
    gap: $leading-inner-gap;
    min-width: 0;
  }

  &__color {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    flex-shrink: 0;
    background-color: var(--horse-color);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.22),
      0 0 0 2px rgba(0, 0, 0, 0.35);
  }

  &__id {
    flex-shrink: 0;
    min-width: 2ch;
    font-size: $font-size-xs;
    line-height: 1;
    color: var(--color-text-muted);
    font-variant-numeric: tabular-nums;
    text-align: right;
  }

  &__name {
    grid-row: 1;
    grid-column: 2;
    align-self: center;
    margin: 0;
    font-size: $font-size-sm;
    font-weight: 500;
    line-height: 1.35;
    min-width: 0;
    word-break: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
  }

  &__condition-row {
    grid-row: 2;
    grid-column: 2;
    display: flex;
    align-items: center;
    gap: $card-gap;
    min-width: 0;
    min-height: 1.25rem;
  }

  &__condition-label {
    flex-shrink: 0;
    font-size: $font-size-xs;
    line-height: 1;
    color: var(--color-text-secondary);
    font-weight: 500;
  }

  &__bar {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    overflow: hidden;
  }
}
</style>
