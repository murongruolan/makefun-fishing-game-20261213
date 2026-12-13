const brass = '#df9e43'
const pale = '#ffe7a0'
const iron = '#152a38'

export function brassScale(p,x,y,kg,time,scale) {
  const bounce = Math.exp(-time*4)*Math.cos(time*17)
  const needle = kg/40 * 4.72 - 2.36 - bounce*1.4
  p.local(x,y+8*bounce,0.04*bounce,scale,scale,() => {
    const metal = p.sweep(-62,-50,62,50,
      '#864820',pale,brass,'#96572b',pale)
    p.oval(0,-75,13,20,null,brass,8)
    p.box(-19,-75,38,38,metal,4,iron,2)
    p.box(-13,54,26,35,metal,6,iron,2)
    p.oval(0,0,70,70,metal,iron,3)
    p.oval(0,0,62,62,iron,pale,2)
    p.oval(0,0,54,54,'#ffefc5',brass,3)
    // Four concentric pins and the two ends of the graduated arc.
    for (const dx of [-1,1]) {
      for (const dy of [-1,1]) {
        const u = dx*46
        const v = dy*46
        p.oval(u,v,2.9,2.9,iron)
        p.line(u-1,v-1,u+1,v+1,pale,1.2)
      }
      p.line(dx*35,34,dx*30,30,brass,2)
    }
    p.path('M-35 -33 Q-13 -57 18 -43 Q-19 -45 -35 -33',
      '#fffbe8')
    for (let i = 0; i <= 40; i++) {
      const a = -2.36+i*4.72/40
      const major = i%5 === 0
      p.local(0,0,a,1,1,() => {
        p.line(0,-51,0,major ? -39 : -45,iron,major ? 3 : 1)
      })
    }
    p.local(0,0,needle,1,1,() => {
      p.path('M-4 13 L0 -47 L4 13Z','#cf4329',iron,1)
    })
    p.oval(0,0,7,7,brass,iron,2)
    p.oval(-2,-2,2,2,pale)
    p.label(kg.toFixed(1)+' kg',0,31,15,iron,'center',74)
    for (let j = 0; j < 4; j++) {
      p.oval(0,73+j*5,12,4,null,iron,2)
    }
    p.path('M0 88 C1 102 16 97 15 111 C14 134 -21 128 -14 106',
      null,iron,8)
    p.path('M0 88 C1 102 16 97 15 111 C14 134 -21 128 -14 106',
      null,pale,4)
  })
}
