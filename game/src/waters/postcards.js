import { atmosphere, cutaway } from '../water/mood-sky-and-cutaway-depth-strata.js'
import { headlands } from './headlands.js'
import { cloudbanks } from './cloudbanks.js'
import { beacon } from './beacon.js'
import { surfaceLight } from '../water/wave-crests.js'
import { phases } from '../depth/eight-waters-and-four-day-phases.js'
import { gold, cream, mint, navy } from '../ui/letterpress.js'

// Draw the same coastline as the playable scene, cropped to the horizon.
export function postcard(p,water,phase,x,y,width) {
  const mask = p.box(x,y,width,73,navy,6)
  p.clip(mask,() => {
    p.local(x,y,0,width/1280,0.285,() => {
      atmosphere(p,water,phase)
      cloudbanks(p,phase,3)
      headlands(p,water,phase)
      if (water.id === 3 || water.id === 5) beacon(p,phase,0)
      cutaway(p,water,phase)
      surfaceLight(p,phase,0)
    })
  })
}

export function waterCard(p,s,water,x,y) {
  const id = 'water:'+water.id
  const selected = s.focus === water.id
  const home = s.book.water === water.id
  const hot = s.hover === id
  const color = selected ? gold : hot ? mint : '#47616e'
  const phaseIndex = selected ?
    s.preview :
    water.id%4
  const phase = phases[phaseIndex]
  p.box(x,y,290,119,selected ? '#364039' : '#132e3a',8,color,
    selected ? 3 : 1)
  postcard(p,water,phase,x+5,y+5,280)
  p.box(x+12,y+12,38,24,navy,4)
  p.label('0'+(water.id+1),x+31,y+25,15,gold,'center')
  if (home) {
    p.box(x+210,y+12,67,24,navy,4)
    p.label('HERE',x+244,y+25,13,mint,'center')
  }
  p.label(
    water.name,x+12,y+98,
    19,selected ? gold : cream,
    'left',215,'title'
  )
  p.label(water.bottom+'m',x+277,y+98,16,mint,'right')
  p.hit(id,x,y,290,119)
}
