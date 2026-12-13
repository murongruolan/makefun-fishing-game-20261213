import { gills, finRays } from './scales.js'

export function barbels(p, f) {
  const { dark,mid,accent,bright,bone,outline,swing } = f
  const sturgeon = f.species.rank >= 2
  const nose = sturgeon ? -120 : -96
  if (sturgeon) {
    p.path('M-23 17 Q-16 31 4 38 L-4 17Z',
      accent,dark,1.5)
    finRays(p,bone,[-18,20],[1,35],[-4,23],5)
  }
  p.local(66,0,0.23*swing,1,1,() => {
    p.path('M-6 0 Q18 -11 48 -39 Q44 -15 23 1 L40 24 Q11 24 -6 0',
      f.fin,outline,2)
    finRays(p,bright,[1,-4],[6,6],[46,-34],8)
    finRays(p,mid,[1,4],[4,0],[34,21],6)
  })
  p.path('M-33 -21 Q-24 -54 -10 -55 L4 -24Z',
    f.fin,dark,1.7)
  p.path('M19 14 L53 32 L42 7Z',accent,outline,1)
  p.path('M22 -15 Q32 -34 44 -13Z',dark)
  const skin = f.body('M' + nose +
    ' 0 Q-80 -24 -46 -25 C6 -34 35 -7 73 -6 L72 7 Q36 6 -11 23 Q-63 33 -91 12Z')
  p.clip(skin,() => {
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 12; i++) {
        const x = -48 + i*10
        const y = (j ? -18 : 1) + i*j
        if (sturgeon) {
          p.local(x,y,0,1,1,() => {
            p.path('M-4 0 L1 -5 L5 0 L0 4Z',bone,dark,1)
          })
        } else {
          p.oval(x,y,3,2,dark)
          p.oval(x+2,y+6,2,2,accent)
        }
      }
    }
  })
  p.path('M-92 6 Q-80 11 -67 6',null,outline,3)
  gills(p,dark,-52,26)
  f.eye(-77,-6,4)
  for (let i = 0; i < 4; i++) {
    const angle = i*0.23 + swing*0.06
    p.local(-89+i*3,8,-angle,1,1,() => {
      p.path('M0 0 Q-27 20 15 51',null,outline,2.5)
      p.path('M0 0 Q-27 20 15 51',null,bone,1.2)
    })
  }
  p.path('M-48 10 Q-19 9 -2 40 Q-37 34 -48 10',mid,dark,1.5)
}
