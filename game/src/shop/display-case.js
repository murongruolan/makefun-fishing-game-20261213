import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'
import { tackleIcon } from '../gear/tackle-icons.js'
import { gilt, ink, sepia, teal, rust } from '../ui/parchment.js'
import { itemStatus } from './tackle-shop-and-fishmonger-orders.js'

const sections = [
  'RODS  /  06',
  'REELS & LINES  /  06',
  'LURES & BAITS  /  08',
  'BOATS & SONAR  /  04'
]

export function displayCases(p,s) {
  sections.forEach((name,kind) => {
    const x = 39+kind*304
    p.label(name,x+3,129,19,rust)
    const items = gear.filter(entry => entry.kind===kind)
    items.forEach((item,j) => {
      const y = 149+j*50
      const key = 'item:'+item.id
      const active = s.item === item.id
      const fitted = s.book.equipped[kind] === item.id
      const hover = s.hover === key
      const color = active ? rust : fitted ? teal : gilt
      const fill = active ? '#ffc955' : hover ? '#ffdf89' : fitted ? '#cef1d9' : '#fff9e6'
      p.box(x,y,290,45,fill,6,color,active ? 2.5 : 1)
      p.oval(x+25,y+22,19,19,ink,gilt,1.5)
      tackleIcon(p,item,x+25,y+22,30)
      if (kind===2 && s.book.quick.includes(item.id)) {
        const slot = s.book.quick.indexOf(item.id)+1
        const tint = fitted ? '#ffe476' : '#fffada'
        p.oval(x+12,y+9,7,7,'#081c2e')
        p.label(slot,x+12,y+10,10,tint,'center')
      }
      p.label(item.name,x+53,y+15,17,ink,'left',152)
      p.label(item.spec,x+53,y+34,14,sepia,'left',150)
      const cost = itemStatus(s.book,item)
      p.label(cost,x+277,y+23,17,fitted ? teal : rust,'right',66)
      p.hit(key,x,y,290,45)
    })
  })
}

export function browse(s,delta) {
  s.item = (s.item + gear.length + delta)%gear.length
  s.notice = 0
}

export function selectItem(s,index) {
  s.item = index
  s.notice = 0
}
