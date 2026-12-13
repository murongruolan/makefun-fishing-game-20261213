import { tells, sweetSpot } from '../rules/read-fish-runs-and-leaps-not-mashing.js'
import { forecast } from '../cast/feeding.js'
import { power, retrieveHint } from '../cast/hand-controls.js'
import { tripHint } from '../state/voyage.js'
import { castRange, dragAdvice } from '../rules/gear-changes-cast-depth-and-drag.js'
import { warning } from '../fight/behavior.js'
import { gold } from '../ledger/counted-catches-and-day-worth-log.js'
import { cream, mint, scarlet, gold as brass } from './letterpress.js'
import { fightMeters } from './dry-dock-hud-stays-out-of-water.js'
import { perfectHookset } from '../cast/strike-window.js'

export function shortName(fish) {
  return fish.name.replace(' Striped','').toUpperCase()
}

function advice(s) {
  const { cast, fight:f, landing:l } = s
  if (s.mode === 'aim') {
    const range = castRange(s.rig,power(s))
    return ['CAST REACH',range+'m   ·   RELEASE TO CAST','Esc to cancel',mint]
  }
  if (f) {
    const [action,defaultAnswer] = tells[f.move]
    const answer = f.move === 'glide' ?
      dragAdvice(s.rig,f.kg,s.book.drag).toUpperCase() : defaultAnswer
    const kg = f.kg.toFixed(1)
    const tension = Math.round(f.tension)
    const tone = tension>78 ? scarlet : sweetSpot(tension) ? mint : cream
    const soon = warning(f)
    const title = f.perfect && f.age<0.86 ? 'PERFECT HOOKSET!' :
      'HOOKED: '+shortName(f.fish)+'  ·  '+kg+' kg'
    return [
      soon ? title+'  /  NEXT: '+tells[soon][0] : title,
      action+'  →  '+answer,
      '',
      tone
    ]
  }
  if (l) {
    const trophy = l.fish.rank === 3
    return [
      shortName(l.fish),
      l.kg.toFixed(1)+' kg   ·   '+(trophy ? 'TROPHY!' : 'LANDED!'),
      l.ticket ? '+'+gold(l.ticket.paid)+'   /   Entered in day log' : 'Weighing…',
      mint
    ]
  }
  if (s.mode === 'bite') {
    const hook = perfectHookset(s) ? 'PERFECT HOOKSET WINDOW' : 'FLOAT DOWN'
    return [shortName(cast.fish)+'  ·  '+s.rig.lure.name.toUpperCase(),
      'BITE! PRESS [SPACE] TO HOOKSET!',hook,mint]
  }
  if (s.mode === 'nibble') {
    return ['HALF DIP  ·  HOLD STILL','NIBBLE… WAIT FOR THE PLUNGE',
      'Strike only when the float goes under',mint]
  }
  const { target } = forecast(s,cast || undefined)
  let tip = target ? 'Likely: '+target.name : 'No feeding fish · change depth'
  if (target && s.mode==='soak' && cast.wait<1.2) tip = retrieveHint(s)
  if (target && s.mode==='idle' && Math.floor(s.time/5)%2) tip = tripHint(s)
  const idle = s.mode === 'idle'
  const action = idle ? 'CLICK TO CAST  /  HOLD TO AIM' : 'WATCH THE FLOAT  ·  CLICK TO STRIKE'
  const info = idle ? 'GLASSWATER  /  ALMANAC' :
    cast.range+'m OUT   ·   '+(cast.offer ?? cast.depth).toFixed(1)+'m DEEP'
  return [info,s.notice>0 ? s.message : action,tip,mint]
}

export function tactics(p,s,x,width) {
  const [top,main,below,tone] = advice(s)
  p.label(top,x,13,18,cream,'center',width)
  p.label(main,x,34,s.mode==='bite' ? 24 : 21,tone===scarlet ? tone : brass,'center',width)
  if (s.fight) fightMeters(p,s.fight)
  else p.label(below,x,54,14,tone,'center',width)
}
