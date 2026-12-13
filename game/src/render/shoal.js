import { depthY } from '../water/mood-sky-and-cutaway-depth-strata.js'
import { noise } from './light.js'

function swimmers(s) {
  const hooked = s.fight?.fish || s.cast?.fish
  return s.rows
    .filter(row => row.species !== hooked)
    .sort((a,b) => b.weight-a.weight)
    .slice(0,hooked ? 4 : 5)
    .sort((a,b) => a.depth-b.depth)
}

export function shoal(p,s) {
  const rows = swimmers(s)
  const { time, water } = s
  const lanes = [
    379,
    1033,
    293,
    487,
    984
  ]
  // Fish turn in separate lanes instead of wrapping at the edge of the cut.
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]
    const fish = row.species
    const size = 67+Math.min(87,fish.mass*6)
    const slow = 0.11+0.12*noise(fish.id)
    const beat = time*slow+i
    const home = lanes[i]
    const x = home + 111*Math.sin(beat)
    let y = depthY(row.depth,water)
    y += 8*Math.sin(beat*6)
    y = Math.max(249, Math.min(593,y))
    if (i>0 && i<4 && water.bottom>30) y += i*9
    const turn = Math.cos(beat)
    const angle = 0.12*Math.sin(beat*5)
    const near = 0.79+Math.abs(turn)*0.21
    const opacity = row.weight ? 0.95 : 0.59
    p.layer(opacity,() => {
      p.portrait(p,fish,x,y,size*near,angle,time,turn>0)
    })
    for (let j = 0; j < 4; j++) {
      const rise = (time*0.34+j/4)%1
      const u = x + (turn>0 ? 1 : -1)*size*0.42
      const v = y-47*rise
      if (v < 212) continue
      const r = 1.25 + rise*2.3
      p.oval(u+Math.sin(rise*8)*4,v,r,r,null,'#ccfffb88',0.9)
    }
  }
}
