import { brushes } from './brushes.js'
import { lighting } from './light.js'
import { letterpress } from '../ui/letterpress.js'
import { seascape } from './seascape.js'
import { rail } from '../ui/boat-rail.js'
import { atlas } from '../ui/atlas.js'
import { outfitter } from '../ui/outfitter.js'
import { dayLog } from '../ui/day-log.js'

const pages = { atlas, shop:outfitter, log:dayLog }

export function canvasStack(portrait,drawDock) {
  const targets = []
  function toolsFor(id) {
    const canvas = document.getElementById(id)
    const c = canvas.getContext('2d',{ alpha:false })
    return {
      ...brushes(c),
      ...lighting(c),
      ...letterpress(c,targets),
      portrait
    }
  }
  const fishing = document.getElementById('fishing')
  const dock = toolsFor('dock')
  const sea = toolsFor('sea')
  const bottom = toolsFor('rail')
  const paper = toolsFor('paper')
  function describe(s) {
    if (s.page) {
      return 'Glasswater Almanac · '+s.page
    }
    return [
      s.water.name,
      s.phase.name,
      s.fight?.fish.name || s.mode,
      s.book.log.length+' catches'
    ].join(' · ')
  }
  let description
  function render(s) {
    const next = describe(s)
    if (description!==next) {
      document.querySelector('main').setAttribute('aria-label',next)
      description = next
    }
    targets.length = 0
    fishing.hidden = Boolean(s.page)
    paper.c.canvas.hidden = !s.page
    for (const p of [dock,sea,bottom,paper]) {
      p.hover = s.hover
    }
    if (s.page) {
      pages[s.page](paper,s)
    } else {
      drawDock(dock,s)
      seascape(sea,s)
      rail(bottom,s)
    }
  }
  return { render, targets }
}
