import { save } from '../state/journal.js'
import { refresh, report } from '../state/voyage.js'
import { fit, purchase } from '../shop/tackle-shop-and-fishmonger-orders.js'
import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'

export function dragPosition(s) {
  const { drag } = s.book
  const percent = Math.round(100*drag)
  const load = drag*s.rig.strength
  return {
    percent,
    label:load.toFixed(1)+' kg',
    ticks:Math.round(20*drag)
  }
}

export function stow(s) {
  if (!s.photo && !save(s.book)) {
    report(s,'Storage unavailable · session only')
  }
}

export function setBrake(s,value) {
  // Pointer and key adjustments share the same discrete brake setting.
  const next = Math.min(1,Math.max(0,value))
  s.book.drag = Math.round(next*100)/100
  stow(s)
}

export function swapLure(s,slot) {
  if (s.mode !== 'idle') {
    report(s,'Retrieve the line first · Esc')
    return
  }
  const item = gear[s.book.quick[slot]]
  fit(s.book,item,slot)
  s.trim = 0.5
  refresh(s)
  stow(s)
  s.sound.cue('tap')
}

export function buyItem(s) {
  const item = gear[s.item]
  if (s.mode !== 'idle') return
  if (!purchase(s.book,item)) {
    report(s,'Short by ' + (item.cost-s.book.bank) + 'g')
    return
  }
  refresh(s)
  s.sound.cue('tap')
  report(s,item.name + ' equipped')
  stow(s)
}

export function trimLure(s, amount) {
  if (s.fight || s.landing || s.mode==='bite' || s.mode==='nibble') return
  s.trim = Math.min(1,Math.max(0,s.trim + amount))
  if (s.cast) {
    s.cast.trim = s.trim
    s.cast.wait = 0
    s.cast.interest = 0
  }
}
