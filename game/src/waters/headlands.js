import { noise, mix } from '../render/light.js'

function pine(p, x, y, h, color) {
  p.local(x,y,0,h/60,h/60,() => {
    p.path('M0 -60 L-7 -37 L-4 -38 L-12 -21 L-7 -24 L-16 -5 L-2 -8 L-2 1 L2 1 L2 -9 L15 -6 L8 -21 L12 -18 L5 -39 L7 -35Z',color)
  })
}

export function headlands(p, water, phase) {
  const seed = water.id*14
  const mist = phase.id === 3 ? phase.hue : water.haze
  for (let j = 0; j < 4; j++) {
    const color = mix(mist,'#112341',0.2 + j*0.24)
    const line = new Path2D()
    line.moveTo(-1,211)
    for (let i = -1; i <= 161; i++) {
      const x = i*8
      const distant = j < 2
      const left = 1 - x / (distant ? 762 : 430)
      const right = (x - (distant ? 860 : 913)) / 365
      const height = Math.max(0,left,right)
      const ridge = 16*Math.sin(i*0.15+seed+j) + 9*Math.sin(i*0.32+j)
      const lobe = 28*Math.sin(i*0.052 + seed+j)
      const scale = distant ? 1.08 : 0.61
      const base = distant ? 168 + j*13 : 197+j*3
      const y = base + ridge*0.27 - height*scale*water.relief*
        (87 + lobe + ridge + 13*noise(i+j))

      line.lineTo(x,y)
      if (water.id === 4 && !distant && i%9 === 2 && height>0.18) {
        const h = 1.3+noise(i)*1.4
        p.local(x,y+5,0.22,h,h,() => {
          p.path('M0 0 Q-6 -17 2 -31',null,color,2.4)
          for (let k = 0; k<6; k++) {
            p.local(2,-31,k*0.53-1.41,1,1,() => {
              p.path('M0 0 Q5 -18 19 -14 Q7 -12 0 0',color)
            })
          }
        })
      }
      if (!distant && height > 0.05 && water.id !== 4) {
        pine(p,x,y+5,11+height*noise(i*9)*48,color)
      }
      if (water.id === 6 && j === 0 && height > 0.7) {
        p.path('M'+x+' '+y+'l12 -16l17 28Z','#f4ffecbb')
      }
    }
    line.lineTo(1281,211)
    p.path(line,color)
    if (j < 3) {
      p.box(0,142,1280,60,p.wash(142,202,mist+'00',mist+'88'))
    }
  }
}
