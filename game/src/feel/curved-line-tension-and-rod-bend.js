export function lineColor(value) {
  if (value > 78) return '#ff392c'
  if (value >= 45) return '#ffcb29'
  return '#fffbd7'
}

export function rod(p, s, dip) {
  const f = s.fight
  const tension = f?.tension ?? 0
  const lift = s.keys.w ? 22 : 0
  const pull = tension/100
  const x = 388+pull*68+Math.sin(s.time*3)*3
  const y = 34 + pull*63 - lift + dip + Math.sin(s.time*7)*pull*3
  const bend = new Path2D()
  bend.moveTo(214,96+dip)
  bend.quadraticCurveTo(342,-20-pull*9-lift,x,y)
  const gold = '#ffcb65'
  p.line(185,121+dip,234,77+dip,'#181529',8)
  p.line(191,117+dip,229,82+dip,'#c68143',4)
  p.path(bend,null,'#2c182b',6)
  p.path(bend,null,gold,2)
  for (const u of [0.24,0.54,0.8]) {
    const v = 1-u
    const px = v*v*214+2*v*u*342+u*u*x
    const py = v*v*(96+dip)+2*v*u*(-20-pull*9-lift)+u*u*y
    p.oval(px,py,3.3,3.3,'#603128',gold,1.5)
  }
  p.oval(226,98+dip,10,10,'#302238',gold,2)
  p.oval(226,98+dip,4,4,'#ffac40')
  if (f) {
    const arc = new Path2D()
    arc.arc(x,y,16,-1.8,-1.8+pull*5.9)
    p.oval(x,y,16,16,null,'#42203bbb',4)
    p.path(arc,null,lineColor(tension),3)
    p.oval(x,y,4,4,'#fffae5')
  }
  return [x,y]
}

export function thread(p, s, tip, end) {
  const tension = s.fight?.tension ?? 0
  const color = lineColor(tension)
  const [x,y] = tip
  const [u,v] = end
  const slack = 1 - tension/110
  const arc = new Path2D()
  arc.moveTo(x,y)
  const a = (x+u)*0.5 - 56*slack
  const b = (y+v)*0.5 + 68*slack
  arc.quadraticCurveTo(a,b,u,v)
  p.path(arc,null,'#2a172b99',4)
  if (tension > 42) {
    const power = 0.32+Math.sin(15*s.time)*0.12
    p.layer(power,() => p.path(arc,null,color,10))
    p.path(arc,null,p.wash(y,v,color,'#ff5937',color),4.5)
  }
  p.path(arc,null,'#fffee0',1.9)
  p.oval(u,v,4,4,color,'#fff7c1',1.5)
  // Locate the contact with the waves on the actual quadratic.
  let lo = 0, hi = 1
  for (let i = 0; i < 10; i++) {
    const t = (lo+hi)/2
    if (y*(1-t)**2 + b*2*t*(1-t) + v*t*t < 207) lo = t
    else hi = t
  }
  return x*(1-lo)**2 + a*2*lo*(1-lo) + u*lo*lo
}
