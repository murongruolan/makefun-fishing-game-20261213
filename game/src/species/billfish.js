import { finRays, gills } from './scales.js'

export function billfish(p, f) {
  const { dark,mid,bright,bone,outline,accent,swing } = f
  const sail = f.species.name.includes('Sail')
  const rays = f.shadow || '#46baff'
  const height = sail ? 1.35 : 1
  p.local(0,-20,0,1,height,() => {
    const crest = p.path(
      'M-57 5 C-52 -8 -46 -39 -29 -54 Q-31 -22 7 -13 L39 -5 L42 8Z',
      f.fin, outline, 1.7)
    p.clip(crest,() => {
      for (let i = 0; i < 17; i++) {
        const x = i * 5
        p.path('M' + (x-55) + ' 4q6 -43 38 -72',null,rays,0.95)
        p.oval(x-44,-10,1,1,bright)
      }
    })
    p.path('M-56 1 Q-46 -41 -29 -54',null,bright,1.6)
  })
  p.path('M41 -11 Q53 -24 62 -19 L57 -9Z',dark)
  p.local(70,0,swing*0.09,1,1,() => {
    p.path('M-6 0 C18 -7 24 -45 47 -59 Q24 -13 25 0 Q28 26 48 51 C19 40 18 9 -6 3Z',
      f.fin,outline,1.8)
    p.path('M4 -2 Q25 -43 45 -56 L24 -21Z',bright)
    p.path('M7 1 Q21 25 41 44',null,mid,2)
    finRays(p,rays,[9,-3],[24,-6],[39,-45],7)
  })
  p.path('M-53 13 Q-42 41 -6 49 Q-20 40 -20 21Z',dark,outline,1.6)
  p.path('M26 13 L56 29 L48 10Z',f.fin,outline,1)
  const skin = f.body('M-101 -4 L-177 -15 L-96 -10 C-59 -27 -32 -37 7 -26 Q42 -16 78 -4 L78 4 C23 9 8 37 -55 23 Q-82 18 -101 4 L-106 1 L-75 5Z')
  p.clip(skin,() => {
    for (let i = 0; i < 13; i++) {
      const x = i * 8
      p.local(x-46,-3,0,1,1-x/155,() => {
        p.path('M-3 -29 Q-8 -13 7 10 Q0 -9 4 -29Z',dark)
        p.path('M2 -22 L8 -1',null,bright,1.25)
      })
    }
    p.path('M-99 -8 Q-39 -35 11 -21 Q-24 -35 -99 -8',bone)
    p.path('M-65 3 Q-5 10 67 0',null,accent,1.3)
  })
  p.path('M-174 -14 L-98 -8 Q-74 -17 -48 -18',null,bone,1.5)
  p.path('M-105 1 L-75 5 L-91 0Z',accent)
  gills(p,outline,-60,23)
  f.eye(-81,-6,4.4)
  p.path('M-55 6 Q-23 7 12 39 Q-15 27 -50 19Z',f.fin,outline,1.5)
  p.path('M-50 10 L2 34',null,bright,1.1)
  p.path('M-51 14 L-25 24',null,accent,1)
}
