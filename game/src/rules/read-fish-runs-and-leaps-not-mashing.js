export const tells = {
  left: ['DARTING LEFT', 'LEAN RIGHT [D]'],
  right: ['DARTING RIGHT', 'LEAN LEFT [A]'],
  dive: ['SURGING DEEP!', 'LIFT ROD [W] & EASE DRAG'],
  leap: ['AERIAL LEAP', 'SLACK [SPACE]'],
  shake: ['HEAD-SHAKE', 'SLACK [SPACE]'],
  glide: ['TIRED GLIDE', 'REEL [R] AT 45-78%']
}

export function readMove(move, keys) {
  switch (move) {
    case 'left': return keys.d && !keys.a
    case 'right': return keys.a && !keys.d
    case 'dive': return keys.w
    case 'glide': return keys.reel && !keys.slack
    default: return keys.slack && !keys.reel
  }
}

export function sweetSpot(value) {
  return value >= 45 && value <= 78
}

export function lineState(tension) {
  if (tension >= 100) return 'broken'
  if (tension > 78) return 'critical'
  if (sweetSpot(tension)) return 'sweet'
  return 'slack'
}

export function playFish(f, keys, curve, dt) {
  const danger = f.move === 'leap' || f.move === 'shake'
  const recover = f.move === 'glide'
  const correct = readMove(f.move, keys)
  const grace = f.elapsed < 0.38
  const hauling = keys.reel && !keys.slack
  const force = correct || recover || grace ? 0 : (danger ? 67 : 53)
  const pull = hauling ? (recover ? 10 : danger && !grace ? 91 : 40) : 0
  const response = keys.slack ? -29 : 0
  const target = curve.base + response + (force + pull) * curve.surge
  const speed = danger && hauling && !grace ? 5 : 2.2
  f.tension += (target - f.tension) * (1 - Math.exp(-speed * dt))
  f.elapsed += dt
  f.age += dt
  if (f.tension >= 100) {
    f.tension = 100
    return 'snap'
  }
  // Holding slack through a whole run sheds the hook even on light tackle.
  if (f.tension < 24 && !danger) f.loose = (f.loose || 0) + dt
  else f.loose = 0
  if (f.loose > 2.1) return 'loose'
  if (recover && correct && sweetSpot(f.tension)) {
    f.stamina = Math.max(0, f.stamina - dt * curve.speed * 12)
    f.range = Math.max(0, f.range - dt * curve.speed * 6)
  } else if (!recover && correct && !hauling) {
    f.stamina = Math.max(0, f.stamina - dt * 2)
  }
  if (f.range === 0 && f.stamina === 0) return 'land'
  if (f.age > 90 || f.elapsed > 1.35 && f.move === 'dive' && !correct) {
    return 'escape'
  }
  return 'fight'
}
