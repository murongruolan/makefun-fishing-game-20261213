import { compass, rivet } from './compass.js'
import { waters, phases } from '../depth/eight-waters-and-four-day-phases.js'
import { postcard } from '../waters/postcards.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'

export const ink = '#192f3b'
export const sepia = '#694b32'
export const rust = '#953517'
export const teal = '#00645e'
export const gilt = '#b4782c'

export function card(p,x,y,w,h) {
  p.box(x+2,y+4,w,h,'#28162255',9)
  p.box(x,y,w,h,p.wash(y,y+h,'#fff9de','#ffedbf','#f0ce8a'),9,gilt,3)
  p.box(x+5,y+5,w-10,h-10,null,5,'#ca9754')
  for (const u of [x+9,x+w-9]) {
    rivet(p,u,y+9)
    rivet(p,u,y+h-9)
  }
}

export function storefront(p) {
  p.box(0,0,1280,800,ink)
  card(p,10,10,1260,780)
  compass(p,68,59,77)
  p.label('GLASSWATER   /   24 GEAR ITEMS',120,35,16,rust)
  p.label('Harbor Tackle & Boatwright',118,73,41,ink,'left',667,'title')
  p.line(39,104,1241,104,gilt,2)
  for (const [i,id] of ['atlas','log','close'].entries()) {
    const text = ['Waters [M]','Day log [L]','Back [Esc]'][i]
    p.button(p,id,text,822+i*143,59,133,32)
  }
}

export function passage(p,s) {
  p.label('8 WATERS',41,710,19,ink)
  p.label('4 TIDES',41,735,18,rust)
  p.label('Quick travel',41,758,14,sepia)
  for (const w of waters) {
    const x = 152+w.id*120
    const here = w.id===s.book.water
    const action = 'sail:'+w.id
    const hot = action===s.hover
    p.box(x,694,114,76,here ? teal : ink,6,hot ? rust : gilt,hot ? 3 : 1)
    const apex = species.find(f => f.home===w.id && f.rank===3)
    const watch = phases[apex.peak]
    p.local(x+3,697,0,1,0.6,() => postcard(p,w,watch,0,0,108))
    p.box(x+5,699,46,15,ink,3)
    p.label(watch.short,x+28,707,11,'#fff9d9','center')
    p.label(w.name,x+57,756,13,'#fff9d9','center',106)
    p.hit(action,x,694,114,76)
  }
  const phase = phases[s.book.phase]
  p.label(phase.short.toUpperCase(),1178,710,18,teal,'center')
  p.button(p,'next',phase.id===3 ? 'End day' : 'Next tide',
    1116,727,125,43,false,16)
}
