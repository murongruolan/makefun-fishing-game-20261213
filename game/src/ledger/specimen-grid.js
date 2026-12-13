import { species, ranks } from '../depth/catalogue-of-56-fish-species.js'
import { waters, phases } from '../depth/eight-waters-and-four-day-phases.js'
import { card, rust, ink, sepia, teal, gilt } from '../ui/parchment.js'
import { fieldMark } from '../species/field-guide.js'

export function specimenGrid(p,s) {
  const records = s.book.records
  const count = Object.keys(records).length
  card(p,860,236,381,524)
  p.label(count+' / 56',881,264,27,teal)
  const title = 'SPECIES  /  ALMANAC'
  p.label(title,1222,264,17,rust,'right',209)
  for (const fish of species) {
    const i = fish.id
    const x = 875 + (i%7)*51
    const y = 294 + Math.floor(i/7)*43
    const key = 'record:'+i
    const found = records[i] > 0
    const focus = s.record === i || s.hover === key
    const tint = found ? null : '#a49b78'
    const color = focus ? rust : gilt
    p.box(x,y,47,38,found ? '#fffbed' : '#efdfb9',5,color,focus ? 2.5 : 0.8)
    p.portrait(p,fish,x+25,y+19,33,0,0,false,tint)
    if (fish.rank === 3) {
      p.oval(x+40,y+6,2,2,rust)
    }
    p.hit(key,x,y,47,38)
  }
  const id = inspect(s)
  const fish = species[id]
  const water = waters[fish.home]
  const phase = phases[fish.peak]
  p.label(fish.name,881,661,21,ink,'left',337,'title')
  const note = water.name+'  ·  '+phase.short+'  ·  '+fish.depth+'m'
  p.label(note,881,693,15,sepia,'left',335)
  const best = records[id] ? records[id].toFixed(1)+' kg' : 'Not caught'
  p.label(ranks[fish.rank]+'  /  '+best,881,718,16,rust)
  p.label(fieldMark(fish),881,741,13,sepia,'left',336)
}

function inspect(s) {
  if (s.hover.startsWith('record:')) {
    const parts = s.hover.split(':')
    return Number(parts[1])
  }
  if (s.record >= 0) {
    return s.record
  }
  return s.book.water*7+6
}
