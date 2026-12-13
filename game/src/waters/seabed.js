import { noise, mix } from '../render/light.js'

function boulder(p,x,y,size,base,edge) {
  p.local(x,y,0,size,size,() => {
    p.path('M-64 8 Q-65 -17 -47 -30 L-26 -34 Q-5 -53 21 -44 L45 -34 L65 7Z',
      p.wash(-42,5,edge,base,base))
    p.path('M-50 -26 L-19 -33 L-5 -41 L15 -44 L-1 -38 L-18 -29Z',
      '#a0e9dc44')
    p.path('M32 -32 L16 -28 L1 -17 L28 -26Z',base)
    p.path('M-38 -15 L-7 -19 L-17 -4Z','#09233e55')
  })
}

export function seabed(p,water) {
  const edge = mix(water.sea,water.haze,0.15)
  for (let j = 0; j < 3; j++) {
    const base = mix(water.deep,'#041122',0.33*j)
    const top = mix(edge,base,0.45 + j*0.12)
    for (let i = 0; i < 23; i++) {
      const x = i*62-25
      const n = noise(i+87*j+water.id)
      const fall = Math.cos(x/217)* (2-j)*24
      const y = 587+j*48 - fall - n*13
      const size = 1 + n*0.9
      p.box(x-61,y,128,112,base)
      boulder(p,x,y,size,base,top)
    }
  }
  for (let i = 0; i < 68; i++) {
    const x = noise(35+i)*1280
    const y = 641+noise(i)*34
    const size = 0.1+noise(-i)*0.32
    boulder(p,x,y,size,'#04182a','#26546a')

    if (i%7===0) {
      p.local(x,y,0,1,1,() => {
        p.path('M0 0 Q-3 -21 -9 -21 Q0 -23 4 -9 Q10 -31 18 -19 Q8 -15 9 1Z',
          '#267467')
        p.path('M1 -2 Q2 -14 -7 -21',null,'#54a67b',1)
      })
    }
    if (i%3 === 0) {
      p.local(x,y,noise(i)*2,1,1,() => {
        p.path('M0 -11 L3 -3 L11 -2 L4 2 L7 10 L0 5 L-7 9 L-4 2 L-11 -3 L-2 -3Z',
          '#db7043')
        p.oval(0,0,2,2,'#ffcd7d')
      })
    }
  }
}
