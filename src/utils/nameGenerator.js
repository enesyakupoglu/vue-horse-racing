// Stable order: id N always gets HORSE_NAMES[N-1].
const HORSE_NAMES = [
  'Northern Vanguard',
  'Silver Meridian',
  'Crimson Runner',
  'Royal Prospect',
  'Autumn Eclipse',
  'Coastal Crown',
  'Midnight Marauder',
  'Summit Pursuit',
  'Desert Regent',
  'Velvet Thunder',
  'Iron Valiance',
  'Sapphire Chase',
  'Highland Falcon',
  'Golden Ledger',
  'Noble Conquest',
  'Pacific Strider',
  'Oakwood Pride',
  'Starlit Harbor',
  'Briar Fortune',
  'Winter Edge',
]

export function getHorseName(index) {
  return HORSE_NAMES[index % HORSE_NAMES.length]
}

export default HORSE_NAMES
