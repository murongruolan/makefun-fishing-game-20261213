// A painted sunburst erupts out of the crown, above the wave line.
// It opens with the plunge, then contracts once the perfect timing has gone.
export function hooksetFlash(p,x,t,perfect) {
  const k = perfect ? 1+0.025*Math.sin(t*25) : 0.83
  const cx = Math.min(1111,Math.max(180,x))
  p.local(cx,83,-0.06,k,k,() => {
    const rays = new Path2D()
    for (let i = 0; i < 44; i++) {
      const a = Math.PI*i/22
      const len = i%2 ? 0.77 : i%4 ? 0.97 : 1.08
      rays.lineTo(160*len*Math.cos(a),67*len*Math.sin(a))
    }
    rays.closePath()
    const ink = '#422136'
    p.path(rays,p.wash(-61,59,'#ffffbd','#ffcd30','#ff7a24'),ink,6)
    p.path(rays,null,'#fffbd2',2.6)
    p.path('M-12 42 L0 82 L19 39Z','#ff9823')
    p.label('! STRIKE!',0,-11,43,ink,'center',234)
    p.label('[SPACE]',0,25,22,ink,'center')
  })
}

export function burstSpray(p,x,t) {
  for (let i = 0; i < 32; i++) {
    const dir = i%2 ? -1 : 1
    const q = (t*1.65+i*0.438)%1
    const dx = dir*(24+q*(52+i*2))
    const y = 207-(33+i%7*10)*4*q*(1-q)
    const r = 1+2.8*(1-q)
    const u = x+dx
    p.line(u-dir*7,y+9,u,y,'#defffb88',r)
    p.oval(u,y,r,r*1.38,'#fffedf')
    if (i%4===0) {
      p.glow(u,y,13,'#fff9bdab')
      p.line(u-5,y,u+5,y,'#ffffe4',1.4)
      p.line(u,y-7,u,y+7,'#ffffe4',1.4)
    }
  }
}

export function lungeTrail(p,x,y,pose,t) {
  const side = pose.fromLeft ? -1 : 1
  p.local(x,y,pose.angle,side,1,() => {
    for (let j=0;j<18;j++) {
      const age = (j*0.347+t*1.9)%1
      const u = pose.size*0.42+age*106
      const v = (j%2 ? -1 : 1)*(12+(j*17)%46)-age*16
      const radius = 0.8+age*3
      p.oval(u,v,radius,radius,'#acffff33','#f9fffbbb',1.2)
      if (j%4===0) p.line(u+7,v,u+32,v-3,'#e2fffbc9',1.5)
    }
  })
}
