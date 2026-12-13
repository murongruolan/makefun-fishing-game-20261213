import { sinkStep, targetDepth } from '../rules/gear-changes-cast-depth-and-drag.js'
import { chooseBite, biteOdds } from '../rules/spots-tides-and-times-matter.js'
import { report } from '../state/voyage.js'
import { motion } from './retrieve-cadence.js'
import { takeBait } from './strike-window.js'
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
  motion(cast)
  // A jig must reach the selected layer before nearby fish can commit.
  // Twitching after arrival still provokes predators on the upstroke.
  const goal = targetDepth(rig,water.bottom,cast.trim)
  if (cast.depth < goal-1 && !cast.twitch) {
    // No accumulated interest outside the selected presentation band.
    cast.interest = 0
    cast.wait = 0
    return
  }
  const { interval, target } = forecast(s,cast)
  if (!target) {
    if (cast.age > 6) {
      report(s,'Quiet band · adjust depth or Esc to retrieve')
    }
    return
  }
  // Integrate interest instead of comparing elapsed time to a moving
  // threshold. A last-second cadence switch can't instantly buy a bite.
  const speed = cast.twitch > 0 ? 1.85 : 1
  cast.interest += speed*dt/interval
  cast.wait = cast.interest*interval
  if (cast.interest < 1) return

  const fish = chooseBite(s.rows,rig,cast,phase,s.random())
  if (fish) takeBait(s,fish)
}
