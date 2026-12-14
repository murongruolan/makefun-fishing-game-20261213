import './rules/spots-tides-and-times-matter.js'
import './rules/gear-changes-cast-depth-and-drag.js'
import './rules/read-fish-runs-and-leaps-not-mashing.js'
import './feel/bite-ripple-reads-in-the-frame.js'
import './feel/curved-line-tension-and-rod-bend.js'
import './feel/catch-lands-with-visible-weight.js'
import './depth/catalogue-of-56-fish-species.js'
import { conditions } from './depth/eight-waters-and-four-day-phases.js'
import './depth/twenty-four-rods-reels-lines-lures.js'
import { anatomicalPainter } from './species/anatomical-fish-species-painter.js'
import './water/mood-sky-and-cutaway-depth-strata.js'
import { dryDock } from './ui/dry-dock-hud-stays-out-of-water.js'
import { dayWorth, gold } from './ledger/counted-catches-and-day-worth-log.js'
import './shop/tackle-shop-and-fishmonger-orders.js'
import { createSound } from './audio/water-reel-drag-and-splash-synth.js'
import { canvasStack } from './render/canvas-stack.js'
import { illustrator } from './species/field-guide.js'
import { tactics } from './ui/tactics.js'
import { compass, timber, seam } from './ui/compass.js'
import { voyage } from './state/voyage.js'
import { fieldPlate } from './state/field-plates.js'
import { resume } from './state/journal.js'
import { keyboard } from './state/keyboard.js'
import { pointer } from './state/pointer.js'
import { animate } from './state/simulation.js'

function drawDock(p,s) {
  dryDock(p,s,{
    compass, timber, seam,
    tactics, gold, worth: dayWorth,
    weather: conditions(s.book.day,s.water,s.phase)
  })
}

function start() {
  const plate = new URLSearchParams(location.search).get('plate')
  const sound = createSound()
  const portrait = illustrator(anatomicalPainter)
  const view = canvasStack(portrait,drawDock)

  if (['fight','atlas','shop','log'].includes(plate)) {
    view.render(fieldPlate(plate,sound))
    return
  }

  const session = voyage(resume(),Date.now(),sound)
  keyboard(session)
  pointer(session,view.targets)
  animate(session,view.render)
}

start()
