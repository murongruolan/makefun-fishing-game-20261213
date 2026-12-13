import { waters, phases } from '../depth/eight-waters-and-four-day-phases.js'
import { population } from '../rules/spots-tides-and-times-matter.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'
import { recommendedLure } from '../depth/twenty-four-rods-reels-lines-lures.js'
import { waterCard } from '../waters/postcards.js'
import { habitatChart } from './habitat-chart.js'
import { tideClock, tideNotes } from './tide-clock.js'
import { frame, panel } from './journal-frame.js'
import { cream, gold } from './letterpress.js'

export function atlas(p,s) {
  frame(p,s,'Coastal Waters & Tide Clock','8 WATERS  ·  4 DAY PHASES & TIDES')
  tideClock(p,s)
  for (const water of waters) {
    const x = 39+(water.id%4)*304
    const y = water.id < 4 ? 204 : 337
    waterCard(p,s,water,x,y)
  }

  const water = waters[s.focus]
  const phase = phases[s.preview]
  const rows = population(species,water,phase)
  panel(p,39,473,388,288)
  p.label('FIELD NOTES  /  0'+(water.id+1),59,500,15,gold)
  p.label(water.name,59,532,29,cream,'left',345,'title')
  const target = rows.find(row => row.species.id===s.record)
  if (target) {
    const fish = target.species
    const lure = recommendedLure(fish.family,target.depth)
    p.label(fish.name,59,567,18,gold,'left',343)
    p.label('Best at '+phases[fish.peak].name+'  /  '+fish.depth+'m',
      59,596,16,cream)
    p.label('Try '+lure.name+'  ·  '+lure.spec,59,629,17,gold)
    p.label('Travel keeps the current tide.',59,659,15,cream)
  } else {
    tideNotes(p,water,phase)
  }
  const here = water.id === s.book.water
  p.button(p,'travel',here ? 'Fish here  ↵' : 'Travel to water  ↵',
    59,690,193,50,true,17)
  p.button(p,'next',s.phase.id === 3 ? 'End day' : 'Next phase',
    263,690,144,50,false,16)
  habitatChart(p,water,rows,s)
}

export function previewWater(s,delta) {
  s.focus = (s.focus+delta+waters.length)%waters.length
}

export function previewTime(s,delta) {
  s.preview = (s.preview+delta+phases.length)%phases.length
}
