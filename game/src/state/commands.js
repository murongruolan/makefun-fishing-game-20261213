import { openPage, closeBook, advance, travel } from './day-clock.js'
import { swapLure, buyItem, setBrake, stow } from '../gear/rigging.js'
import { selectItem } from '../shop/display-case.js'
import { scrollLog } from '../ledger/logbook.js'
import { clearLine } from './voyage.js'
import { visitOrder } from '../shop/order-board.js'
import { selectRetrieve } from '../cast/retrieve-cadence.js'

export function activate(s,action,x) {
  if (!action) return
  const [key,id] = action.split(':')
  const index = Number(id)
  const book = s.book
  if (key !== 'brake') s.sound.cue('tap')
  switch (key) {
    case 'atlas':
    case 'shop':
    case 'log':
      return openPage(s,key)
    case 'next':
      return advance(s)
    case 'close':
      if (s.page) closeBook(s)
      else if (s.mode !== 'land') clearLine(s)
      break
    case 'phase':
      s.preview = index
      break
    case 'water':
      s.focus = index
      break
    case 'travel':
      return travel(s)
    case 'sail':
      if (s.page!=='shop') return
      s.focus = index
      return travel(s)
    case 'item':
      return selectItem(s,index)
    case 'buy':
      return buyItem(s)
    case 'record':
      s.record = index
      break
    case 'order':
      if (s.page==='shop') visitOrder(s,index)
      break
    case 'inspect':
      if (s.page==='atlas') s.record = index
      break
    case 'history':
      s.history = !s.history
      break
    case 'more':
    case 'prev':
      return scrollLog(s,key==='more' ? 12 : -12)
    case 'brake':
      return setBrake(s,(x-899)/128)
    case 'lure':
      return swapLure(s,index)
    case 'cadence':
      if (selectRetrieve(s,index)) stow(s)
      break
    case 'sound':
      book.sound = !book.sound
      s.sound.enable(book.sound)
      stow(s)
  }
}
