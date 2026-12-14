import { compass, rivet } from './compass.js'
import { cream, gold, steel } from './letterpress.js'

const sections = [
  ['atlas','Waters  M'],
  ['shop','Tackle  B'],
  ['log','Day log  L']
]

export function frame(p,s,title,kicker,series='A L M A N A C') {
  p.box(0,0,1280,800,p.wash(0,800,
    '#173945','#0b1f30','#071526'))
  p.box(0,0,1280,800,p.sweep(0,0,1280,800,
    '#01525544','#03152800','#285e5944'))
  for (let j = 0; j < 18; j++) {
    const path = new Path2D()
    for (let i = 0; i <= 40; i++) {
      const x = 32*i
      const y = 54*j + Math.sin(i*0.65+j*0.61)*6
      path.lineTo(x,y)
    }
    p.path(path,null,'#a6ffeb0b',1)
  }
  p.box(10,10,1260,780,null,12,'#c89454',1.6)
  p.box(15,15,1250,770,null,9,'#7b6747')
  for (const x of [24,1256]) {
    rivet(p,x,24)
    rivet(p,x,776)
  }
  compass(p,66,61,72)
  p.label('G L A S S W A T E R   /   '+series,117,34,13,steel)
  p.label(title,115,72,38,cream,'left',658,'title')
  p.label(kicker,1238,39,17,gold,'right',439)
  if (s.book.complete) {
    p.label('Catch tickets settled',1104,77,16,steel,'right')
  } else {
    sections.forEach(([id,name],i) => {
      p.button(p,id,name,805+i*107,60,99,31,id===s.page)
    })
  }
  p.button(p,'close','Back  Esc',1126,60,112,31)
  p.line(39,108,1241,108,'#c89454',1.2)
}

export function panel(p,x,y,w,h) {
  // Rounded panels use a shared top-edge reflection.
  p.box(x,y,w,h,'#0b1e2ede',9,'#47646a',1.2)
  const shine = p.sweep(x,0,x+w,0,
    '#e2b77b00',
    '#e2b77b55',
    '#e2b77b00')
  p.line(x+9,y,x+w-9,y,shine)
}

export function card(p,x,y,w,h) {
  const enamel = p.wash(y,y+h,'#173a46','#102a39','#0b1c2b')
  p.box(x+2,y+4,w,h,'#040d1777',9)
  p.box(x,y,w,h,enamel,9,'#be8e50',1.6)
  p.box(x+5,y+5,w-10,h-10,null,5,'#64878355')
  for (const u of [x+9,x+w-9]) {
    rivet(p,u,y+9)
    rivet(p,u,y+h-9)
  }
}
