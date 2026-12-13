import { noise } from '../render/light.js'

export function frond(p,x,y,h,angle,t,color,edge) {
  const sway = Math.sin(x+t*0.67)*0.085
  p.local(x,y,angle+sway,h/220,h/220,() => {
    const stalk = 'M0 0 C12 -78 -31 -104 -10 -177 Q-5 -195 -11 -220'
    p.path(stalk,null,color,6)
    p.path(stalk,null,edge,1.4)
    for (let i = 0; i < 10; i++) {
      const k = 16+i*19
      const side = i%2 ? 1 : -1
      const start = -7+9*Math.cos(i*0.57)
      const flutter = 0.22*Math.sin(1.3*t+i*0.62+x)
      const size = 1.2 - i*0.062
      p.local(start,-k,side*(0.19+flutter),side*size,size,() => {
        p.path('M0 2 Q-4 -24 18 -29 Q30 -31 34 -61 Q46 -34 27 -20 Q4 -8 0 2',
          color,edge,0.6)
        p.path('M3 -5 Q8 -16 25 -25 L33 -45 Q28 -26 3 -5',edge)
        p.oval(3,-3,2,3,edge)
        if (i%3===0) {
          p.oval(7,-8,2,4,edge)
          p.oval(7,-10,0.8,1.3,'#ffe6a477')
        }
      })
    }
  })
}

export function forest(p,t,near,water) {
  const far = water.deep+'6b'
  const shade = near ? '#052334' : far
  const light = near ? '#279588' : '#57ddbf40'
  const size = water.cover === 'Kelp' ? 1 : 0.7
  const count = near ? 13 : 23
  for (let i = 0; i < count; i++) {
    const side = i%2
    const pos = noise(27+i)* (near ? 238 : 490)
    const x = side ? 1280-pos : pos
    const y = near ? 680 : 590

    const h = (106+noise(166+i)*207)*(1-pos/640)*size
    const a = (side ? -1 : 1)*noise(47+i)*0.27
    if (near && water.cover==='Kelp') {
      const sprig = 0.5*h
      const lean = a-0.4
      frond(p,x+23,y,sprig,lean,t,'#174b4c','#40ad84')
    }
    frond(p,x,y,h,a,t,shade,light)
  }
}
