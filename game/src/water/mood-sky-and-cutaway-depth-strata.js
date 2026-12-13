export const surface = 207
export const bed = 629

export function depthY(depth, water) {
  return surface + (bed-surface) * depth / water.bottom
}

export function strataBands(p,water) {
  // Narrow enamel inlays on the dry side of the ruler echo the habitat key.
  const colors = ['#82f9d8','#2bbfba','#237fbc','#736bb4']
  const bounds = [0,6,16,30,50]
  for (let i = 0; i < 4; i++) {
    if (water.bottom<=bounds[i]) break
    const top = depthY(bounds[i],water)
    const base = depthY(Math.min(bounds[i+1],water.bottom),water)
    p.box(0,top,3,base-top,colors[i])
  }
}

export function sunPosition(phase) {
  return [
    [526,128,52],
    [692,64,46],
    [789,118,63],
    [606,82,43]
  ][phase.id]
}

export function atmosphere(p, water, phase) {
  const [x,y,r] = sunPosition(phase)
  const [high,mid,low] = phase.sky
  const night = phase.id === 3
  p.box(0,0,1280,212,p.wash(0,192,high,mid,low))
  p.box(0,0,1280,202,p.sweep(0,0,1280,20,
    water.haze+'55',water.haze+'00',phase.hue+'55'))
  p.glow(x,y,347,night ? '#81b8ff99' : '#ffda75f0')
  p.glow(x,y,159,phase.sun+'ad')
  p.oval(x,y,r,r,phase.sun)
  p.oval(x,y,r+6,r+6,null,phase.sun+'77',1.2)
  if (night) {
    p.oval(x+13,y-10,r*0.83,r*0.83,'#405687')
  } else {
    for (let i = 0; i < 45; i++) {
      const a = i * Math.PI * 2/45
      p.local(x,y,a,1,1,() => {
        p.line(r+10,0,r+14+(i%3)*5,0,'#fffac699',1.5)
      })
    }
  }
}

export function cutaway(p, water, phase) {
  const [sun] = sunPosition(phase)
  const abyss = water.deep
  p.box(0,203,1280,466,p.wash(205,668,
    '#98f9ce',[0.13,water.sea],[0.58,abyss], '#041429'))
  if (water.id===4 && phase.id===1) {
    p.box(0,203,1280,466,p.wash(205,668,
      '#c1ffe0','#26e1d2','#1288ba','#143779'))
  }
  p.box(0,203,1280,466,p.halo(sun,188,560,
    '#fff693bf','#3cd8c566','#08366300'))
  p.box(0,203,1280,466,p.sweep(0,0,1280,0,
    '#062345bd','#08274800','#06285400','#0517359e'))
  for (const m of [6,16,30]) {
    if (m >= water.bottom) break
    const y = depthY(m,water)
    p.box(0,y,1280,75,p.wash(y,y+75,abyss+'22',abyss+'00'))
  }
  if (phase.light < 1) {
    p.layer(1-phase.light,() => p.box(0,203,1280,466,'#071439'))
  }
}
