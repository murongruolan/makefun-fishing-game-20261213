import { finRays } from './scales.js'

export function flatfish(p, f) {
  const { bone,dark,mid,bright,outline,accent,swing } = f
  p.local(68,0,0.16*swing,1,1,() => {
    p.path('M-5 -6 L34 -27 Q49 -5 34 27 L-5 7Z',f.fin,dark,1)
    finRays(p,bone,[0,0],[37,19],[37,-21],10)
  })
  // The long upper margin rises more steeply on the eyed side.
  const fringe = p.path(
    'M-95 2 Q-74 -56 -11 -65 Q31 -64 64 -10 L66 10 Q34 44 -8 46 Q-76 41 -95 2',
    f.fin,outline,2)
  p.clip(fringe,() => {
    for (let j = 0; j < 36; j++) {
      const a = Math.PI * j / 18
      p.line(-8,0,115*Math.cos(a),87*Math.sin(a),bright,1.45)
    }
  })
  const skin = f.body(
    'M-98 5 Q-63 -55 -8 -49 Q28 -47 69 -8 L71 9 Q-16 67 -98 5',46)
  p.clip(skin,() => {
    p.layer(0.62,() => p.box(-100,-50,180,95,dark))
    for (let i = 0; i < 33; i++) {
      const x = -57 + (i*37)%113
      const y = -34 + (i*17)%61
      const r = 2 + (i%4)*0.6
      p.oval(x,y,r+1,r,mid,bone,0.8)
      p.oval(x+1,y,r/2,r/2,outline)
    }
    p.path('M-81 9 Q-34 -8 67 1',null,accent,2.5)
  })
  p.path('M-97 6 L-75 11 L-82 15',null,outline,2)
  f.eye(-72,-12,6.2)
  f.eye(-57,-20,5.7)
  p.path('M-49 -16 Q-38 -2 -53 13',null,bone,1.6)
  p.path('M-41 -4 Q-16 -22 -7 1 L-41 6Z',
    mid,dark,1.6)
  finRays(p,bright,[-40,-3],[-12,1],[-10,-10],6)
  p.path('M-58 19 Q-23 36 29 22',null,bone,1)
  p.oval(26,5,6,5,outline,accent,1.7)
  if (f.species.rank >= 2) {
    for (const x of [-24,8,36]) {
      const y = -31+0.006*x*x
      const ring = 4+f.variation
      p.oval(x,y,ring,ring,bone,dark,1)
      p.oval(x,y,ring-1,ring-1,mid)
      p.oval(x,y,1.6,1.6,outline)
    }
  }
}
