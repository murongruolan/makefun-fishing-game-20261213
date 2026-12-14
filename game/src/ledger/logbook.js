import { cream, steel, mint, gold } from '../ui/letterpress.js'
import { card } from '../ui/journal-frame.js'
import { gold as money } from './counted-catches-and-day-worth-log.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'
import { phases } from '../depth/eight-waters-and-four-day-phases.js'

export function logbook(p,s) {
  const { log } = s.book
  card(p,371,236,474,524)
  p.label('FISHMONGER RECEIPTS',389,262,18,gold)
  p.label('ORDER',721,262,13,steel,'right')
  if (!s.book.history.length) p.label('TOTAL',824,262,13,steel,'right')
  const rows = log.slice(s.offset,s.offset+12)
  rows.forEach((ticket,i) => {
    const fish = species[ticket.fish]
    const name = fish.name.replace(' Striped','')
    const y = 302+i*34
    const phase = phases[ticket.phase]
    const color = fish.rank === 3 ? gold : cream
    if (!(i%2)) p.box(383,y-16,448,32,'#1b3b49',4)
    if (fish.rank===3) p.box(383,y-16,448,32,'#57412277',4)
    p.oval(396,y,5,5,phase.sky[1],steel)
    p.label(name,411,y,16,color,'left',168)
    p.label(ticket.kg.toFixed(1)+' kg',646,y,14,steel,'right',65)
    const extra = ticket.bonus ? '+'+money(ticket.bonus) : '—'
    p.label(extra,722,y,14,ticket.bonus ? mint : steel,'right')
    p.label(money(ticket.paid),821,y,17,color,'right',81)
  })
  if (log.length === 0) {
    p.label('No catches yet. Cast at a feeding depth.',
      608,439,18,cream,'center')
  }
  const bonus = log.reduce((sum,t) => sum+t.bonus,0)
  p.line(387,703,830,703,'#51727b')
  p.label('Includes '+money(bonus)+' in order bonuses',389,730,15,mint)
  if (log.length > 12) {
    p.button(p,'prev','‹',734,714,42,31)
    p.button(p,'more','›',786,714,42,31)
  }
}

export function scrollLog(s,delta) {
  const last = Math.floor((s.book.log.length-1)/12)*12
  s.offset = Math.max(0,Math.min(last,s.offset+delta))
}

export function archive(p,s,summary) {
  card(p,371,236,474,524)
  p.label('RECENT VOYAGES',389,262,17,gold)
  p.label(summary,389,728,14,steel,'left',431)
  for (const [i,page] of s.book.history.slice(0,12).entries()) {
    const y = 303+i*34
    p.label('Day '+page.day,394,y,16,cream)
    p.label(page.count+' caught',499,y,14,steel)
    const mass = page.best ? page.best.kg.toFixed(1)+' kg' : '—'
    p.label(mass,686,y,15,gold,'right')
    p.label(money(page.total),819,y,16,mint,'right')
  }
}
