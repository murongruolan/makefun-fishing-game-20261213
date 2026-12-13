import { noise } from '../render/light.js'
import { sunPosition } from './mood-sky-and-cutaway-depth-strata.js'

export function wave(x,t) {
  return 207 + 2.6*Math.sin(x/48+t*1.6) + 1.7*Math.sin(x/21-t*2)
}

export function surfaceLight(p, phase, t) {
  const [sun] = sunPosition(phase)
  const dark = phase.id === 3
  const spark = dark ? '#d8efff' : '#ffffc9'
  const shade = dark ? '#293659' : '#b7555b'
  p.box(0,180,1280,28,p.wash(180,207,
    phase.sky[2],phase.hue,shade))
  p.box(0,180,1280,28,p.sweep(0,0,1280,0,
    '#0b2044e0','#0c224400','#142947a8'))
  p.box(sun-260,180,520,28,p.sweep(sun-260,0,sun+260,0,
    spark+'00',spark,spark+'00'))
  for (let i = 0; i < 240; i++) {
    const x = noise(i)*1280 + Math.sin(i+t)*12
    const y = 181+noise(i+123)*25
    const w = 5+noise(i+435)*65
    const glint = Math.abs(x-sun)<170 || i%4 === 0
    p.line(x,y,x+w,y,glint ? spark+'bb' : shade+'99',1.3)
  }
  const rim = new Path2D()
  rim.moveTo(0,207)
  for (let x = 0; x <= 1280; x+=4) rim.lineTo(x,wave(x,t))
  p.path(rim,null,'#0e5874',9)
  p.path(rim,null,'#50f3dc',5)
  p.path(rim,null,spark,2.4)
  for (let i = 0; i < 55; i++) {
    const x = noise(i*5)*1270
    const y = wave(x,t)
    const r = noise(i)*2.2
    p.oval(x,y-3,r*2,r,spark)
  }
  // A moving path of broken light connects the sun to the open channel.
  for (let i = 0; i < 27; i++) {
    const step = i/27
    const y = 181+step*25
    const drift = Math.sin(t*2.4+i*4)
    const x = sun+drift*(19+step*57)
    const span = noise(i+39)*22+7
    p.line(x-span,y,x+span,y,spark,1.5)
    if (i%4===0) {
      p.line(x,y-4,x,y+4,spark,1)
      p.glow(x,y,10,spark+'aa')
    }
  }
}
