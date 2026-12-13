// All distances in metres; the spool rating is in kilograms of load.
// A rig is derived rather than saved, including for previews in the shop.
export function rigStats(items, equipped) {
  const [rod, reel, lure, boat] = equipped.map(id => items[id])
  const reach = rod.reach + boat.range
  const [min, max] = lure.band
  const strength = reel.test
  const cushion = rod.flex + reel.stretch
  const takeUp = reel.speed
  const sight = boat.sonar
  return {
    rod, reel, lure, boat,
    reach, min, max, strength,
    cushion, takeUp, sight
  }
}

export function castRange(rig, power) {
  const fraction = Math.max(0, Math.min(1, power))
  return Math.round(4 + fraction * (rig.reach - 4))
}

export function targetDepth(rig, bottom, trim) {
  const ceiling = Math.min(bottom - 0.5, rig.max)
  const floor = Math.min(ceiling, rig.min)
  return floor + (ceiling - floor) * Math.max(0, Math.min(1, trim))
}

export function dragAdvice(rig,kg,drag) {
  const curve = dragCurve(rig,kg,drag)
  const projected = curve.base+10*curve.surge
  if (projected > 78) {
    return drag > 0 ? 'Ease drag [Q]' : 'Fit a stronger line'
  }
  if (projected < 45) return 'Raise drag [E]'
  return 'Reel [R] at 45-78%'
}

export function sinkStep(rig, cast, delta, bottom) {
  const target = targetDepth(rig, bottom, cast.trim)
  const rate = 3 + rig.max * 0.32
  const shift = (cast.twitch > 0 ? Math.max(0, target - 3) : target) - cast.depth
  cast.depth += Math.sign(shift) * Math.min(Math.abs(shift), delta * rate)
  cast.twitch = Math.max(0, cast.twitch - delta)
}

export function dragCurve(rig, kg, drag) {
  // Past the spool's safe load the brake bites progressively harder.
  const brake = Math.max(0, Math.min(1, drag))
  const load = kg / rig.strength
  const strain = Math.max(0, load - 1)
  const base = 26 + brake * 36 + Math.min(12, load * 8)
  const shock = strain * strain * (6 + brake * 20)
  const spring = 1 - rig.cushion * 0.46
  return {
    base: base + shock,
    surge: spring * (1 + load * 0.28),
    speed: rig.takeUp * (0.55 + brake)
  }
}
