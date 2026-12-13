import { waters, phases } from '../depth/eight-waters-and-four-day-phases.js'
import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'
import { species } from '../depth/catalogue-of-56-fish-species.js'
import { population } from '../rules/spots-tides-and-times-matter.js'
import { rigStats } from '../rules/gear-changes-cast-depth-and-drag.js'

export function refresh(s) {
  s.water = waters[s.book.water]
  s.phase = phases[s.book.phase]
  s.rig = rigStats(gear, s.book.equipped)
  s.rows = population(species, s.water, s.phase)
}

export function voyage(book, seed, sound, photo = false) {
  const s = {
    book, sound, photo,
    time: 0,
    mode: 'idle',
    page: book.complete ? 'log' : '',
    keys: {},
    charge: 0,
    trim: 0.5,
    cast: null,
    fight: null,
    landing: null,
    message: '',
    notice: 0,
    preview: book.phase,
    focus: book.water,
    item: 5,
    record: -1,
    offset: 0,
    hover: '',
    random() {
      seed = (1664525*seed + 1013904223) >>> 0
      return seed / 4294967296
    }
  }
  refresh(s)
  return s
}

export function report(s, message, seconds = 2.2) {
  s.message = message
  s.notice = seconds
}

export function tripHint(s) {
  const { book } = s
  if (!book.log.length && !book.history.length) {
    return 'Tap for full reach · Esc to retrieve'
  }
  const due = book.orders.filter(o => !o.filled).length
  if (due) return due+' harbor orders open [B]'
  return 'All orders filled · log [L]'
}

export function clearLine(s) {
  s.keys = {}
  s.mode = 'idle'
  s.cast = null
  s.fight = null
  s.landing = null
}
