import { noise } from '../render/light.js'

export function wake(p, pose, f, t) {
  const {x,y,angle,size} = pose
  if (f.move === 'shake') {
    for (let i = 0; i < 10; i++) {
      const age = (i/10 + t*2)%1
      const radius = 22 + age*43
      const a = i*0.628+t
      const u = x+Math.cos(a)*radius
      const v = y+Math.sin(a)*radius
      p.layer(1-age,() => {
        p.line(u,v,
          u+Math.cos(a)*11,
          v+Math.sin(a)*11,
          '#fffadd',2)
      })
    }
  }
  p.local(x,y,angle,size/400,size/400,() => {
    for (let i = 0; i < 72; i++) {
      const age = (t*0.72+noise(i))%1
      const u = 55 + age*498
      const v = (noise(i-70)-0.5)*199 - age*60
      const r = 1+noise(i-20)*5
      if (Math.abs(v) < 46 && u < 364) continue
      p.oval(u,v,r,r,'#75ffe924','#c5fff4b8',1.2)
      p.oval(u-r*0.34,v-r*0.41,r*0.34,r*0.24,'#faffedee')
    }
    for (let i = 0; i < 18; i++) {
      const u = 152 + noise(i-41)*282
      const v = (i%2 ? -1 : 1) * (55+noise(i+188)*64)
      const span = noise(i)*136
      p.path('M'+u+' '+v+'q36 -4 '+span+' -19',null,'#e0ffeba3',1.6)
    }
  })
  if (f.move === 'glide' || f.move === 'shake') return
  const direction = { dive:1, leap:-1, left:2, right:0 }[f.move]
  const dx = direction === 2 ? -52 : direction === 0 ? size : 18
  const dy = direction === 1 ? 86 : direction === -1 ? -62 : 0
  p.local(x+dx,y+dy,direction*Math.PI/2,1,1,() => {
    for (let j = 0; j < 3; j++) {
      const alpha = 0.68 + Math.sin(t*9-j)*0.3
      p.layer(alpha,() => {
        p.local(j*16,0,0,1,1,() => {
          p.path('M-7 -16 L7 0 L-7 16 L-1 0Z','#ffdc52','#fffde2',1.4)
        })
      })
    }
  })
}
