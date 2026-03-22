<template>
  <div
    class="horse-lane"
    :class="{
      'horse-lane--finished': finishPosition,
      'horse-lane--empty': !hasHorse,
    }"
    :aria-label="ariaLabel"
  >
    <div
      class="horse-lane__index"
      :title="`Starting gate / lane ${laneNumber}`"
    >
      <span class="horse-lane__index-label">Lane</span>
      <span class="horse-lane__index-num">{{ laneNumber }}</span>
    </div>

    <div class="horse-lane__info">
      <span
        class="horse-lane__color"
        :class="{ 'horse-lane__color--placeholder': !hasHorse }"
        :style="{ backgroundColor: displayColor }"
        aria-hidden="true"
      />
      <span class="horse-lane__name">{{ displayName }}</span>
    </div>

    <div class="horse-lane__track-shell">
      <div class="horse-lane__track-rail">
        <div
          class="horse-lane__track"
          :style="trackCssVars"
        >
          <div class="horse-lane__track-bezel" aria-hidden="true" />
          <div class="horse-lane__track-surface" aria-hidden="true" />
          <div class="horse-lane__track-scan" aria-hidden="true" />
          <div class="horse-lane__track-ticks" aria-hidden="true" />
          <div class="horse-lane__track-progress" aria-hidden="true" />
          <div class="horse-lane__track-sheen" aria-hidden="true" />
          <div class="horse-lane__runner" :style="runnerStyle">
            <span
              class="horse-lane__runner-icon"
              :style="{ backgroundColor: displayColor }"
              aria-hidden="true"
            />
          </div>
        </div>

        <div
          class="horse-lane__finish"
          role="img"
          aria-label="Checkered finish line"
          title="Finish line"
        >
          <span class="horse-lane__finish-glow" aria-hidden="true" />
          <span class="horse-lane__finish-pattern" aria-hidden="true" />
        </div>
      </div>
    </div>

    <div class="horse-lane__position">
      <span
        v-if="finishPosition"
        class="horse-lane__badge"
        :class="badgeClass"
      >
        {{ finishPosition }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  laneNumber: {
    type: Number,
    required: true,
    validator: (n) => n >= 1 && n <= 10,
  },
  horse: {
    type: Object,
    default: null,
  },
  progress: {
    type: Number,
    default: 0,
  },
  finishPosition: {
    type: Number,
    default: null,
  },
})

const RUNNER_ICON_PX = 22

const PLACEHOLDER_COLOR = 'rgba(100, 116, 139, 0.45)'

const hasHorse = computed(
  () => props.horse != null && props.horse.name != null && props.horse.color != null,
)

const displayName = computed(() => (hasHorse.value ? props.horse.name : '—'))

const displayColor = computed(() =>
  hasHorse.value ? props.horse.color : PLACEHOLDER_COLOR,
)

const ariaLabel = computed(() =>
  hasHorse.value
    ? `Lane ${props.laneNumber}, ${props.horse.name}`
    : `Lane ${props.laneNumber}, empty — generate program to assign a horse`,
)

const clampedProgress = computed(() => Math.min(props.progress, 100))

const trackCssVars = computed(() => ({
  '--lane-progress': `${clampedProgress.value}%`,
  '--lane-accent': displayColor.value,
}))

const runnerStyle = computed(() => ({
  left: `clamp(0px, calc(${clampedProgress.value}% - ${(clampedProgress.value / 100) * RUNNER_ICON_PX}px), calc(100% - ${RUNNER_ICON_PX}px))`,
}))

const badgeClass = computed(() => {
  if (props.finishPosition === 1) return 'horse-lane__badge--gold'
  if (props.finishPosition === 2) return 'horse-lane__badge--silver'
  if (props.finishPosition === 3) return 'horse-lane__badge--bronze'
  return ''
})
</script>

<style lang="scss" scoped>
.horse-lane {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  min-height: $track-lane-height;
  padding: $spacing-xs $spacing-sm;
  border-radius: $border-radius-sm;
  border: 1px solid transparent;
  transition:
    background $transition-fast,
    border-color $transition-fast;

  &:nth-child(even) {
    background: rgba(255, 255, 255, 0.02);
  }

  &:hover {
    border-color: rgba(255, 255, 255, 0.06);
    background: rgba(255, 255, 255, 0.03);

    .horse-lane__track-rail {
      border-color: rgba(255, 255, 255, 0.16);
      box-shadow:
        0 1px 0 rgba(255, 255, 255, 0.08) inset,
        0 14px 32px rgba(0, 0, 0, 0.5),
        0 0 0 1px rgba(0, 0, 0, 0.35) inset,
        0 0 28px rgba(74, 222, 128, 0.06);
    }
  }

  &--finished {
    .horse-lane__name {
      color: var(--color-text-primary);
    }
  }

  &__index {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: $track-lane-index-width;
    min-height: 34px;
    padding: $spacing-xs 2px;
    border-radius: $border-radius-sm;
    background: linear-gradient(180deg, #2a3544 0%, #1e2836 100%);
    border: 1px solid var(--color-border);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }

  &__index-label {
    font-size: 0.5625rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    line-height: 1;
  }

  &__index-num {
    margin-top: 2px;
    font-size: $font-size-sm;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    line-height: 1;
    color: var(--color-text-primary);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
  }

  &__info {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    flex: 0 0 $track-lane-name-width;
    width: $track-lane-name-width;
    min-width: $track-lane-name-width;
    max-width: $track-lane-name-width;
    overflow: hidden;
  }

  &__color {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.2),
      0 0 0 2px rgba(0, 0, 0, 0.35);

    &--placeholder {
      box-shadow:
        0 0 0 1px rgba(255, 255, 255, 0.08),
        0 0 0 2px rgba(0, 0, 0, 0.25);
    }
  }

  &__name {
    flex: 1;
    min-width: 0;
    font-size: $font-size-xs;
    color: var(--color-text-secondary);
    @include truncate;
  }

  &--empty {
    .horse-lane__name {
      color: var(--color-text-muted);
      font-style: italic;
    }

    .horse-lane__runner-icon {
      opacity: 0.5;
    }
  }

  &__track-shell {
    flex: 1;
    display: flex;
    align-items: center;
    min-width: 0;
  }

  &__track-rail {
    flex: 1;
    display: flex;
    align-items: stretch;
    min-width: 0;
    padding: 2px;
    gap: 0;
    border-radius: 8px;
    background:
      linear-gradient(
        145deg,
        rgba(56, 189, 248, 0.14) 0%,
        rgba(15, 23, 35, 0.92) 38%,
        rgba(74, 222, 128, 0.1) 100%
      );
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.06) inset,
      0 12px 28px rgba(0, 0, 0, 0.45),
      0 0 0 1px rgba(0, 0, 0, 0.35) inset;
  }

  &__track {
    --lane-progress: 0%;
    --lane-accent: var(--color-accent);
    flex: 1;
    position: relative;
    min-width: 0;
    height: 30px;
    border-radius: 6px 0 0 6px;
    overflow: hidden;
    isolation: isolate;
    border: 1px solid rgba(0, 0, 0, 0.55);
    border-right: none;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.09),
      inset 0 -8px 20px rgba(0, 0, 0, 0.42);
  }

  &__track-bezel {
    position: absolute;
    inset: 0;
    z-index: 0;
    border-radius: inherit;
    box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.04),
      inset 0 18px 32px rgba(255, 255, 255, 0.03);
    pointer-events: none;
  }

  &__track-surface {
    position: absolute;
    inset: 0;
    z-index: 0;
    background:
      radial-gradient(
        120% 80% at 10% 0%,
        rgba(45, 212, 191, 0.12) 0%,
        transparent 55%
      ),
      linear-gradient(
        185deg,
        rgba(30, 58, 48, 0.95) 0%,
        rgba(12, 26, 22, 1) 48%,
        rgba(6, 14, 12, 1) 100%
      ),
      repeating-linear-gradient(
        90deg,
        transparent 0,
        transparent calc(25% - 1px),
        rgba(255, 255, 255, 0.045) calc(25% - 1px),
        rgba(255, 255, 255, 0.045) 25%
      );
    pointer-events: none;
  }

  &__track-scan {
    position: absolute;
    inset: 0;
    z-index: 1;
    opacity: 0.22;
    background: repeating-linear-gradient(
      90deg,
      transparent 0,
      transparent 7px,
      rgba(255, 255, 255, 0.03) 7px,
      rgba(255, 255, 255, 0.03) 8px
    );
    background-size: 200% 100%;
    animation: horse-lane-scan 9s linear infinite;
    pointer-events: none;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
      opacity: 0.12;
    }
  }

  &__track-ticks {
    position: absolute;
    inset: 0;
    z-index: 1;
    background-image:
      linear-gradient(
        90deg,
        rgba(255, 255, 255, 0.14) 0,
        rgba(255, 255, 255, 0.14) 1px,
        transparent 1px,
        transparent 100%
      ),
      linear-gradient(
        90deg,
        transparent calc(25% - 1px),
        rgba(255, 255, 255, 0.1) calc(25% - 1px),
        rgba(255, 255, 255, 0.1) 25%,
        transparent 25%
      ),
      linear-gradient(
        90deg,
        transparent calc(50% - 1px),
        rgba(255, 255, 255, 0.12) calc(50% - 1px),
        rgba(255, 255, 255, 0.12) 50%,
        transparent 50%
      ),
      linear-gradient(
        90deg,
        transparent calc(75% - 1px),
        rgba(255, 255, 255, 0.1) calc(75% - 1px),
        rgba(255, 255, 255, 0.1) 75%,
        transparent 75%
      );
    background-repeat: no-repeat;
    background-size:
      100% 35%,
      100% 28%,
      100% 28%,
      100% 28%;
    background-position:
      left bottom,
      left bottom,
      left bottom,
      left bottom;
    pointer-events: none;
  }

  &__track-progress {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 1;
    width: var(--lane-progress);
    max-width: 100%;
    pointer-events: none;
    transition: width 80ms linear;
    background: linear-gradient(
      90deg,
      transparent 0%,
      color-mix(in srgb, var(--lane-accent) 18%, transparent) 42%,
      color-mix(in srgb, var(--lane-accent) 32%, transparent) 100%
    );
    box-shadow:
      inset -1px 0 12px color-mix(in srgb, var(--lane-accent) 35%, transparent),
      0 0 24px color-mix(in srgb, var(--lane-accent) 15%, transparent);
  }

  &__track-sheen {
    position: absolute;
    inset: -40% -30%;
    z-index: 3;
    background: linear-gradient(
      105deg,
      transparent 35%,
      rgba(255, 255, 255, 0.07) 48%,
      transparent 62%
    );
    animation: horse-lane-sheen 6.5s ease-in-out infinite;
    pointer-events: none;
    mix-blend-mode: overlay;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
      opacity: 0.35;
      inset: 0;
    }
  }

  &__runner {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    transition: left 80ms linear;
    will-change: left;
    z-index: 4;
  }

  &__runner-icon {
    display: block;
    width: 22px;
    height: 22px;
    -webkit-mask-image: url('/speed.png');
    mask-image: url('/speed.png');
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    filter:
      drop-shadow(0 0 6px color-mix(in srgb, var(--lane-accent) 55%, transparent))
      drop-shadow(0 2px 3px rgba(0, 0, 0, 0.65));
  }

  &__finish {
    position: relative;
    flex-shrink: 0;
    width: 18px;
    align-self: stretch;
    min-height: 30px;
    margin: 0;
    border-radius: 0 6px 6px 0;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-left: 3px solid var(--color-accent);
    box-shadow:
      4px 0 18px rgba(0, 0, 0, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.12);
  }

  &__finish-glow {
    position: absolute;
    inset: 0;
    z-index: 0;
    background: linear-gradient(
      90deg,
      rgba(74, 222, 128, 0.35) 0%,
      transparent 65%
    );
    pointer-events: none;
  }

  &__finish-pattern {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: repeating-linear-gradient(
      -40deg,
      rgba(248, 250, 252, 0.96) 0 4px,
      rgba(15, 23, 35, 0.97) 4px 8px
    );
    mix-blend-mode: normal;
    pointer-events: none;
  }

  &__position {
    flex: 0 0 $track-lane-badge-width;
    width: $track-lane-badge-width;
    min-width: $track-lane-badge-width;
    max-width: $track-lane-badge-width;
    text-align: center;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    font-size: 0.65rem;
    font-weight: 700;
    background: var(--color-bg-tertiary);
    color: var(--color-text-secondary);
    border: 1px solid var(--color-border);

    &--gold {
      background: #f59e0b;
      color: var(--color-bg-primary);
      border-color: rgba(0, 0, 0, 0.2);
    }

    &--silver {
      background: #94a3b8;
      color: var(--color-bg-primary);
      border-color: rgba(0, 0, 0, 0.2);
    }

    &--bronze {
      background: #cd7f32;
      color: var(--color-bg-primary);
      border-color: rgba(0, 0, 0, 0.2);
    }
  }
}

@keyframes horse-lane-scan {
  0% {
    background-position: 0% 0;
  }

  100% {
    background-position: 100% 0;
  }
}

@keyframes horse-lane-sheen {
  0%,
  100% {
    transform: translateX(-18%);
    opacity: 0.35;
  }

  50% {
    transform: translateX(18%);
    opacity: 0.85;
  }
}
</style>
