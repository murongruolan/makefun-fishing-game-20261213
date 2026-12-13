// A tide table is also the population model. The atlas and the hook use
// the same weights, so a promising window on the chart is worth travelling for.
export function feedingWindow(species, water, phase) {
  const distance = Math.abs(species.peak - phase.id)
  const peak = distance === 0
  const asleep = distance === 2 && species.rank > 0
  const lift = phase.rise * (species.family === 6 ? 0.25 : 1)
  const shelf = water.bottom - 1
  const depth = Math.min(shelf, Math.max(1, species.depth - lift))
  const radius = peak ? 5 : 3
  const low = Math.max(0, depth - radius)
  const high = Math.min(water.bottom, depth + radius)
  const frequency = [12, 8, 5, 3][species.rank]
  const activity = peak ? 3.8 : distance === 2 ? 0.24 : 1
  const weight = asleep ? 0 : frequency * activity
  return { species, low, high, depth, peak, weight }
}

export function population(fish, water, phase) {
  return fish
    .filter(entry => entry.home === water.id)
    .map(entry => feedingWindow(entry, water, phase))
    .sort((a, b) => b.weight - a.weight)
}

export function feedingBand(row) {
  if (!row.weight) return 'Resting'
  const min = Math.floor(row.low)
  const max = Math.ceil(row.high)
  return min + '–' + max + 'm'
}

export function biteOdds(row, rig, cast, phase) {
  if (!row.weight) return 0
  const { family, rank } = row.species
  const offshore = [4, 9, 13, 17][rank]
  if (cast.range < offshore) return 0
  const depth = cast.offer ?? cast.depth
  const gap = Math.max(0, row.low - depth, depth - row.high)
  if (gap > 4) return 0
  const match = rig.lure.families.includes(family)
  const predator = [1, 4, 6, 7].includes(family)
  const flick = cast.twitch > 0 && predator ? 3 : 1
  const current = phase.flow * (row.peak ? 1.3 : 0.9)
  const preference = row.depth<=6 ? [1.9,0.85,0.5] :
    row.depth<=24 ? [0.8,1.9,1] : [0.6,0.86,2.1]
  const rhythm = preference[cast.cadence ?? 0]
  return row.weight * current * flick * rhythm * (match ? 2.4 : 0.65) / (1 + gap)
}

export function chooseBite(rows, rig, cast, phase, roll) {
  const chances = rows.map(row => biteOdds(row, rig, cast, phase))
  const total = chances.reduce((sum, chance) => sum + chance, 0)
  let cursor = roll * total
  for (let i = 0; i < chances.length; i++) {
    cursor -= chances[i]
    if (cursor < 0) return rows[i].species
  }
  return null
}
