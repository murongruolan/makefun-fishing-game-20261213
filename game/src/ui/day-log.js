import { harbor } from '../waters/lantern-harbor.js'
import { gold, cream } from './letterpress.js'
import { card, ink, teal, rust, sepia, gilt } from './parchment.js'
import { prizePlate } from '../ledger/prize-plate.js'
import { logbook } from '../ledger/logbook.js'
import { specimenGrid } from '../ledger/specimen-grid.js'
import { heaviest, dayWorth, gold as money, seasonBest, lifetimeCatches } from '../ledger/counted-catches-and-day-worth-log.js'
import { archive } from '../ledger/logbook.js'
import { shortName } from './tactics.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'

export function dayLog(p,s) {
  const { book } = s
  const top = heaviest(book)
  const prize = top ? top.kg.toFixed(1)+' kg  '+shortName(species[top.fish]) : '—'
  const status = book.complete ? ' COMPLETE' : ' IN PROGRESS'
  harbor(p,s)
  const title = 'DAY '+book.day+status
  p.label(title,397,40,36,cream,'left',602,'title')
  p.label(s.water.name.toUpperCase()+'   /   LANTERN NIGHT',398,82,18,gold,'left',557)
  p.label('BANK: '+money(book.bank),978,34,18,cream,'right',201)
  p.button(p,'close',book.complete ? 'Next day' : 'Back  Esc',859,61,119,34)
  card(p,371,121,870,99)
  const counters = [
    [478,'CATCHES COUNTED',book.log.length,ink,179],
    [697,"DAY'S WORTH",money(dayWorth(book)),rust,204],
    [1024,'HEAVIEST CATCH',prize,teal,389]
  ]
  for (const [x,title,value,color,width] of counters) {
    p.label(title,x,148,17,sepia,'center',width)
    p.label(value,x,187,33,color,'center',width,'title')
  }
  for (const x of [580,810]) {
    p.line(x,137,x,207,gilt,2)
  }
  prizePlate(p,s,top)
  if (s.history) archive(p,s,summary(book))
  else logbook(p,s)
  specimenGrid(p,s)
  if (book.history.length) {
    p.button(p,'history',s.history ? 'Today' : 'History',
      743,251,83,26,s.history,13)
  }
}

function summary(book) {
  const top = seasonBest(book)
  const text = [
    lifetimeCatches(book)+' catches',
    book.history.length+' days at sea'
  ]
  if (top) {
    text.push('Best '+top.kg.toFixed(1)+' kg')
  }
  return text.join('  ·  ')
}
