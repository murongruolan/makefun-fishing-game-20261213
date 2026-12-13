import { species } from '../depth/catalogue-of-56-fish-species.js'
import { brassScale } from './brass-scale.js'
import { gold, mint, cream, steel } from '../ui/letterpress.js'
import { shortName } from '../ui/tactics.js'

export function prizePlate(p,s,top) {
  const fish = top && species[top.fish]
  const kg = top?.kg ?? 0
  p.glow(188,444,194,'#ffc56563')
  for (let i = 0; i < 36; i++) {
    const a = i*Math.PI/18
    p.local(188,464,a,1,1,() => {
      p.line(97,0,163,0,'#ffd58866',1.6)
    })
  }
  p.line(188,227,188,299,'#f3bc68',6)
  const scaleX = 188
  const scaleY = 359
  brassScale(p,scaleX,scaleY,kg,3,1.4)
  if (fish) {
    const x = fish.family === 1 ? 221 : 188
    const span = fish.family===1 ? 259 : 281
    const tilt = -0.06
    p.portrait(p,fish,x,521,span,tilt,0)
  }
  p.label('HARBOR WEIGH-IN',188,601,17,gold,'center')
  const name = fish ? shortName(fish) : 'Awaiting first catch'
  p.label(name,188,631,25,cream,'center',342,'title')
  const rank = fish?.rank === 3 ? 'TROPHY  ·  ' : ''
  p.label(rank+kg.toFixed(1)+' kg',188,665,25,mint,'center')
  const finished = s.book.complete
  const action = finished ?
    'Start day '+(s.book.day+1) :
    'Return to water'
  p.button(p,'close',action,48,702,279,54,true,20)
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
