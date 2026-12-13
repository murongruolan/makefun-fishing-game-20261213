// Store mass as integer hectograms on every ticket. The scale, individual
// sales and personal records must agree down to the last displayed digit.
export function weigh(fish, roll) {
  const units = Math.round(fish.mass * (7 + roll * 5))
  return Math.max(1, units) / 10
}

export function quote(fish, kg) {
  const premium = [0, 30, 65, 116][fish.rank]
  return 40 + Math.round(kg * 10) + premium
}

export function dayWorth(book) {
  return book.log.reduce((total, ticket) => total + ticket.paid, 0)
}

export function heaviest(book) {
  return book.log.reduce((top, row) =>
    !top || row.kg > top.kg ? row : top, null)
}

export function seasonBest(book) {
  let record = heaviest(book)
  for (const page of book.history) {
    if (!page.best) continue
    if (!record || record.kg < page.best.kg) record = page.best
  }
  return record
}

export function lifetimeCatches(book) {
  return book.history.reduce((n,page) => n+page.count,book.log.length)
}

export function landCatch(book, fish, kg) {
  const base = quote(fish, kg)
  const order = book.orders.find(o => o.family === fish.family && !o.filled)
  const bonus = order ? Math.round(base / 2) : 0
  const previous = book.records[fish.id] || 0
  const ticket = {
    fish: fish.id,
    phase: book.phase,
    water: fish.home,
    kg, base, bonus,
    paid: base + bonus,
    record: kg > previous
  }
  if (order) {
    order.filled = true
    order.bonus = bonus
    order.ticket = book.log.length
  }
  book.records[fish.id] = Math.max(previous, kg)
  book.bank += ticket.paid
  book.log.push(ticket)
  return ticket
}

export function turnPage(book, orders) {
  const total = dayWorth(book)
  const best = heaviest(book)
  book.history.unshift({
    day: book.day,
    count: book.log.length,
    best,
    total
  })
  book.history.length = Math.min(30, book.history.length)
  book.day++
  book.phase = 0
  book.log = []
  book.orders = orders
  book.complete = false
}

export function gold(amount) {
  return amount.toLocaleString('en-US') + 'g'
}
