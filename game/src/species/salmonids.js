import { finRays, gills, finSpots } from './scales.js'

export function salmonid(p, f) {
  const { mid,dark,bright,bone,accent,outline,swing } = f
  const spots = f.shadow || '#b83325'
  p.local(70,0,swing*0.19,1,1,() => {
    p.path('M-5 -5 Q21 -14 39 -34 L34 -4 L42 29 Q18 21 -6 5Z',
      f.fin,outline,1.4)
    finRays(p,bright,[0,-5],[1,6],[39,-25],6)
    finRays(p,mid,[1,5],[4,-3],[41,28],6)
    if (f.species.rank >= 2) {
      // Larger adults retain dark speckles out to the tips of both lobes.
      finSpots(p,outline,[
        [16,-7,1.4],
        [20,11,1.7],
        [27,-12,2],
        [27,6,1.4],
        [31,17,2],
        [32,-19,1.9]
      ])
    }
  })
  p.path('M-31 -22 Q-12 -42 1 -47 L15 -25Z',mid,dark,1.5)
  finRays(p,bright,[-25,-24],[13,-25],[0,-46],7)
  // Small fleshy adipose fin behind the dorsal.
  p.path('M41 -13 Q53 -27 58 -19 L57 -10Z',accent,outline,1.4)
  p.path('M32 13 L56 32 L52 11Z',accent,outline,1.2)
  p.path('M-14 20 L7 43 L15 17Z',accent,dark,1.3)
  const shape = f.body(
    'M-100 1 Q-93 -11 -72 -15 C-40 -36 -19 -30 17 -25 Q57 -9 77 -8 L76 9 C39 6 6 43 -64 21 Q-81 17 -96 8 L-79 7Z')

  p.clip(shape,() => {
    p.path('M-67 1 Q-12 -8 72 -1 Q-26 16 -67 1',accent)
    for (let i = 0; i < 8; i++) {
      const x = -43 + i*13
      p.oval(x,1,4.2,9-i*0.5,dark)
      const y = -14 + 5*Math.cos(i*8)
      p.oval(x-5,y,2,2,spots,bone,1)
      p.oval(x+5,y-5,1.6,1.6,outline)
      p.oval(x,14,1.7,1.7,spots)
    }
    p.path('M-67 3 Q-19 10 65 0',null,bone,1.2)
    p.path('M-52 -18 L-24 -23',null,bright,2)
  })
  gills(p,outline,-59,20)
  p.path('M-98 3 L-77 6 L-83 9',null,dark,1.7)
  f.eye(-81,-5,4.7)
  p.path('M-48 9 Q-30 9 -15 32 Q-41 28 -48 9',mid,dark,1)
  finRays(p,bright,[-44,12],[-19,28],[-27,15],5)
}
