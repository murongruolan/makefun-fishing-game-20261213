// Each pair of attacks opens a retrieve window. The first tell reflects
// anatomy. Every family has a different sequence before the next glide.
const rhythms = [
  ['leap','left','shake','right'],
  ['dive','leap','right','shake'],
  ['right','shake','left','dive'],
  ['dive','left','shake','dive'],
  ['shake','right','dive','left'],
  ['left','dive','shake','right'],
  ['shake','dive','right','dive'],
  ['right','left','leap','shake']
]

export function behavior(f, step) {
  if (step%3 === 2) return 'glide'
  const strike = step - Math.floor(step/3)
  const rhythm = rhythms[f.fish.family]
  return rhythm[strike%rhythm.length]
}

export function duration(f) {
  if (f.move === 'glide') return 3.4 - 0.24*f.fish.rank
  return 1.65 + (f.move === 'dive' ? 0.32 : 0)
}

export function nextMove(f) {
  f.step++
  f.move = behavior(f,f.step)
  f.elapsed = 0
}

export function hook(fish, kg, range, depth) {
  const capacity = 28 + fish.rank*12 + Math.min(32,kg)
  const f = {
    fish,
    kg,
    range,
    depth,
    initial: range,
    stamina: capacity,
    capacity,
    tension: 52,
    age: 0,
    step: 0,
    elapsed: 0
  }
  f.move = behavior(f,0)
  return f
}

export function warning(f) {
  const ahead = duration(f) - f.elapsed
  return ahead < 0.62 ? behavior(f,f.step+1) : ''
}

export function effort(f) {
  // Keep a weak tail beat visible until the last retrieve.
  const remaining = Math.min(1,f.stamina/f.capacity)
  if (remaining <= 0) return 0
  return Math.max(0.23,Math.sqrt(remaining))
}
