import { depthY } from '../water/mood-sky-and-cutaway-depth-strata.js'
import { duration, effort } from './behavior.js'

export function fishPose(f,water) {
  const q = f.elapsed / duration(f)
  const run = Math.sin(Math.PI*q)
  const energy = effort(f)
  const shake = Math.sin(f.age*27)*energy
  const moving = f.move !== 'glide'
  const size = 149 + Math.min(380,f.kg*17)
  const reach = Math.min(f.initial,42)
  const off = f.range / f.initial
  let x = 285 + (142+reach*6)*off
  let y = depthY(f.depth*off,water)+18
  let angle = 0.04 + 0.04*shake
  if (f.move === 'dive') {
    y += run*42
    angle += run*0.36
    x -= 34*run
  }
  if (f.move === 'left') {
    x -= run*115*energy
    angle -= 0.16*run
  }
  if (f.move === 'right') {
    x += run*120*energy
    angle += 0.12*run
  }
  if (f.move === 'leap') {
    y = y*(1-run) + 116*run
    angle += 0.26*run
  }
  if (f.move === 'shake') {
    x += shake*18
    angle += Math.cos(f.age*17)*0.22
  }
  if (!moving) {
    // Even exhausted fish still ventilate their gills as they glide.
    const breath = Math.sin(f.age*3.5)
    y += breath*4
    angle += breath*0.03
  }
  // Reserve horizontal space for the fork of the tail at the peak of a run.
  const room = 1230-size*0.9
  x = Math.min(room, x + (moving ? shake*4 : 0))
  y = Math.min(y,607-size*(0.2+Math.max(0,Math.sin(angle))))
  const half = size * 0.45
  return {
    x, y, angle, size,
    cx:x+Math.cos(angle)*half,
    cy:y+Math.sin(angle)*half,
    speed:moving ? 4 : 1
  }
}
