import { finRays } from './scales.js'

export function lantern(p, f) {
  const { dark,bone,mid,bright,accent,outline,swing } = f
  const lamp = f.shadow || '#9bfff8'
  p.local(60,0,0.18*swing,1,1,() => {
    p.path('M-5 -7 L35 -29 Q62 0 37 27 L-6 8Z',mid,outline,2)
    finRays(p,bright,[1,1],[36,21],[37,-23],9)
  })
  p.path('M-18 -35 L1 -60 L6 -46 L24 -51 L39 -18Z',f.fin,dark,2)
  p.path('M-42 35 L-23 64 L-11 37Z',mid,dark,2)
  p.path('M-91 -4 C-70 -59 -6 -71 25 -26 L69 -6 L68 7 Q30 10 0 38 Q-55 70 -100 25 L-44 17Z',
    f.fin,outline,2)
  p.path('M-94 -6 Q-82 11 -42 14 L-100 25 Q-115 17 -94 -6',
    outline,accent,2)
  for (let i = 0; i < 6; i++) {
    p.local(-95+i*7,1+i*2,0,1,1,() => {
      p.path('M0 0 L6 14 L4 1Z',bone)
    })
    p.local(-97+i*8,24-i,0,1,1,() => {
      p.path('M0 0 L2 -9 L5 0Z',bone)
    })
  }
  f.eye(-58,-17,10)
  // Orbital photophores flash in succession along the cheek ridge.
  for (let i = 0; i < 6; i++) {
    const a = i*0.44
    const x = -58+Math.cos(a)*16
    const y = -17-Math.sin(a)*16
    const r = 1.3+0.5*Math.sin(i+f.phase)
    p.oval(x,y,r,r,lamp)
    if (!f.shadow && f.size>100) {
      p.glow(x,y,5,'#8dfff4ad')
    }
  }
  p.path('M-27 -23 Q-5 5 -35 21',null,bright,3)
  for (let i = 0; i < 8; i++) {
    const x = -19 + i*10
    const y = 26 - i*3
    p.oval(x,y,2,2,lamp)
    if (!f.shadow) p.glow(x,y,10,'#5afffc88')
  }
  p.path('M-16 3 L23 25 L14 0Z',mid,outline,1.4)
  p.local(-45,-38,swing*0.09,1,1,() => {
    p.path('M0 0 C4 -70 -58 -60 -61 -10',null,dark,4)
    p.path('M0 -2 C4 -70 -58 -60 -61 -10',null,lamp,1)
    if (!f.shadow) p.glow(-61,-10,42,'#42fff7')
    p.oval(-61,-10,7,9,lamp)
    p.oval(-63,-12,3,4,bone)
  })
}
