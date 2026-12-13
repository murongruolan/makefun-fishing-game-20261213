import { dailyOrders } from '../shop/tackle-shop-and-fishmonger-orders.js'
import { gear } from '../depth/twenty-four-rods-reels-lines-lures.js'

const key = 'glasswater:journal:1'

function validRig(book) {
  if (!Array.isArray(book.owned) || !Array.isArray(book.quick)) return false
  if (book.quick.length !== 4 || !book.quick.includes(book.equipped[2])) return false
  if (book.quick.some(id => gear[id]?.kind !== 2)) return false
  return book.equipped.every(id => book.owned.includes(id))
}

export function newBook() {
  return {
    day: 1,
    phase: 0,
    water: 0,
    complete: false,
    bank: 180,
    orders: dailyOrders(1),
    records: {},
    history: [],
    log: [],
    equipped: [0,6,13,20],
    owned: gear.filter(item => !item.cost).map(item => item.id),
    quick: [12,13,14,15],
    slot: 1,
    cadence: 0,
    sound: true,
    drag: 0.5
  }
}

export function save(book, storage) {
  try {
    const target = storage || window.localStorage
    target.setItem(key, JSON.stringify(book))
    return true
  } catch {
    return false
  }
}

export function resume(storage) {
  try {
    const source = storage || window.localStorage
    const book = JSON.parse(source.getItem(key))
    if (book?.day > 0 && validRig(book) &&
        Array.isArray(book.history) && Number.isFinite(book.drag) &&
        Number.isInteger(book.water) && Number.isInteger(book.phase) &&
        book.phase >= 0 && book.phase < 4 &&
        book.water >= 0 && book.water < 8 && book.orders.length === 3 &&
        book.quick.length === 4 && Array.isArray(book.log) &&
        book.equipped.length === 4 &&
        book.equipped.every((id,i) => gear[id]?.kind === i)) {
      if (![0,1,2].includes(book.cadence)) book.cadence = 0
      return book
    }
  } catch {
    // Disabled storage is fine for a single voyage.
  }
  return newBook()
}
