import { species } from '../depth/catalogue-of-56-fish-species.js'
import { brassScale } from './brass-scale.js'
import { gold, mint, cream, steel } from '../ui/letterpress.js'
import { panel } from '../ui/journal-frame.js'
import { shortName } from '../ui/tactics.js'

export function prizePlate(p,s,top) {
  panel(p,39,236,317,524)
  const fish = top && species[top.fish]
  const kg = top?.kg ?? 0
  const tone = p.wash(260,680,'#132f3e','#204d50','#102839')
  p.box(50,247,295,424,tone,6)
  p.glow(197,488,172,'#ffc56545')
  for (let i = 0; i < 36; i++) {
    const a = i*Math.PI/18
    p.local(197,500,a,1,1,() => {
      p.line(91,0,135,0,'#ffd58844',1.3)
    })
  }
  p.line(196,249,196,299,'#f3bc68',4)
  brassScale(p,196,380,kg,3,1.07)
  if (fish) {
    const x = fish.family === 1 ? 217 : 197
    p.portrait(p,fish,x,517,205,0,0)
  }
  p.label('HEAVIEST CATCH',197,594,15,gold,'center')
  const name = fish ? shortName(fish) : 'Awaiting first catch'
  p.label(name,197,623,21,cream,'center',275)
  const rank = fish?.rank === 3 ? 'TROPHY  ·  ' : ''
  p.label(rank+kg.toFixed(1)+' kg',197,651,19,mint,'center')
  const finished = s.book.complete
  const action = finished ?
    'Start day '+(s.book.day+1) :
    'Return to water'
  p.button(p,'close',action,58,691,279,48,true,18)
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
