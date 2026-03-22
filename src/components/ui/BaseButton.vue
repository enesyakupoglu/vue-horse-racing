<template>
  <button
    class="base-btn"
    :class="[`base-btn--${variant}`, { 'base-btn--disabled': disabled }]"
    type="button"
    :disabled="disabled"
    :title="disabled && disabledHint ? disabledHint : undefined"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'danger'].includes(v),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  disabledHint: {
    type: String,
    default: '',
  },
})

defineEmits(['click'])
</script>

<style lang="scss" scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  padding: $spacing-sm $spacing-lg;
  border-radius: $border-radius-sm;
  font-weight: 600;
  font-size: $font-size-sm;
  transition: all $transition-fast;
  cursor: pointer;

  &--primary {
    background: var(--color-accent);
    color: var(--color-text-on-accent);

    &:hover:not(:disabled) {
      background: var(--color-accent-hover);
    }
  }

  &--secondary {
    background: var(--color-bg-tertiary);
    color: var(--color-text-primary);
    border: 1px solid var(--color-border);

    &:hover:not(:disabled) {
      background: color-mix(
        in srgb,
        var(--color-bg-tertiary) 88%,
        var(--color-text-primary)
      );
    }
  }

  &--danger {
    background: var(--color-danger);
    color: white;

    &:hover:not(:disabled) {
      background: color-mix(in srgb, var(--color-danger) 88%, black);
    }
  }

  &--disabled,
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
