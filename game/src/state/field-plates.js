import { newBook } from './journal.js'
import { voyage } from './voyage.js'
import { dailyOrders } from '../shop/tackle-shop-and-fishmonger-orders.js'
import { landCatch, weigh } from '../ledger/counted-catches-and-day-worth-log.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'
import { hook } from '../fight/behavior.js'

// A portable journal checkpoint for the four stills. Normal play never
// reads it and photo mode never overwrites a player's local progress.
export function fieldPlate(page,sound) {
  const book = newBook()
  book.day = 3
  book.water = 3
  book.orders = dailyOrders(book.day)
  book.equipped = [4,10,15,20]
  book.slot = 3
  book.cadence = 1
  book.owned.push(4,10)
  book.bank = 1260
  for (const fish of species.slice(0,36)) {
    if ([24,26,27].includes(fish.id)) continue
    book.records[fish.id] = weigh(fish,0.31)
  }
  const tickets = [
    [3,2.8,0],
    [6,6.2,0],
    [11,4,0],
    [13,12,1],
    [18,6,1],
    [21,3,1],
    [22,4.5,1],
    [19,8.4,2],
    [25,9,2]
  ]
  if (page === 'log') {
    tickets.push([27,18.4,2],[24,3.1,2],[26,11.1,3])
    book.complete = true
  }
  for (const [id,kg,phase] of tickets) {
    book.phase = phase
    landCatch(book,species[id],kg)
  }
  const s = voyage(book,73,sound,true)
  // The physics clock is held still while canvas buffers are captured.
  // Tides and the ledger are pulled from the same book as in motion.
  s.time = 3.85
  if (page === 'fight') {
    s.mode = 'fight'
    s.fight = hook(species[27],18.4,42,18)
    s.fight.tension = 74
    s.fight.stamina = s.fight.capacity*0.83
    s.fight.elapsed = 0.82
    s.fight.age = 0.82
  } else {
    s.page = page
    if (page==='atlas') {
      // Preview the currently fished tide, not tomorrow's default.
      s.focus = book.water
      s.preview = book.phase
    }
    if (page==='log') s.record = 27
  }
  return s
}
