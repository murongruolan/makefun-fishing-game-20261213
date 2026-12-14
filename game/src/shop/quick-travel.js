import { cream, gold, mint, navy, steel } from '../ui/letterpress.js'
import { waters, phases } from '../depth/eight-waters-and-four-day-phases.js'
import { postcard } from '../waters/postcards.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'

// Postcards show the local trophy watch. Sailing does not advance time.
const destinations = waters.map(water => {
  const apex = species.find(f => f.home===water.id && f.rank===3)
  return {
    water,
    watch: phases[apex.peak],
    action: 'sail:'+water.id
  }
})

function ticket(p,s,entry) {
  const { water, watch, action } = entry
  const x = 152+water.id*120
  const here = water===s.water
  const hot = action===s.hover
  const border = hot ? mint : here ? gold : '#496978'
  const tint = here ? '#2e4d49' : navy
  p.box(x,694,114,76,tint,6,border,hot || here ? 2 : 1)
  p.local(x+3,697,0,1,0.6,() => {
    postcard(p,water,watch,0,0,108)
  })
  p.box(x+5,699,46,15,navy,3)
  p.label(watch.short,x+28,707,11,cream,'center')
  p.label(water.name,x+57,756,13,here ? gold : cream,'center',106)
  p.hit(action,x,694,114,76)
}

function clock(p,phase) {
  const label = phase.id===3 ? 'End day' : 'Next tide'
  p.label(phase.short.toUpperCase(),1178,710,18,mint,'center')
  p.button(p,'next',label,
    1116,727,
    125,43,
    false,16)
}

export function passage(p,s) {
  p.label('8 WATERS',41,710,19,cream)
  p.label('4 TIDES',41,735,18,gold)
  p.label('Quick travel',41,758,14,steel)
  for (const entry of destinations) {
    ticket(p,s,entry)
  }
  clock(p,s.phase)
}
