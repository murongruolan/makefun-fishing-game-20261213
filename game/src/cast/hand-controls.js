import { strike } from '../fight/resolve.js'
import { castOff } from './trajectory.js'
import { clearLine, report } from '../state/voyage.js'

export function press(s) {
  // Striking consumes the press: even if the mouse is held, the angler
  // must release once before turning the reel on the first run.
  switch (s.mode) {
    case 'idle':
      s.charge = 0
      s.notice = 0
      s.mode = 'aim'
      break
    case 'bite':
      strike(s)
      break
    case 'nibble':
    case 'soak':
      clearLine(s)
      report(s,'Early strike · wait for the plunge')
      break
    case 'fight':
      s.keys.reel = true
      break
    case 'land':
      if (s.landing.ticket) clearLine(s)
      break
  }
}

export function power(s) {
  // A tap always casts to the edge. Hold to feather the line for short casts.
  if (s.charge < 0.2) return 1
  const wave = Math.cos((s.charge-0.2)*Math.PI)
  return 0.55+wave*0.45
}

export function release(s) {
  s.keys.reel = false
  if (s.mode === 'aim') castOff(s,power(s))
}

export function slack(s,pressed) {
  s.keys.slack = pressed
  if (pressed && s.mode === 'soak') {
    if (s.cast.twitch>0) return
    s.cast.twitch = 0.59
    s.sound.cue('tap')
  }
}

export function retrieveHint(s) {
  if (s.cast.twitch > 0) return 'Twitch · drawing predators'
  if (s.rig.max <= 2) return 'Surface drift · watch for a rise'
  if (s.cast.depth > 24) return 'Deep drop · jig [C]'
  return 'Watch for a ring · strike on the plunge'
}

export function relax(s) {
  s.keys = {}
  if (s.mode === 'aim') s.mode = 'idle'
}
