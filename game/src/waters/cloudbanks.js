import { noise } from '../render/light.js'

export function cloudbanks(p, phase, t) {
  const dusk = phase.id === 2
  const night = phase.id === 3
  if (night) {
    for (let i = 0; i < 109; i++) {
      const x = noise(i)*1280
      const y = noise(i-322)*142
      const w = 0.85 + Math.sin(t+i)*0.45
      p.oval(x,y,w,w,'#ffffffcc')
      if (i%9 === 0) p.glow(x,y,9,'#eeeaff88')
    }
  }
  const edge = night ? '#7296bf' : '#fff0ae'
  const base = dusk ? '#b44c60' : phase.sky[0]
  const color = dusk ? '#f6745d' : phase.sky[1]
  for (let j = 0; j < 18; j++) {
    let x = ((noise(j+1)*1680+t*(1+j%3))%1680)-200
    const y = 12+noise(92+j)*119
    const scale = 0.32+noise(23-j)*0.91
    const distant = j < 9

    if (dusk && !distant) {
      // Thin streaks may cross the sun; keep the cumulus heads clear.
      const gap = x-789
      const edge = 65+scale*96
      if (Math.abs(gap)<edge && y>58) {
        const strength = Math.max(0,1-Math.abs(gap)/edge)
        x += Math.sign(gap)*strength*edge
      }
    }
    p.layer(distant ? 0.42 : 0.78,() => {
      p.local(x,y,0,scale,scale,() => {
        const cloud = phase.id===1 ?
          p.wash(-25,9,'#ffffff','#fbfdf4','#b8e9f8') :
          p.wash(-26,6,base,color,edge)
        p.path('M-122 3 Q-75 0 -47 -8 Q-19 -31 3 -21 Q14 -36 52 -10 Q107 -6 148 2 Q44 12 -122 3',cloud)
        p.path('M-83 9 Q-37 14 79 8 L51 12 L-18 14Z',edge)
        p.line(-122,11,-94,10,edge,1.4)
      })
    })
  }
  for (let i = 0; i < 7; i++) {
    const x = 451+i*24 + Math.sin(t*0.16)*30
    const y = 55+16*Math.cos(i*0.76+t*0.3)
    const scale = 0.38+noise(i)*0.62
    p.local(x,y,-0.2,scale,scale,() => {
      p.path('M-12 -4 Q-4 -6 0 1 Q4 -5 12 -5 Q3 -1 0 5Z','#383050')
    })
  }
}
