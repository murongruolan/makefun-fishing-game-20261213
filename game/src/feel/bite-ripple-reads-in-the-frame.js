// In the last second before a take, the float leans and a tightening ring
// leads the eye from the tip of the rod to the point of contact.
export function preBite(p,x,t,wait,interval) {
  const remaining = interval-wait
  if (remaining > 1 || remaining < 0) return
  const pulse = 0.5+0.5*Math.sin(t*18)
  const size = 18+remaining*32
  const strength = 1-remaining
  p.layer(strength*0.65,() => {
    p.oval(x,207,size,4+3*pulse,null,'#fff9be',2)
    p.oval(x,207,size+12,10+2*pulse,null,'#dffffa',1)
    p.glow(x,209,18+pulse*6,'#fff5b5a6')
  })
}

export function floatDip(p,x,t,bite,nibble) {
  const y = 202 + (bite ? 20 : nibble ? 9 : 0) + Math.sin(t*7)*3
  p.local(x,y,bite ? 0.45 : -0.14,1,1,() => {
    if (bite) {
      p.glow(0,-16,24,'#ffb342b8')
      // Small beads of air follow the submerged stem.
      for (let j = 0; j < 5; j++) {
        const age = (t*1.7+j/5)%1
        const u = (j%2 ? -1 : 1)*(9+age*8)
        const v = 15-age*24
        p.oval(u,v,1+age,1+age,null,'#e1fff5bf',1)
      }
    }
    p.line(0,-28,0,21,'#182639',3)
    p.line(0,-28,0,-19,'#ffe95c',4)
    p.oval(0,0,9,13,'#fff7df','#392739',2)
    p.path('M-9 -2 Q-8 -18 0 -17 Q10 -16 9 -2Z','#ff3b28')
    p.line(-8,4,8,4,'#fc5734',3)
    p.oval(-3,-11,1.6,3,'#ffe5b6')
  })
}

export function plunge(p,x,t,force) {
  const foam = '#ecffed'
  const sea = '#4cded7'
  p.local(x,207,0,force,force,() => {
    for (let i = 0; i < 5; i++) {
      const q = (t*1.3+i/5)%1
      p.layer(1-q*0.85,() => {
        p.oval(0,3,27+q*115,4+q*13,null,'#138fa4',5-q*2)
        p.oval(0,1,27+q*115,4+q*13,null,foam,4.2-q*2)
      })
    }
    const crown = 'M-64 0 Q-37 -1 -48 -24 Q-17 -2 -31 -43 Q-8 -31 0 -3 Q22 -17 21 -42 Q27 -18 22 -14 Q42 -29 42 -36 Q43 -13 32 -6 Q54 -9 62 0 Q-6 11 -64 0'
    p.path(crown,p.wash(-40,4,foam,sea,'#b2fff3'),foam,2.4)
    p.path('M-34 -7 Q-6 -2 29 -9 Q13 11 -34 -7',foam)
    for (let i = 0; i < 34; i++) {
      const life = (t*1.75 + i*0.273)%1
      const side = i%2 ? -1 : 1
      const u = side*(10+(29+i*1.64)*life)
      const v = -Math.sin(life*3.14)*(16+i%6*10)
      const r = (1-life)*3.4+0.3
      p.oval(u,v,r,r*1.45,foam,null,0,side*0.58)
    }
  })
}
