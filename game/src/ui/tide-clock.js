import { phases } from '../depth/eight-waters-and-four-day-phases.js'
import { cream, navy, gold, steel, mint } from './letterpress.js'

export function tideClock(p,s) {
  for (const phase of phases) {
    const { id, time, tide, short } = phase
    const x = 39+id*304
    const selected = id === s.preview
    const active = id === s.book.phase
    const key = 'phase:'+id
    const ink = selected ? navy : cream
    const rim = selected ? gold : s.hover===key ? mint : '#58717b'
    p.box(x,123,290,63,selected ? gold : '#153443',7,rim,1.6)
    p.oval(x+36,154,22,22,phase.sky[0],ink,1.5)
    p.oval(x+36,152,12,12,phase.sun)
    if (id === 3) {
      p.oval(x+41,148,10,10,phase.sky[0])
    } else {
      for (let j = 0; j < 3; j++) {
        p.line(x+22,157+j*4,x+50,157+j*4,phase.sky[1],2.4)
      }
    }
    p.label(short.toUpperCase(),x+73,143,20,ink)
    p.label(time+'  /  '+tide,x+73,168,15,selected ? navy : steel)
    if (active) {
      p.label('NOW',x+273,144,14,ink,'right')
    }
    if (selected && !active) {
      p.label('SCOUT',x+273,144,13,ink,'right')
    }
    const base = yForTide(phase)
    for (let i = 0; i < 4; i++) {
      const high = 4 + (i+base)%4*3
      const pos = x+248+i*7
      p.line(pos,175,pos,175-high,ink,3)
    }
    p.hit(key,x,123,290,63)
  }
}

function yForTide(phase) {
  return [1,0,3,2][phase.id]
}

export function tideNotes(p,water,phase) {
  const current = Math.round(phase.flow*100)
  p.label(phase.name+'  ·  '+phase.tide,59,567,19,gold)
  p.label(water.bed+' / '+water.cover+'   ·   '+current+'% current',
    59,597,16,cream)
  p.label('Feeding depths shift with the tide.',
    59,632,16,steel)
  p.label('Scout a watch above. Travel keeps time.',
    59,658,15,steel)
}
