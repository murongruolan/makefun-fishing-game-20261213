import { finRays, gills } from './scales.js'

export function reef(p, f) {
  const { bright,dark,mid,accent,bone,outline } = f
  const angel = f.species.name.includes('Angel')
  const tip = angel ? -85 : -65
  p.local(61,0,f.swing*0.16,1,1,() => {
    p.path('M-8 -6 Q21 -12 47 -40 Q35 -6 49 34 Q24 26 -8 7Z',
      accent,outline,2)
    finRays(p,dark,[0,-7],[1,8],[43,-34],6)
    finRays(p,bone,[2,6],[4,-7],[44,28],6)
    p.path('M40 -27 Q34 0 42 24',null,bone,4)
  })
  p.path('M-58 -31 L-51 -57 L-40 -49 L-33 -69 L-21 -52 L-7 -71 L3 -52 Q34 -60 69 ' +
    tip + ' Q42 -40 49 -17Z',accent,outline,1.6)
  finRays(p,mid,[-43,-38],[41,-27],[60,tip],10)
  p.path('M-36 33 Q8 70 64 62 L40 25Z',accent,outline,2)
  p.path('M-58 26 Q-42 69 -14 69 L-20 31Z',mid,dark,1)
  const shape = f.body(
    'M-99 8 L-88 -2 C-55 -64 6 -67 67 -11 L69 9 Q12 73 -52 36 L-93 16Z',51)
  p.clip(shape,() => {
    for (let i = 0; i < 4; i++) {
      const x = -60 + i * (27 + f.variation * 6)
      p.local(x,0,0,1,1,() => {
        p.path('M-15 -55 Q6 0 -5 54 Q22 9 4 -55Z',dark,bone,2)
        p.path('M-11 -48 Q4 -14 0 27',null,accent,3)
      })
    }
    for (let i = 0; i < 12; i++) {
      p.oval(i*8-54,-20+Math.cos(i)*7,2,1.5,bright)
    }
    if (f.species.name.includes('Tang')) {
      p.oval(27,5,14,16,bone)
      p.oval(28,5,12,14,outline)
      p.oval(32,1,4,6,accent)
      p.path('M12 25 Q24 18 44 22',
        null,bright,2)
    }
    p.path('M-77 16 Q-35 49 5 39',null,bone,3)
  })
  gills(p,dark,-56,30)
  p.path('M-98 9 L-81 11',null,outline,2)
  f.eye(-73,-6,8)
  p.path('M-43 3 Q-14 -3 0 28 Q-30 27 -43 3',
    accent,outline,1.4)
  finRays(p,bone,[-37,7],[-5,25],[-13,10],5)
  if (angel) {
    p.path('M-39 30 Q-22 72 29 84',null,bone,3)
  }
}
