// One hex per horse index (20 distinct hues).
const HORSE_COLORS = [
  '#FF3B30',
  '#FF8A00',
  '#FFD60A',
  '#C4E538',
  '#30D158',
  '#00D1B2',
  '#00E5FF',
  '#2F9BF0',
  '#5F6EE8',
  '#845EF7',
  '#BE4BDB',
  '#F03CE5',
  '#FF6B9D',
  '#FF6F61',
  '#D97706',
  '#65A30D',
  '#0D9488',
  '#0891B2',
  '#4338CA',
  '#A3E635',
]

export function getHorseColor(index) {
  return HORSE_COLORS[index % HORSE_COLORS.length]
}

export default HORSE_COLORS
