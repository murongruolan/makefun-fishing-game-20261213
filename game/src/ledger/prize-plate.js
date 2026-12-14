import { species } from '../depth/catalogue-of-56-fish-species.js'
import { brassScale } from './brass-scale.js'
import { gold, mint, cream, steel } from '../ui/letterpress.js'
import { shortName } from '../ui/tactics.js'
import { card } from '../ui/journal-frame.js'
import { harbor } from '../waters/lantern-harbor.js'

export function prizePlate(p,s,top) {
  const fish = top && species[top.fish]
  const kg = top?.kg ?? 0
  card(p,39,236,317,524)
  const vignette = p.box(50,247,295,333,'#102e3b',7)
  p.clip(vignette,() => {
    p.local(50,247,0,0.78,0.78,() => harbor(p,s))
    p.box(50,247,295,333,p.wash(247,580,'#052d3a2b','#0b344b88','#0d293b'))
    p.glow(197,433,172,'#ffca6861')
  })
  p.line(197,248,197,295,'#edb269',5)
  brassScale(p,197,369,kg,3,1.17)
  if (fish) {
    const x = fish.family === 1 ? 223 : 197
    const span = fish.family===1 ? 214 : 245
    const tilt = -0.06
    p.portrait(p,fish,x,515,span,tilt,0)
  }
  p.label('HARBOR WEIGH-IN',197,598,16,gold,'center')
  const name = fish ? shortName(fish) : 'Awaiting first catch'
  p.label(name,197,627,23,cream,'center',283,'title')
  const rank = fish?.rank === 3 ? 'TROPHY  ·  ' : ''
  p.label(rank+kg.toFixed(1)+' kg',197,659,22,mint,'center')
  const finished = s.book.complete
  const action = finished ?
    'Start day '+(s.book.day+1) :
    'Return to water'
  p.button(p,'close',action,58,691,279,49,true,19)
  if (!fish) {
    emptyPlate(p)
  }
}

function emptyPlate(p) {
  const x = 198
  const y = 526
  p.local(x,y,0,1,1,() => {
    const body = 'M-76 0 Q-27 -45 36 -10 L72 -30 L61 0 L72 30 L36 10 Q-27 45 -76 0Z'
    p.path(body,'#1f4751',steel,1.5)
    p.oval(-51,-3,4,4,steel)
    p.path('M-33 -14 Q-22 0 -33 14',null,steel,2)
  })
}
