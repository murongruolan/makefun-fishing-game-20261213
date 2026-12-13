export const guilds = [
  'Trout & salmon', 'Billfish', 'Reef fish', 'Barbels',
  'Ribbonfish', 'Flatfish', 'Lanternfish', 'Jacks & tuna'
]

const stalls = ['Breakwater Grill','Pearl Kitchen','The Red Sail']

export function dailyOrders(day) {
  return stalls.map((buyer, index) => ({
    buyer,
    family: (day * 3 + 1 + index * 3) % guilds.length,
    filled: false,
    bonus: 0
  }))
}

export function orderTargets(order,fish,waters,phases) {
  const family = fish.filter(f => f.family === order.family)
  const leads = family.map(f => ({
    fish: f,
    water: waters[f.home],
    phase: phases[f.peak]
  }))
  // A target needn't be a trophy. Suggest the shallowest accessible
  // family member for a first-day crew with only the starting tackle.
  return leads.sort((a,b) => a.fish.depth-b.fish.depth)
}

export function itemStatus(book, item) {
  if (book.equipped[item.kind] === item.id) return 'Fitted'
  if (book.owned.includes(item.id)) return 'Equip'
  return item.cost + 'g'
}

export function fit(book, item, slot = book.slot) {
  if (!book.owned.includes(item.id)) return false
  if (item.kind === 2) {
    const index = book.quick.indexOf(item.id)
    if (index === -1) {
      book.quick[slot] = item.id
      book.slot = slot
    } else {
      book.slot = index
    }
  }
  book.equipped[item.kind] = item.id
  return true
}

export function purchase(book, item) {
  if (!book.owned.includes(item.id)) {
    if (item.cost > book.bank) return false
    book.bank -= item.cost
    book.owned.push(item.id)
  }
  return fit(book, item)
}

export function compare(book, item, items) {
  const before = items[book.equipped[item.kind]]
  const basic = before.spec + '  →  ' + item.spec
  if (item.kind === 0) {
    return basic + '   /   ' + Math.round(item.flex * 100) + '% flex'
  }
  if (item.kind === 1) {
    return basic + '   /   ' + item.speed + 'x retrieve'
  }
  if (item.kind === 2) {
    return basic + '   /   ' + item.families.map(id => guilds[id]).join(', ')
  }
  return basic + '   /   Sonar ' + item.sonar
}
