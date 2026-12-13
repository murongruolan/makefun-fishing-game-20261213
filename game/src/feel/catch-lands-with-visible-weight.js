// The fish crosses the rail before the sale posts. The scale keeps ringing
// as the deck settles, with the larger catches giving a longer recoil.
export function hullDip(landing) {
  if (!landing) return 0
  const t = Math.max(0,landing.age-0.7)
  const force = Math.min(23,5+landing.kg)
  return force*Math.sin(t*11)*Math.exp(-t*3.9)
}

export function landingDeck(p,landing,scale,plunge) {
  const { fish, kg, age } = landing
  const u = Math.min(1,age/0.72)
  const t = Math.max(0,age-0.72)
  const dip = hullDip(landing)
  const force = Math.min(1,kg/18)
  if (age < 1.05) plunge(p,340,age,1.38-age)
  const top = 171+dip+(1-u)*143
  p.local(0,top,0,1,1,() => {
    p.path('M0 -6 L357 -6 L380 6 L0 8Z','#e59c4a','#33212c',3)
    p.box(0,6,380,28,p.wash(6,34,'#b26439','#492438'))
    for (let i = 0; i < 9; i++) {
      p.oval(16+i*44,16,3,3,'#f6bc68')
      p.line(i*44+6,9,i*44+6,33,'#311729',2)
    }
  })
  if (u === 1) {
    const sway = Math.sin(t*5)*Math.exp(-t*2)*0.21
    p.local(307,3,sway,1,1,() => {
      p.line(0,0,0,34,'#412035',4)
      scale(p,0,55,kg,t,0.61)
    })
  }
  const height = Math.sin(u*Math.PI)*169
  const x = 451-206*u
  const y = 250-u*108-height+dip
  // Water sheds from the fish on the way up. Droplets hit the deck in
  // staggered arcs rather than following the scale after the impact.
  for (let i = 0; i < 24; i++) {
    const progress = age-i*0.021
    if (progress < 0 || progress > 0.82) continue
    const span = (i%2 ? -1 : 1)*(60+3*i)
    const px = x+progress*span
    const py = y+progress*(progress*252-113-i*2)
    const radius = (1-progress)*3
    if (py < top) {
      p.oval(px,py,radius,radius*1.3,'#c6ffffcf')
    }
  }
  const flop = Math.sin(t*18)*Math.exp(-t*2)
  const rotate = (1-u)*2.2 + flop*0.28
  const size = 106+force*47
  p.oval(x,top-6,size*0.49,6,'#24182d88')
  p.portrait(p,fish,x,y, size,rotate,age*2,true)
  if (t>0 && t<0.5) {
    const shock = Math.sin(t*Math.PI*2)
    p.layer(shock,() => {
      p.oval(x,top-4,46+shock*62,5,null,'#ffffdd',2)
    })
  }
}
