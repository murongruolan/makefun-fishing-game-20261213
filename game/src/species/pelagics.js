import { finRays, gills } from './scales.js'

export function pelagic(p, f) {
  const { dark,bright,bone,mid,accent,outline,swing } = f
  p.local(69,0,swing*0.2,1,1,() => {
    p.path('M-3 0 Q19 -9 40 -44 L27 0 L42 45 Q16 17 -3 2Z',
      accent,outline,1.8)
    p.path('M8 0 L35 -34 L21 -2 L36 34Z',mid)
  })
  p.path('M-43 -24 L-19 -55 L-12 -32 L-5 -36 L2 -22Z',
    f.fin,dark,2)
  finRays(p,bright,[-38,-25],[-11,-29],[-19,-53],7)
  p.path('M4 -23 L29 -47 L22 -19Z',accent,dark,1)
  p.path('M3 19 L29 41 L23 13Z',accent,dark,1)
  for (let i = 0; i < 6; i++) {
    const x = 20 + i*8
    const h = 18 - i*2.6
    for (const sign of [1,-1]) {
      p.local(x,h*sign,0,1,sign,() => {
        p.path('M-2 0 L10 10 L7 -2Z',accent,dark,1)
      })
    }
  }
  const shape = f.body(
    'M-102 -2 Q-63 -35 -29 -33 Q1 -33 47 -12 L77 -4 L77 5 C29 7 -12 65 -102 5 L-82 3Z',32)
  p.clip(shape,() => {
    p.path('M-80 -9 Q-16 -30 52 -5',null,bright,2)
    for (let i = 0; i < 11; i++) {
      const x = i * 9 - 46
      const y = Math.sin(i) * 2
      p.oval(x,y,2,2,outline)
      p.oval(x+5,y-5,1.4,1.6,dark)
    }
    p.path('M-67 7 Q-27 17 75 2',null,accent,2.7)
    if (f.species.name.includes('Skipjack')) {
      // The parallel stripes sit below the lateral line on a skipjack.
      for (let i = 0; i < 3; i++) {
        const y = 11+i*4
        p.local(-45,y,0,1,1,() => {
          p.path('M0 0 Q35 2 79 -7',null,outline,1.6)
        })
      }
    }
  })
  f.eye(-77,-6,5)
  gills(p,outline,-56,28)
  p.path('M-54 4 Q-32 2 4 24 Q-26 23 -48 16Z',dark,outline,1.5)
  p.path('M-47 9 L-11 20',null,bright,1.3)
  p.path('M-98 1 L-78 3',null,bone,1)
}
