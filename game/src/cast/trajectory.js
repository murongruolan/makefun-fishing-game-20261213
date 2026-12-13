import { castRange, targetDepth } from '../rules/gear-changes-cast-depth-and-drag.js'
import { depthY } from '../water/mood-sky-and-cutaway-depth-strata.js'

export function rangeX(range) {
  return 372 + 14*range
}

export function flightPath(power,wind,u,y,range) {
  // The lightest casts make a shallow arc; full casts just clear the sky.
  const arc = (62+power*26) * Math.sin(u*Math.PI)
  const drift = wind * Math.sin(Math.PI*u) * 0.7
  const x = rangeX(range)
  return [
    385+(x-385)*u+drift,
    83+(y-83)*u-arc
  ]
}

export function castOff(s,power) {
  const range = castRange(s.rig,power)
  s.cast = {
    range,
    x: rangeX(range),
    cadence: s.book.cadence ?? 0,
    dx: 0,
    flight: 0,
    trim: s.trim,
    depth: 0,
    wait: 0,
    interest: 0,
    twitch: 0,
    bite: 0,
    age: 0,
    fish: null
  }
  s.notice = 0
  s.mode = 'flight'
  s.sound.cue('tap')
}

export function fly(s,dt) {
  const cast = s.cast
  cast.flight = Math.min(1, cast.flight + dt*1.58)
  if (cast.flight < 1) return
  s.mode = 'soak'
  s.sound.cue('splash')
}

export function lurePoint(s) {
  const {flight,x,depth,twitch} = s.cast
  const u = flight
  const wind = Math.sin(s.time*2)*s.water.wind*4
  const y = depthY(s.cast.offer ?? depth,s.water)
  if (u === 1) return [x+wind+twitch*19+s.cast.dx,y+6]
  const reach = s.cast.range / s.rig.reach
  return flightPath(reach,wind,u,y,s.cast.range)
}

export function aim(s) {
  const { rig, water, trim } = s
  const depth = targetDepth(rig, water.bottom, trim)
  const reach = castRange(rig,1)
  return { depth, range: reach, twitch: 0, cadence:s.book.cadence }
}
