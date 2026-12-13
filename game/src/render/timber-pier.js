import { noise } from './light.js'
import { depthY, strataBands } from '../water/mood-sky-and-cutaway-depth-strata.js'

export function pier(p, water, boat, dip) {
  const shade = '#211a2a'
  const wood = p.sweep(0,0,36,0,'#815133','#392938','#1b1f2b')
  const edge = '#e79954'
  if (boat === 20) {
    for (const x of [64,192]) {
      p.box(x,156,25,460,p.wash(175,530,shade,'#0b3241','#081a30'))
      p.line(x+23,177,x+23,458,'#b5875466',2)
      for (let j = 0; j < 6; j++) {
        p.oval(x+12,172+j*4,16,4,edge,shade,1)
      }
    }
    p.line(62,183,205,331,'#17263a',13)
    p.box(0,164,249,17,shade,3)
    for (let i = 0; i < 7; i++) {
      p.box(i*36,164,35,11,'#88512e',2)
    }
    p.line(0,164,247,164,edge,3)
  } else {
    p.local(0,dip,0,1,1,() => {
      p.path('M24 159 Q148 181 309 148 L274 200 Q169 230 53 202Z',
        p.wash(163,220,'#923f2c',shade),shade,4)
      p.path('M30 166 Q157 191 300 157',null,edge,5)
      p.path('M44 186 Q181 207 293 169',null,'#fbd485',3)
      p.line(59,163,243,162,shade,9)
      for (let i = 0; i < 4; i++) {
        p.oval(86+i*52,182-i*2,4,4,'#efad6a',shade,1.5)
      }
    })
  }
  p.box(0,144,36,524,wood,2,shade,2)
  for (let i = 0; i < 15; i++) {
    const y = 162 + noise(i)*485
    p.line(i*2+2,y,i*2+2,y+61,'#dd976a22',1)
  }
  strataBands(p,water)
  // Metric marks stay inside the narrow pile at every playable depth.
  p.c.font = 'bold 12px Arial'
  p.c.textAlign = 'left'
  p.c.fillStyle = '#ffe2a2'
  for (let i = 0; i <= water.bottom; i++) {
    const y = depthY(i,water)
    const major = i%5 === 0
    p.line(major ? 22 : 30,y,35,y,'#fbc584',major ? 2 : 1)
    if (major) p.c.fillText(i || 'm',4,y+4)
  }
}
