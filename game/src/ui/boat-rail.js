import { timber, seam } from './compass.js'
import { gold, cream, mint, steel } from './letterpress.js'
import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'
import { tackleIcon } from '../gear/tackle-icons.js'
import { targetDepth } from '../rules/gear-changes-cast-depth-and-drag.js'
import { dragPosition } from '../gear/rigging.js'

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
    const x = 355+i*115
    const item = gear[id]
    const active = book.slot === i
    const action = 'lure:'+i
    const focus = active || s.hover === action
    p.box(x,8,109,50,active ? '#404038' : '#102431',6,
      focus ? gold : '#47606a',focus ? 2 : 1)
    tackleIcon(p,item,x+22,37,31)
    p.label(i+1,x+9,18,12,gold)
    p.label(item.name,x+45,22,14,cream,'left',60)
    p.label(item.spec,x+45,43,13,active ? gold : steel)
    p.hit(action,x,8,109,50)
  })
  seam(p,818)
  const brake = dragPosition(s)
  const value = s.hover==='brake' ? brake.label : brake.percent+'%'
  p.label('DRAG  '+value+'   [Q/E]',906,20,15,cream,'center',150)
  for (let i = 0; i < 20; i++) {
    const color = i<14 ? mint : '#fd9657'
    p.box(835+i*7.2,35,5.3,13,i<brake.ticks ? color : '#48606b',1)
  }
  p.hit('brake',835,29,145,27)
  seam(p,992)
  const depth = targetDepth(rig,s.water.bottom,s.trim)
  const fighting = s.mode === 'fight'
  const row1 = fighting ? 'Hold R / LMB reel   ·   Space slack' :
    'R / LMB cast   ·   Space twitch'
  const row2 = fighting ? 'A / D lean   ·   W lift   ·   Q / E drag' :
    '↑ ↓ depth '+depth.toFixed(1)+'m   ·   Esc retrieve'
  p.label(row1,1137,21,15,cream,'center',264)
  p.label(row2,1137,44,14,mint,'center',264)
}
