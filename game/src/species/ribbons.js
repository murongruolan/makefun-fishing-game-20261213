export function ribbon(p, f) {
  const { dark,mid,bright,bone,accent,outline,phase } = f
  function spine(x) {
    return (x+54)*0.14 * Math.sin(phase - x/22)
  }
  function ribbonEdge(top, bottom) {
    const path = new Path2D()
    path.moveTo(-61,-top)
    for (let x = -60; x <= 120; x += 3) {
      path.lineTo(x,spine(x) - top * (126-x)/186)
    }
    for (let x = 120; x >= -60; x -= 3) {
      path.lineTo(x,spine(x) + bottom * (126-x)/186)
    }
    path.closePath()
    return path
  }
  p.path(ribbonEdge(32,22),accent,outline,1.5)
  for (let x = -59; x < 100; x += 5) {
    const h = (126-x)/186
    const y = spine(x)
    p.line(x,y-14*h,x+2,y-31*h,bone,1)
  }
  p.path(ribbonEdge(18,17),f.fin,dark,1)
  p.path(ribbonEdge(5,5),bright)
  p.path(ribbonEdge(1,1),bone)
  if (f.species.name.includes('Moray')) {
    p.path(ribbonEdge(10,10),dark)
    p.path(ribbonEdge(6,6),mid)
    p.path(ribbonEdge(2,2),bright)
  }
  for (let x = -57; x < 96; x += 9) {
    const y = spine(x)
    p.oval(x,y-5,2,2,dark)
    p.oval(x+3,y+3,2,1,mid)
  }
  if (f.species.name.includes('Oar') || f.species.rank >= 2) {
    for (let i = 0; i < 3; i++) {
      p.local(-64,-15,i*0.18,1,1,() => {
        p.path('M0 0 Q-8 -41 18 -60',null,accent,2.8)
        p.oval(18,-60,3,5,accent)
      })
    }
  }
  f.body('M-104 1 Q-94 -20 -55 -18 L-43 0 L-54 16 L-87 13 L-96 8 L-72 5Z',18)
  p.path('M-101 1 L-76 6 L-88 8',null,dark,2)
  f.eye(-82,-6,4.2)
  p.path('M-61 -11 Q-56 0 -63 11',null,outline,1.8)
  p.path('M-58 6 L-25 31 L-36 12Z',mid,outline,1)
  p.path('M-53 10 L-31 26',null,bright,1.4)
}
