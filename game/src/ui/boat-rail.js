import { timber, seam } from './compass.js'
import { gold, cream, mint, steel } from './letterpress.js'
import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'
import { tackleIcon } from '../gear/tackle-icons.js'
import { targetDepth } from '../rules/gear-changes-cast-depth-and-drag.js'
import { dragPosition } from '../gear/rigging.js'
import { retrieves, cadenceOf } from '../cast/retrieve-cadence.js'

export function rail(p,s) {
  const { book, rig } = s
  timber(p)
  tackleIcon(p,rig.rod,30,32,42)
  p.label(rig.rod.name,58,21,17,cream,'left',107)
  p.label(rig.reach+'m reach',58,44,14,gold)
  seam(p,172)
  tackleIcon(p,rig.reel,199,33,37)
  p.label(rig.reel.name,225,21,16,cream,'left',113)
  p.label(rig.strength+' kg limit',225,44,14,gold)
  seam(p,343)
  book.quick.forEach((id,i) => {
    const x = 351+i*99
    const item = gear[id]
    const active = book.slot === i
    const action = 'lure:'+i
    const focus = active || s.hover === action
    p.box(x,8,94,50,active ? '#404038' : '#102431',6,
      focus ? gold : '#47606a',focus ? 2 : 1)
    tackleIcon(p,item,x+17,37,26)
    p.label(i+1,x+9,18,12,gold)
    p.label(item.name,x+33,22,14,cream,'left',57)
    p.label(item.spec,x+33,43,13,active ? gold : steel,'left',57)
    p.hit(action,x,8,94,50)
  })
  const active = cadenceOf(book)
  p.box(750,8,135,50,'#163b40',12,gold,1.5)
  retrieves.forEach(({key},i) => {
    const x = 775+42*i
    const id = 'cadence:'+i
    const hot = key===active.key || s.hover===id
    if (hot) p.box(x-17,11,34,19,gold,6)
    p.label('['+key.toUpperCase()+']',x,21,14,hot ? '#172432' : cream,'center')
    p.hit(id,x-20,8,40,50)
  })
  p.label(active.name.toUpperCase(),817,44,17,gold,'center')
  const brake = dragPosition(s)
  const value = s.hover==='brake' ? brake.label : brake.percent+'%'
  p.label('DRAG '+value+' [Q/E]',962,20,14,cream,'center',130)
  for (let i = 0; i < 20; i++) {
    const color = i<14 ? mint : '#fd9657'
    p.box(899+i*6.4,35,4.8,13,i<brake.ticks ? color : '#48606b',1)
  }
  p.hit('brake',899,29,128,27)
  seam(p,1038)
  const depth = targetDepth(rig,s.water.bottom,s.trim)
  const fighting = s.mode === 'fight'
  const row1 = fighting ? 'Hold R / LMB reel   ·   Space slack' :
    'R / LMB cast  ·  Space strike'
  const row2 = fighting ? 'A / D lean   ·   W lift   ·   Q / E drag' :
    '↑ ↓ depth '+depth.toFixed(1)+'m   ·   Esc retrieve'
  p.label(row1,1159,21,15,cream,'center',222)
  p.label(row2,1159,44,14,mint,'center',222)
}
