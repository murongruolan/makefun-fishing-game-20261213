import { refresh, report, clearLine } from './voyage.js'
import { stow } from '../gear/rigging.js'
import { dailyOrders } from '../shop/tackle-shop-and-fishmonger-orders.js'
import { turnPage } from '../ledger/counted-catches-and-day-worth-log.js'

export function closeBook(s) {
  if (s.book.complete) {
    turnPage(s.book,dailyOrders(s.book.day+1))
    refresh(s)
    stow(s)
    report(s,'New orders · visit the harbor [B]')
  }
  s.page = ''
  s.keys = {}
  s.hover = ''
}

export function openPage(s,name) {
  if (s.mode !== 'idle') {
    if (s.mode === 'soak') report(s,'Esc to retrieve before opening the journal')
    return
  }
  if (s.page === name) return closeBook(s)
  if (s.book.complete) {
    report(s,'Weigh-in closed · start a new day first')
    return
  }
  s.focus = s.book.water
  s.preview = s.book.phase
  s.offset = 0
  s.record = -1
  s.history = false
  s.notice = 0
  s.page = name
  s.keys = {}
  s.hover = ''
}

export function travel(s) {
  if (!['shop','atlas'].includes(s.page) || s.book.complete) return
  const from = s.water.name
  s.book.water = s.focus
  refresh(s)
  closeBook(s)
  if (s.water.name !== from) {
    report(s,s.water.cover+' water  ·  '+s.water.bottom+'m shelf')
  }
  stow(s)
}

export function advance(s) {
  if (s.mode !== 'idle') return
  if (s.book.complete) return closeBook(s)
  clearLine(s)
  if (s.book.phase === 3) {
    s.history = false
    s.book.complete = true
    s.offset = 0
    s.page = 'log'
  } else {
    s.preview = ++s.book.phase
    refresh(s)
  }
  stow(s)
}
