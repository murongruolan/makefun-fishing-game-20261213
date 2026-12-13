import { atmosphere, cutaway } from '../water/mood-sky-and-cutaway-depth-strata.js'
import { surfaceLight } from '../water/wave-crests.js'
import { plankton, sunbeams } from '../water/caustics.js'
import { cloudbanks } from '../waters/cloudbanks.js'
import { headlands } from '../waters/headlands.js'
import { beacon } from '../waters/beacon.js'
import { forest } from '../waters/kelp.js'
import { reefCover } from '../waters/reef-cover.js'
import { seabed } from '../waters/seabed.js'
import { shoal } from './shoal.js'
import { pier } from './timber-pier.js'
import { angler, lamp } from './angler.js'
import { fishingLine } from './terminal-tackle.js'
import { brassScale } from '../ledger/brass-scale.js'
import { hullDip, landingDeck } from '../feel/catch-lands-with-visible-weight.js'
import { plunge } from '../feel/bite-ripple-reads-in-the-frame.js'
import { weatherStrength } from '../depth/eight-waters-and-four-day-phases.js'

export function seascape(p,s) {
  const { water, phase, time } = s
  const dip = hullDip(s.landing)
  const weather = weatherStrength(s.book.day,water,phase)
  const wind = time*water.wind*weather.wind
  atmosphere(p,water,phase)
  cloudbanks(p,phase,wind)
  headlands(p,water,phase)
  beacon(p,phase,time)
  if (weather.mist) {
    p.layer(weather.mist,() => {
      const fog = p.wash(90,195,phase.sun+'00',phase.sun)
      p.box(0,90,1280,103,fog)
    })
  }
  cutaway(p,water,phase)
  forest(p,wind,false,water)
  sunbeams(p,phase,wind)
  seabed(p,water)
  reefCover(p,water,time)
  plankton(p,time)
  surfaceLight(p,phase,wind)
  shoal(p,s)
  forest(p,wind,true,water)
  pier(p,water,s.rig.boat.id,dip)
  lamp(p,phase.id === 3)
  angler(p,s,dip)
  if (s.landing) {
    landingDeck(p,s.landing,brassScale,plunge)
  } else {
    fishingLine(p,s,dip)
  }
}
