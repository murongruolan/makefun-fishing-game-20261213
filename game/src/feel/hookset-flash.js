// The first two wakes catch the sun during the clean hookset window.
// The surface stays text-free; instructions live on the dry dock.
export function hooksetFlash(p,x,t,perfect) {
  const sun = perfect ? '#ffcb55' : '#fff0b4'
  for (let i=0;i<4;i++) {
    const age = (t*0.86+i/4)%1
    const r = 19+age*154
    const ry = 4+r*0.114
    p.layer((1-age)**0.75,() => {
      const edge = p.sweep(x-r,0,x+r,0,sun,'#fffde7','#c9fff4',sun)
      p.oval(x,209,r,ry,null,'#1265748c',4)
      p.oval(x,207,r,ry,null,edge,2.8-age)
      p.oval(x,206,r+5,ry+2,null,'#fff8c589',0.8)
    })
  }
  const k = perfect ? 1.12 : 0.86
  p.local(x,185+2*Math.sin(t*12),0.09,k,k,() => {
    p.glow(0,-10,26,'#ffb631c4')
    p.path('M-2 -7 Q-7 -30 0 -31 Q7 -30 2 -7Z',sun,'#79501d',1.2)
    p.line(-1,-25,0,-12,'#ffffde',1.6)
    p.oval(0,0,3,3,sun,'#79501d',1)
    if (perfect) p.oval(-1,-1,1.5,1.5,'#ffffff')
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
