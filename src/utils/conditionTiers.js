export const CONDITION_TIER_LEGEND = [
  { min: 1, max: 39, label: 'Poor', color: '#e74c3c' },
  { min: 40, max: 59, label: 'Average', color: '#f39c12' },
  { min: 60, max: 79, label: 'Good', color: '#2ecc71' },
  { min: 80, max: 100, label: 'Excellent', color: '#22c55e' },
]

export function getConditionTierColor(value) {
  if (value >= 80) return '#22c55e'
  if (value >= 60) return '#2ecc71'
  if (value >= 40) return '#f39c12'
  return '#e74c3c'
}
