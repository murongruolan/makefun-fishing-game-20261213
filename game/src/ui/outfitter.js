import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'
import { rigStats } from '../rules/gear-changes-cast-depth-and-drag.js'
import { displayCases } from '../shop/display-case.js'
import { orderBoard, loadout } from '../shop/order-board.js'
import { compare, itemStatus } from '../shop/tackle-shop-and-fishmonger-orders.js'
import { gold as price, dayWorth } from '../ledger/counted-catches-and-day-worth-log.js'
import { tackleIcon } from '../gear/tackle-icons.js'
import { frame, card } from './journal-frame.js'
import { navy, cream, gold, steel, mint } from './letterpress.js'
import { passage } from '../shop/quick-travel.js'

export function outfitter(p,s) {
  const book = s.book
  const funds = "DAY'S WORTH: "+price(dayWorth(book))+'    /    BANK: '+price(book.bank)
  frame(p,s,'Harbor Tackle & Boatwright',funds,'24 GEAR ITEMS')
  displayCases(p,s)
  loadout(p,s)
  orderBoard(p,s)
  card(p,39,559,1202,117)
  const item = gear[s.item]
  const state = itemStatus(book,item)
  const slot = book.slot+1
  const buying = !book.owned.includes(item.id)
  const action = buying ? 'Buy & fit  /  '+state : state
  const desc = [
    'Extra flex cushions sudden runs and deep surges.',
    'A matched spool sets the safe load and retrieve rate.',
    'New lures replace slot '+slot+'. Use 1–4 to change slots.',
    'Higher sonar speeds up strikes and extends the bite window.'
  ][item.kind]
  p.oval(112,617,44,44,navy,'#b78644',3)
  tackleIcon(p,item,112,617,65)
  p.label(item.name,179,596,30,cream,'left',227,'title')
  p.label(compare(book,item,gear),421,596,24,mint,'left',487)
  p.label(desc,181,642,18,steel,'left',712)
  const notice = s.notice>0 ? s.message : preview(book,item)
  p.label(notice,1075,586,17,gold,'center',275)
  p.button(p,'buy',action,937,605,276,49,true,20)
  passage(p,s)
}

function preview(book,item) {
  const parts = book.equipped.slice()
  parts[item.kind] = item.id
  const rig = rigStats(gear,parts)
  if (item.kind === 1) {
    return Math.round(rig.cushion*100)+'% combined flex'
  }
  if (item.kind === 2) {
    return rig.min+'–'+rig.max+'m · slot '+(book.slot+1)
  }
  return 'Fitted reach  /  '+rig.reach+'m'
}
