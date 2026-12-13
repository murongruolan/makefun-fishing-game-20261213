import { clearLine, report } from '../state/voyage.js'

export const nibbleTime = 0.56

export function takeBait(s,fish) {
  s.cast.fish = fish
  s.cast.timer = 0
  s.mode = 'nibble'
  s.notice = 0
  s.sound.cue('tap')
}

export function perfectHookset(s) {
  if (s.mode !== 'bite') return false
  const elapsed = s.cast.timer
  return elapsed >= 0.12 && elapsed <= 0.6
}

export function strikeWindow(s,dt) {
  const c = s.cast
  c.timer += dt
  if (s.mode === 'nibble') {
    if (c.timer < nibbleTime) return
    c.timer -= nibbleTime
    c.bite = 1.95 - 0.12*c.fish.rank + s.rig.sight*0.16
    s.mode = 'bite'
    s.sound.cue('bite')
    s.sound.cue('splash')
  }
  if (c.timer >= c.bite) {
    clearLine(s)
    report(s,'Missed strike · press Space on the plunge')
  }
}

export function pursuit(s) {
  const cast = s.cast
  const testing = s.mode === 'nibble'
  const progress = testing ? cast.timer/nibbleTime : 1
  const distance = testing ? 38+104*(1-progress)**2 :
    38*Math.max(0,1-cast.timer/0.16)
  const size = 245 + 23*cast.fish.rank
  const fromLeft = cast.x > 958
  const sign = fromLeft ? -1 : 1
  // Solve the centre from the rotated mouth landmark, not from the
  // middle of the body. Reef mouths sit below the lateral line.
  const pitch = 0.08+0.08*Math.cos(cast.timer*12)
  const family = cast.fish.family
  const mouthY = [1,0,8,2,1,5,11,1][family]
  const scale = size/220
  const horizontal = (99*Math.cos(pitch)+mouthY*Math.sin(pitch))*scale
  const vertical = (99*Math.sin(pitch)-mouthY*Math.cos(pitch))*scale
  return {
    size, fromLeft,
    offset:sign*(horizontal+distance),
    drop:vertical+distance*0.23,
    angle:sign*pitch
  }
}
