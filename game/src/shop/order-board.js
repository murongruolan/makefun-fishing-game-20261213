import { guilds, orderTargets } from './tackle-shop-and-fishmonger-orders.js'
import { waters, phases } from '../depth/eight-waters-and-four-day-phases.js'
import { card } from '../ui/journal-frame.js'
import { cream, gold, steel, mint } from '../ui/letterpress.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'
import { gold as price } from '../ledger/counted-catches-and-day-worth-log.js'

export function orderBoard(p,s) {
  card(p,951,351,290,193)
  p.label('3 FISHMONGER ORDERS',967,374,16,gold,'left',204)
  p.label('1.5×',1224,374,20,mint,'right')
  s.book.orders.forEach((order,i) => {
    const y = 411+i*49
    const id = 'order:'+i
    if (s.hover===id) p.box(961,y-19,268,44,'#284c58',5)
    p.hit(id,961,y-19,268,44)
    const fish = species.find(f => f.family === order.family)
    p.line(964,y-23,1228,y-23,'#45636a')
    p.portrait(p,fish,995,y,49,0,0)
    p.label(order.buyer,1032,y-8,13,steel)
    p.label(guilds[order.family],1032,y+10,15,cream,'left',126)
    const status = order.filled ? '+'+price(order.bonus) : 'Open'
    p.label(status,1228,y,14,order.filled ? mint : gold,'right',66)
  })
}

export function visitOrder(s,i) {
  const order = s.book.orders[i]
  const leads = orderTargets(order,species,waters,phases)
  if (!leads.length) return
  const local = leads.find(t => t.water===s.water)
  const target = local || leads[0]
  s.page = 'atlas'
  s.focus = target.water.id
  s.preview = target.phase.id
  s.record = target.fish.id
}

export function loadout(p,s) {
  const { rig } = s
  card(p,39,454,594,90)
  const stats = [
    ['CAST REACH',rig.reach+'m'],
    ['SINK BAND',rig.min+'–'+rig.max+'m'],
    ['DRAG LIMIT',rig.strength+' kg']
  ]
  for (let i = 0; i < stats.length; i++) {
    const x = 138+i*198
    const [title,number] = stats[i]
    if (i>0) p.line(x-99,470,x-99,528,'#637777')
    p.label(title,x,479,16,steel,'center')
    p.label(number,x,515,31,mint,'center')
  }
}
