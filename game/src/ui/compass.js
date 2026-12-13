import { gold, cream, mint, navy } from './letterpress.js'

export function compass(p,x,y,size) {
  const scale = size/64
  p.local(x,y,0,scale,scale,() => {
    p.oval(0,0,28,28,navy,gold,2.5)
    p.oval(0,0,22,22,null,'#bd803e',1)
    for (let i = 0; i < 8; i++) {
      const angle = i*Math.PI/4
      p.local(0,0,angle,1,1,() => {
        p.line(0,-24,0,-30,gold,1.6)
      })
    }
    p.path('M-17 -7 Q-2 -22 9 -8 L19 -14 L16 -7 L20 0 L8 -4 Q-6 6 -17 -7',
      gold)
    p.oval(-9,-8,1.9,1.9,navy)
    p.path('M-19 5 Q-11 -1 -3 5 T13 5 L20 4',null,mint,3)
    p.path('M-14 12 Q-8 7 0 12 T14 12',null,cream,2.5)
    p.path('M0 -34 L4 -24 L0 -20 L-4 -24Z',cream)
  })
}

export function timber(p) {
  p.box(0,0,1280,66,p.wash(0,66,
    '#2f3940','#132330','#101d29','#422f2b'))
  p.line(0,1,1280,1,'#dda35b',2)
  p.line(0,64,1280,64,'#eabd72',2)
  for (let i = 0; i < 26; i++) {
    const x = i*51
    const y = 7+(i*13)%48
    p.path('M'+x+' '+y+'q45 -4 167 -1',null,'#f1b5770d',1)
  }
  // Narrow brass edging picks up the same glint on both rails.
  const gleam = p.sweep(0,0,1280,0,
    '#ffd07a00',
    '#ffe5a6c7',
    '#feaf4600',
    '#ffecbba6',
    '#ffd07a00')
  p.line(0,2,1280,2,gleam,1.5)
  p.line(0,63,1280,63,gleam,1.5)
}

export function rivet(p,x,y) {
  p.oval(x,y,3,3,'#b67438','#080e1c',1)
  p.oval(x-0.5,y-1,1,1,cream)
}

export function seam(p,x) {
  // Raised bead between two sections of timber.
  p.line(x,6,x,60,'#996443',1)
  p.line(x+2,6,x+2,60,'#080f1b',1)
  rivet(p,x,8)
  rivet(p,x,58)
}
