import { dragCurve } from '../rules/gear-changes-cast-depth-and-drag.js'
import { playFish } from '../rules/read-fish-runs-and-leaps-not-mashing.js'
import { clearLine, report } from '../state/voyage.js'
import { hook, duration, nextMove } from './behavior.js'
import { weigh, landCatch } from '../ledger/counted-catches-and-day-worth-log.js'
import { stow } from '../gear/rigging.js'
import { perfectHookset } from '../cast/strike-window.js'

export function strike(s) {
  if (s.mode !== 'bite') return
  const cast = s.cast
  const kg = weigh(cast.fish,s.random())
  s.fight = hook(cast.fish,kg,cast.range,cast.offer ?? cast.depth)
  s.fight.perfect = perfectHookset(s)
  if (s.fight.perfect) {
    s.fight.stamina *= 0.82
    s.sound.cue('bite')
  }
  s.mode = 'fight'
  s.sound.cue('splash')
}

export function fightStep(s, dt) {
  const f = s.fight
  const curve = dragCurve(s.rig,f.kg,s.book.drag)
  const verdict = playFish(f,s.keys,curve,dt)
  s.sound.spool(s.keys.reel, f.tension)
  if (verdict === 'land') {
    s.mode = 'land'
    s.landing = { age:0, fish:f.fish, kg:f.kg }
    s.fight = null
    s.cast = null
    s.sound.cue('splash')
  } else if (verdict !== 'fight') {
    clearLine(s)
    s.sound.cue('snap')
    const causes = {
      snap:'Line snap! · release R on attacks',
      loose:'Hook slipped · save slack for leaps and shakes',
      escape:f.age>90 ? 'Fish escaped · reel on tired glides' :
        'Lost in the reef · lift [W] on dives'
    }
    report(s,causes[verdict])
  } else if (f.elapsed >= duration(f)) {
    nextMove(f)
    s.sound.cue(f.move === 'leap' ? 'splash' : 'tap')
  }
}

export function weighIn(s, dt) {
  const l = s.landing
  l.age += dt
  if (l.age >= 0.72 && !l.ticket) {
    l.ticket = landCatch(s.book,l.fish,l.kg)
    s.sound.cue('deck')
    stow(s)
  }
  if (l.age > 3.9) clearLine(s)
}
