import { newBook } from './journal.js'
import { voyage } from './voyage.js'
import { dailyOrders } from '../shop/tackle-shop-and-fishmonger-orders.js'
import { landCatch, weigh } from '../ledger/counted-catches-and-day-worth-log.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'
import { hook } from '../fight/behavior.js'
import { castOff } from '../cast/trajectory.js'
import { update } from './simulation.js'

function noonStrike(book,sound) {
  book.day = 2
  book.water = 4
  book.orders = dailyOrders(2)
  book.equipped = [2,8,14,20]
  book.owned.push(2,8)
  book.slot = 2
  book.cadence = 1
  for (const [id,kg,phase] of [[22,4,0],[28,2,0],[21,3,1],[25,9,1],[33,9.5,1]]) {
    book.phase = phase
    landCatch(book,species[id],kg)
  }
  const s = voyage(book,1375,sound,true)
  s.trim = 2/3
  castOff(s,1)
  for (let i=0; i<540 && s.mode!=='bite'; i++) update(s,1/60)
  for (let i=0; i<19; i++) update(s,1/60)
  return s
}

// A portable journal checkpoint for the four stills. Normal play never
// reads it and photo mode never overwrites a player's local progress.
export function fieldPlate(page,sound) {
  const book = newBook()
  if (page==='bite') return noonStrike(book,sound)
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
    [3,2.8,0], [6,6.2,0], [11,4,0],
    [13,12,1], [18,6,1], [21,3,1],
    [22,4.5,1], [19,8.4,2], [25,9,2]
  ]
  if (page === 'log') {
    tickets.push([27,18.4,2],[24,3.1,2],[26,11.1,3])
    book.complete = true
    book.water = 7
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
    if (page==='log') s.record = 27
  }
  return s
}
