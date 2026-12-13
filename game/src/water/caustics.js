import { noise } from '../render/light.js'
import { sunPosition } from './mood-sky-and-cutaway-depth-strata.js'

export function sunbeams(p, phase, t) {
  const [source] = sunPosition(phase)
  p.layer(phase.light*0.76,() => {
    const rays = p.wash(208,660,'#ffefaa77','#a0f8f32a','#64f0ff00')
    for (let i = 0; i < 28; i++) {
      const wave = Math.sin(i+t*0.46)*15
      const x = source + noise(103+i)*985 - 559 + wave
      const width = 3 + 54 * Math.pow(noise(i+53),3)
      const dx = (x-source)*0.42-178+wave
      const a = new Path2D()
      a.moveTo(x,205)
      a.lineTo(x+width,205)
      a.lineTo(x+dx+width*2.3,656)
      a.lineTo(x+dx,656)
      p.path(a,rays)
    }
  },'screen')
  for (let i = 0; i < 94; i++) {
    const x = noise(2+i)*1300
    const y = 208+noise(i+173)**2*58
    const a = 9+noise(220+i)*56
    const wave = Math.sin(i*7+t)*3
    p.local(x,y,0.02,1,1,() => {
      const arc = new Path2D()
      arc.moveTo(-a,0)
      arc.quadraticCurveTo(-12,wave+6,a,0)
      p.path(arc,null,'#d4ffdd42',0.8)
    })
  }
}

export function plankton(p,t) {
  for (let i = 0; i < 300; i++) {
    const x = (noise(i-44)*1280+t*(1+i%7))%1280
    const y = 227 + noise(i+174)*420 + 8*Math.sin(t+i)
    const r = 0.4 + noise(-i)*1.4
    p.oval(x,y,r,r,i%8 ? '#dbfff382' : '#ffe490bf')
    if (i%14 === 0) p.glow(x,y,8,'#93fff788')
  }
  for (let j = 0; j < 20; j++) {
    const x = noise(j+931)*1280
    const y = 280+noise(j*17)*310
    const flash = Math.sin(t*2+j*7)
    if (flash < 0.5) continue
    p.line(x-3,y,x+3,y,'#fffad9b0')
    p.line(x,y-4,x,y+4,'#fffad9be')
  }
}
