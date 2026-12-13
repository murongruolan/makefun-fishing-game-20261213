import { frame } from './journal-frame.js'
import { gold, mint, cream, steel } from './letterpress.js'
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
  const kicker = 'DAY '+book.day+status+'   /   BANK: '+money(book.bank)
  frame(p,s,'Weigh-in Log & Almanac',kicker)
  p.box(39,124,1202,96,'#153343',8,'#8e7752')
  const counters = [
    [154,'CATCHES COUNTED',book.log.length,cream,208],
    [424,"DAY'S WORTH",money(dayWorth(book)),gold,274],
    [903,'HEAVIEST CATCH',prize,mint,613]
  ]
  for (const [x,title,value,color,width] of counters) {
    p.label(title,x,148,16,steel,'center',width)
    p.label(value,x,187,32,color,'center',width,'title')
  }
  for (const x of [267,581]) {
    p.line(x,137,x,207,'#6e8582')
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
