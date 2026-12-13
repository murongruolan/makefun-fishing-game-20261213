import { noise } from '../render/light.js'

function branch(p,x,y,a,r,color,level) {
  if (level === 0) {
    p.oval(x,y,2,2,'#ffda89')
    return
  }
  const u = x + Math.sin(a)*r
  const v = y - Math.cos(a)*r
  p.line(x,y,u,v,color,level*2)
  branch(p,u,v,a-0.42,r*0.81,color,level-1)
  branch(p,u,v,a+0.57,r*0.72,color,level-1)
}

export function reefCover(p,water,t) {
  const cold = [2,6,7].includes(water.id)
  const many = water.id === 4
  const count = many ? 22 : 9
  for (let i = 0; i < count; i++) {
    const x = noise(i+21)*1280
    const y = 652 + 14*Math.sin(i)
    const shade = i%2 ? '#ed8254' : '#cc4e49'
    const color = cold ? '#5599c9' : shade
    const tall = (many ? 32 : 12)+noise(i)*13
    const sway = Math.sin(t*0.45+i)*0.08
    branch(p,x,y,sway,tall,color,4)
  }
  if (water.id < 2) {
    for (let i = 0; i < 95; i++) {
      const x = noise(i)*1280
      const y = 620 + 40*noise(99+i)
      const h = 35+noise(22+i)*82
      const q = 0.22*Math.sin(t*2+i)
      p.local(x,y,q,1,h/90,() => {
        p.path('M0 0 Q-14 -56 2 -91 Q-1 -50 6 0','#588848')
      })
    }
  }
  if (water.id === 7) {
    for (let i = 0; i < 18; i++) {
      const x = noise(20+i)*1280
      p.glow(x,624,38+5*Math.sin(i+t),'#48c6ffad')
    }
  }
  if (water.id === 5) {
    for (let j = 0; j < 18; j++) {
      const h = 44 + noise(j)*93
      const x = noise(109+j)*1280
      p.local(x,668,0,1,h/100,() => {
        p.path('M-17 0 L-12 -93 L4 -100 L16 -94 L21 0Z',
          '#151634','#724365',1.7)
        p.line(4,-96,7,-38,'#42365b',3)
      })
    }
  }
}
