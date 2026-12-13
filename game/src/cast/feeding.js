import { sinkStep, targetDepth } from '../rules/gear-changes-cast-depth-and-drag.js'
import { chooseBite, biteOdds } from '../rules/spots-tides-and-times-matter.js'
import { clearLine, report } from '../state/voyage.js'
import { aim } from './trajectory.js'

export function forecast(s, cast = aim(s)) {
  const scores = s.rows.map(row => ({
    fish: row.species,
    score: biteOdds(row,s.rig,cast,s.phase)
  }))
  scores.sort((a,b) => b.score-a.score)
  const total = scores.reduce((n,row) => n + row.score,0)
  const target = total ? scores[0].fish : null
  const interval = 1.35+4/(1+total*0.04+s.rig.sight*0.22)
  return { total, target, interval }
}

export function soak(s,dt) {
  const { cast, rig, water, phase } = s
  sinkStep(rig,cast,dt,water.bottom)
  cast.age += dt
  // A jig must reach the selected layer before nearby fish can commit.
  // Twitching after arrival still provokes predators on the upstroke.
  const goal = targetDepth(rig,water.bottom,cast.trim)
  if (cast.depth < goal-1 && !cast.twitch) {
    cast.wait = 0
    return
  }
  const { interval, target } = forecast(s,cast)
  cast.wait += dt * (cast.twitch > 0 ? 1.85 : 1)
  if (cast.wait < interval) return
  if (!target) {
    if (cast.age > 6) {
      report(s,'Quiet band · adjust depth or Esc to retrieve')
    }
    return
  }
  cast.fish = chooseBite(s.rows,rig,cast,phase,s.random())
  if (!cast.fish) return
  s.mode = 'bite'
  cast.bite = 1.95 - 0.12 * cast.fish.rank + rig.sight*0.16
  s.notice = 0
  s.sound.cue('bite')
  s.sound.cue('splash')
}

export function nibble(s,dt) {
  s.cast.bite -= dt
  if (s.cast.bite <= 0) {
    clearLine(s)
    report(s,'Missed strike · click when the float plunges')
  }
}
