import { noise } from '../render/light.js'
import { beacon } from './beacon.js'
import { phases } from '../depth/eight-waters-and-four-day-phases.js'

// A return to harbor, seen across the moorings instead of in cutaway.
export function harbor(p,s) {
  const light = '#fff4be'
  const navy = '#08132c'
  const sea = p.wash(177,800,'#6888ce','#153e83','#102457',navy)
  p.box(0,0,1280,184,p.wash(0,183,navy,'#283c84','#a580b4'))
  for (let i=0;i<161;i++) {
    const x = noise(i+47)*1280
    const y = noise(i)*169
    const r = 0.6+noise(i+360)
    p.oval(x,y,r,r,light)
    if (i%8===0) p.glow(x,y,8,'#c1e5ffbf')
  }
  // Leave the middle of the vignette clear for the hanging balance.
  p.glow(68,65,115,'#6ccaffbb')
  p.oval(68,65,37,37,null,'#ffffff66',1)
  p.oval(68,65,32,32,p.wash(32,97,'#ffffdf','#b1eafa'))
  p.oval(57,58,6,4,'#8ebbe52b')
  p.oval(74,83,11,5,'#789feb2b')
  p.local(-335,7,0,0.61,0.61,() => beacon(p,phases[3],s.time))
  p.path('M0 92 L35 124 L68 134 L102 172 L179 178 L252 158 L310 101 L344 128 L386 84 L550 180 L0 182Z',navy)
  p.box(0,178,1280,622,sea)
  for (let i=0;i<350;i++) {
    const q = noise(i+43)
    const x = noise(i+51)*400
    const y = 179+q*q*619
    const length = noise(i)*52+4
    const shimmer = Math.abs(x-68)<23+q*31
    p.line(x,y,x+length,y,shimmer ? '#c3eeff8a' : '#5487d499',1.4)
  }
  for (let i=0;i<16;i++) {
    const x = i<7 ? i*14 : 168+i*14
    const y = 158-noise(i)*16
    p.box(x,y,17,180-y,navy)
    p.path('M'+(x-2)+' '+y+'l10 -10l12 10Z',navy)
    p.box(x+4,y+6,4,7,light)
    p.glow(x+6,y+9,16,'#ff921acc')
    for (let j=0;j<8;j++) {
      const u = x+noise(i+j)*10
      p.line(u,182+j*4,u+7,182+j*4,'#ffb553ae',2)
    }
  }
  p.box(4,224,370,17,'#351f28',4,'#b8763e',2)
  p.line(4,227,373,227,'#edb462',2)
  for (const x of [42,333]) {
    p.line(x,219,x,263,'#362032',5)
    p.box(x-15,256,30,53,navy,5,'#ffc966',2)
    p.box(x-11,261,22,40,light,4)
    p.glow(x,279,92,'#ff9733e6')
    p.box(x-4,265,8,31,'#fffdb3',4)
  }
}
